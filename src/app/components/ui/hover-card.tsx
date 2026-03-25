import * as React from "react";
import { 
  View, 
  Modal, 
  TouchableOpacity, 
  Pressable, 
  StyleSheet, 
  Animated,
  ViewProps 
} from "react-native";

// Context สำหรับควบคุมการแสดงผล
const HoverCardContext = React.createContext<{
  visible: boolean;
  setVisible: (v: boolean) => void;
}>({ visible: false, setVisible: () => {} });

function HoverCard({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = React.useState(false);
  return (
    <HoverCardContext.Provider value={{ visible, setVisible }}>
      {children}
    </HoverCardContext.Provider>
  );
}

// 1. Trigger - เปลี่ยนจาก Hover เป็น Press
function HoverCardTrigger({ children, style }: any) {
  const { setVisible } = React.useContext(HoverCardContext);
  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={() => setVisible(true)} // มือถือใช้การแตะแทน hover
      style={style}
    >
      {children}
    </TouchableOpacity>
  );
}

// 2. Content - แสดงผลใน Modal แบบใส (Overlay)
function HoverCardContent({ children, style }: ViewProps) {
  const { visible, setVisible } = React.useContext(HoverCardContext);
  
  // สร้าง Animation เล็กน้อย (Fade In)
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [visible]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={() => setVisible(false)}
    >
      <Pressable 
        style={styles.overlay} 
        onPress={() => setVisible(false)} // แตะข้างนอกเพื่อปิด
      >
        <Animated.View 
          style={[
            styles.content, 
            { opacity: fadeAnim },
            style
          ]}
        >
          {/* ป้องกันการกดใน Content แล้วปิด Modal */}
          <Pressable style={styles.innerContent}>
            {children}
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.1)", // พื้นหลังจางๆ
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: 256, // w-64 ใน Tailwind (64 * 4 = 256px)
    backgroundColor: "#ffffff", // bg-popover
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7", // border
    padding: 16, // p-4
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  innerContent: {
    width: "100%",
  }
});

export { HoverCard, HoverCardTrigger, HoverCardContent };