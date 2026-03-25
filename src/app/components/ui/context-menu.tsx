import * as React from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  StyleSheet, 
  Pressable,
  ScrollView,
  Dimensions
} from "react-native";
import { Check, ChevronRight, Circle } from "lucide-react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

// Context สำหรับควบคุมการแสดงผล
const ContextMenuCtx = React.createContext<{
  visible: boolean;
  setVisible: (v: boolean) => void;
}>({ visible: false, setVisible: () => {} });

function ContextMenu({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = React.useState(false);
  return (
    <ContextMenuCtx.Provider value={{ visible, setVisible }}>
      {children}
    </ContextMenuCtx.Provider>
  );
}

// 1. Trigger - ใช้ LongPress แทน Right Click
function ContextMenuTrigger({ children, style }: any) {
  const { setVisible } = React.useContext(ContextMenuCtx);
  return (
    <TouchableOpacity 
      onLongPress={() => setVisible(true)} 
      delayLongPress={500}
      style={style}
    >
      {children}
    </TouchableOpacity>
  );
}

// 2. Content - แสดงผลใน Modal (Overlay)
function ContextMenuContent({ children, style }: any) {
  const { visible, setVisible } = React.useContext(ContextMenuCtx);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={() => setVisible(false)}
    >
      <Pressable 
        style={styles.overlay} 
        onPress={() => setVisible(false)}
      >
        <View style={[styles.content, style]}>
          <ScrollView bounces={false}>
            {children}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

// 3. Item - รายการเมนู
function ContextMenuItem({ children, onPress, variant = "default", inset, style }: any) {
  const { setVisible } = React.useContext(ContextMenuCtx);

  const handlePress = () => {
    setVisible(false);
    onPress?.();
  };

  return (
    <TouchableOpacity 
      onPress={handlePress} 
      style={[
        styles.item, 
        inset && { paddingLeft: 32 },
        style
      ]}
    >
      <View style={styles.itemInner}>
        {typeof children === "string" ? (
          <Text style={[
            styles.itemText, 
            variant === "destructive" && { color: "#ef4444" }
          ]}>
            {children}
          </Text>
        ) : children}
      </View>
    </TouchableOpacity>
  );
}

// 4. Separator - เส้นคั่น
function ContextMenuSeparator() {
  return <View style={styles.separator} />;
}

// 5. Label
function ContextMenuLabel({ children, inset }: any) {
  return (
    <Text style={[styles.label, inset && { paddingLeft: 32 }]}>
      {children}
    </Text>
  );
}

// 6. Shortcut (สัญลักษณ์ปุ่มลัด - ในแอปมือถือมักไม่ใช้แต่ใส่ไว้ให้ครบ)
function ContextMenuShortcut({ children }: any) {
  return <Text style={styles.shortcut}>{children}</Text>;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  content: {
    width: "80%",
    maxHeight: SCREEN_HEIGHT * 0.7,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  itemInner: {
    flexDirection: "row",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    color: "#18181b",
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#71717a",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#e4e4e7",
    marginVertical: 4,
  },
  shortcut: {
    marginLeft: "auto",
    fontSize: 12,
    color: "#a1a1aa",
  }
});

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
};