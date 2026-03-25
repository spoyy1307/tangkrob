import * as React from "react";
import {
  View,
  Modal,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Animated,
  ViewProps,
} from "react-native";

// 1. Context สำหรับจัดการสถานะ เปิด/ปิด
const PopoverContext = React.createContext<{
  open: boolean;
  setOpen: (v: boolean) => void;
}>({ open: false, setOpen: () => {} });

function Popover({ children, ...props }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <PopoverContext.Provider value={{ open, setOpen }}>
      {children}
    </PopoverContext.Provider>
  );
}

// 2. Trigger - ปุ่มที่กดแล้วเปิด Popover
function PopoverTrigger({ children, style }: any) {
  const { setOpen } = React.useContext(PopoverContext);
  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={() => setOpen(true)} 
      style={style}
    >
      {children}
    </TouchableOpacity>
  );
}

// 3. Content - ส่วนเนื้อหา (แสดงใน Modal)
function PopoverContent({ children, style }: ViewProps) {
  const { open, setOpen } = React.useContext(PopoverContext);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (open) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [open]);

  return (
    <Modal
      transparent
      visible={open}
      animationType="none"
      onRequestClose={() => setOpen(false)}
    >
      {/* Overlay พื้นหลัง กดแล้วปิด */}
      <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
        <Animated.View 
          style={[
            styles.content, 
            { opacity: fadeAnim, transform: [{ scale: fadeAnim }] },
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

// 4. Anchor (ใช้ View ปกติหุ้มไว้เพื่อโครงสร้างที่เหมือนต้นฉบับ)
function PopoverAnchor({ children, style }: ViewProps) {
  return <View style={style}>{children}</View>;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)", // พื้นหลังมืดลงเล็กน้อย
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: 288, // w-72 ใน Tailwind (72 * 4 = 288px)
    backgroundColor: "#ffffff", // bg-popover
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7", // border
    padding: 16, // p-4
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  innerContent: {
    width: "100%",
  }
});

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };