import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions,
} from "react-native";
import { Check, ChevronRight, Circle } from "lucide-react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

// 1. Context สำหรับจัดการสถานะว่าเมนูไหนเปิดอยู่
const MenubarContext = React.createContext<{
  activeMenu: string | null;
  setActiveMenu: (id: string | null) => void;
}>({ activeMenu: null, setActiveMenu: () => {} });

function Menubar({ children, style }: any) {
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);

  return (
    <MenubarContext.Provider value={{ activeMenu, setActiveMenu }}>
      <View style={[styles.menubar, style]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {children}
        </ScrollView>
      </View>
    </MenubarContext.Provider>
  );
}

// 2. MenubarMenu - ตัวหุ้มแต่ละกลุ่มเมนู
function MenubarMenu({ children, id }: { children: React.ReactNode; id: string }) {
  // ในเวอร์ชันนี้เราจะใช้ ID เพื่อระบุว่าเมนูไหนกำลังทำงาน
  return <>{React.Children.map(children, child => 
    React.isValidElement(child) ? React.cloneElement(child as any, { menuId: id }) : child
  )}</>;
}

// 3. MenubarTrigger - ปุ่มบนแถบที่กดแล้วเปิดรายการ
function MenubarTrigger({ children, menuId, style }: any) {
  const { setActiveMenu, activeMenu } = React.useContext(MenubarContext);
  const isActive = activeMenu === menuId;

  return (
    <TouchableOpacity
      onPress={() => setActiveMenu(isActive ? null : menuId)}
      style={[styles.trigger, isActive && styles.triggerActive, style]}
    >
      <Text style={[styles.triggerText, isActive && styles.triggerTextActive]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

// 4. MenubarContent - รายการเมนูที่เด้งขึ้นมา
function MenubarContent({ children, menuId, style }: any) {
  const { activeMenu, setActiveMenu } = React.useContext(MenubarContext);
  const isOpen = activeMenu === menuId;

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="fade"
      onRequestClose={() => setActiveMenu(null)}
    >
      <Pressable style={styles.overlay} onPress={() => setActiveMenu(null)}>
        <View style={[styles.content, style]}>
          <ScrollView bounces={false}>{children}</ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

// 5. MenubarItem - รายการย่อย
function MenubarItem({ children, onPress, variant = "default", inset }: any) {
  const { setActiveMenu } = React.useContext(MenubarContext);

  const handlePress = () => {
    setActiveMenu(null);
    onPress?.();
  };

  return (
    <TouchableOpacity 
      onPress={handlePress} 
      style={[styles.item, inset && { paddingLeft: 32 }]}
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

// 6. ส่วนประกอบอื่นๆ (Separator, Shortcut, Label)
function MenubarSeparator() {
  return <View style={styles.separator} />;
}

function MenubarLabel({ children, inset }: any) {
  return <Text style={[styles.label, inset && { paddingLeft: 32 }]}>{children}</Text>;
}

function MenubarShortcut({ children }: any) {
  return <Text style={styles.shortcut}>{children}</Text>;
}

const styles = StyleSheet.create({
  menubar: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7",
    paddingHorizontal: 4,
  },
  trigger: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  triggerActive: {
    backgroundColor: "#f4f4f5",
  },
  triggerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#18181b",
  },
  triggerTextActive: {
    color: "#09090b",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: "80%",
    maxHeight: SCREEN_HEIGHT * 0.7,
    backgroundColor: "white",
    borderRadius: 8,
    padding: 4,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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

// Mock Components เพื่อให้ API เหมือนเดิม
const MenubarPortal = ({ children }: any) => <>{children}</>;
const MenubarGroup = View;
const MenubarSub = ({ children }: any) => <>{children}</>;
const MenubarSubTrigger = MenubarItem;
const MenubarSubContent = MenubarContent;
const MenubarRadioGroup = View;
const MenubarRadioItem = MenubarItem;
const MenubarCheckboxItem = MenubarItem;

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
};