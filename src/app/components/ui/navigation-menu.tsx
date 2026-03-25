import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Pressable,
  ScrollView,
  Animated,
} from "react-native";
import { ChevronDown } from "lucide-react-native";

// 1. Context สำหรับจัดการสถานะการเปิด/ปิดเมนู
const NavMenuContext = React.createContext<{
  value: string | null;
  setValue: (v: string | null) => void;
}>({ value: null, setValue: () => {} });

function NavigationMenu({ children, style }: any) {
  const [value, setValue] = React.useState<string | null>(null);

  return (
    <NavMenuContext.Provider value={{ value, setValue }}>
      <View style={[styles.root, style]}>{children}</View>
    </NavMenuContext.Provider>
  );
}

function NavigationMenuList({ children, style }: any) {
  return <View style={[styles.list, style]}>{children}</View>;
}

function NavigationMenuItem({ children, value: itemValue }: any) {
  // ส่งต่อค่า itemValue ให้กับ children
  return <>{React.Children.map(children, child => 
    React.isValidElement(child) ? React.cloneElement(child as any, { itemValue }) : child
  )}</>;
}

// 2. Trigger - ปุ่มที่ใช้กดเปิดเมนู
function NavigationMenuTrigger({ children, itemValue, style }: any) {
  const { value, setValue } = React.useContext(NavMenuContext);
  const isOpen = value === itemValue;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => setValue(isOpen ? null : itemValue)}
      style={[styles.trigger, isOpen && styles.triggerActive, style]}
    >
      <Text style={styles.triggerText}>{children}</Text>
      <Animated.View style={{ transform: [{ rotate: isOpen ? "180deg" : "0deg" }] }}>
        <ChevronDown size={14} color="#71717a" />
      </Animated.View>
    </TouchableOpacity>
  );
}

// 3. Content - ส่วนที่แสดงเนื้อหาข้างใน
function NavigationMenuContent({ children, itemValue, style }: any) {
  const { value, setValue } = React.useContext(NavMenuContext);
  const isOpen = value === itemValue;

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="fade"
      onRequestClose={() => setValue(null)}
    >
      <Pressable style={styles.overlay} onPress={() => setValue(null)}>
        <View style={[styles.content, style]}>
          <ScrollView bounces={false}>
            <Pressable>{children}</Pressable>
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

// 4. Link - สำหรับรายการแต่ละอันข้างใน
function NavigationMenuLink({ children, onPress, style }: any) {
  const { setValue } = React.useContext(NavMenuContext);

  const handlePress = () => {
    setValue(null);
    onPress?.();
  };

  return (
    <TouchableOpacity onPress={handlePress} style={[styles.link, style]}>
      {typeof children === "string" ? (
        <Text style={styles.linkText}>{children}</Text>
      ) : children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    justifyContent: "center",
    zIndex: 50,
  },
  list: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    gap: 4,
  },
  triggerActive: {
    backgroundColor: "#f4f4f5",
  },
  triggerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#18181b",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center", // ปรับเป็น 'flex-start' และใส่ marginTop ถ้าอยากให้เด้งใต้เมนูเป๊ะๆ
    alignItems: "center",
  },
  content: {
    width: "90%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    maxHeight: "60%",
  },
  link: {
    padding: 12,
    borderRadius: 6,
  },
  linkText: {
    fontSize: 14,
    color: "#18181b",
  },
});

// Mock เพื่อให้ API คงเดิม
const NavigationMenuViewport = () => null;
const NavigationMenuIndicator = () => null;
const navigationMenuTriggerStyle = () => ({});

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};