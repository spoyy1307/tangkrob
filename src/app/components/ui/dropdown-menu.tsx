import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Pressable,
  ScrollView,
  ViewProps,
} from "react-native";
import { Check, ChevronRight, Circle } from "lucide-react-native";

// 1. Context สำหรับควบคุมสถานะ
const DropdownContext = React.createContext<{
  open: boolean;
  setOpen: (v: boolean) => void;
}>({ open: false, setOpen: () => {} });

function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      {children}
    </DropdownContext.Provider>
  );
}

// 2. Trigger - ปุ่มที่กดแล้วเปิดเมนู
function DropdownMenuTrigger({ children, style }: any) {
  const { setOpen } = React.useContext(DropdownContext);
  return (
    <TouchableOpacity onPress={() => setOpen(true)} style={style} activeOpacity={0.7}>
      {children}
    </TouchableOpacity>
  );
}

// 3. Content - ส่วนที่แสดงรายการ (ใช้ Modal)
function DropdownMenuContent({ children, style }: any) {
  const { open, setOpen } = React.useContext(DropdownContext);

  return (
    <Modal
      transparent
      visible={open}
      animationType="fade"
      onRequestClose={() => setOpen(false)}
    >
      <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
        <View style={[styles.content, style]}>
          <ScrollView bounces={false}>{children}</ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

// 4. Item - รายการเมนู
function DropdownMenuItem({ 
  children, 
  onPress, 
  variant = "default", 
  inset,
  style 
}: any) {
  const { setOpen } = React.useContext(DropdownContext);

  const handlePress = () => {
    setOpen(false);
    onPress?.();
  };

  return (
    <TouchableOpacity 
      onPress={handlePress} 
      style={[styles.item, inset && { paddingLeft: 32 }, style]}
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

// 5. Checkbox Item
function DropdownMenuCheckboxItem({ children, checked, onPress }: any) {
  return (
    <DropdownMenuItem onPress={onPress} inset>
      <View style={styles.indicator}>
        {checked && <Check size={14} color="#18181b" />}
      </View>
      <Text style={styles.itemText}>{children}</Text>
    </DropdownMenuItem>
  );
}

// 6. Label & Separator
function DropdownMenuLabel({ children, inset }: any) {
  return (
    <Text style={[styles.label, inset && { paddingLeft: 32 }]}>
      {children}
    </Text>
  );
}

function DropdownMenuSeparator() {
  return <View style={styles.separator} />;
}

// 7. Shortcut (บนมือถือมักไม่ใช้ แต่ใส่ไว้ให้โครงสร้างเหมือนเดิม)
function DropdownMenuShortcut({ children }: any) {
  return <Text style={styles.shortcut}>{children}</Text>;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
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
  indicator: {
    position: "absolute",
    left: 8,
    width: 20,
    alignItems: "center",
  },
  shortcut: {
    marginLeft: "auto",
    fontSize: 12,
    color: "#a1a1aa",
    letterSpacing: 1,
  }
});

// Mock components สำหรับส่วนที่เหลือเพื่อให้ Export ไม่พัง
const DropdownMenuPortal = ({ children }: any) => <>{children}</>;
const DropdownMenuGroup = View;
const DropdownMenuSub = DropdownMenu;
const DropdownMenuSubTrigger = DropdownMenuItem;
const DropdownMenuSubContent = DropdownMenuContent;
const DropdownMenuRadioGroup = View;
const DropdownMenuRadioItem = DropdownMenuCheckboxItem;

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};