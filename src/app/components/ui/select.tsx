import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Pressable,
} from "react-native";
import { ChevronDown, Check, ChevronUp } from "lucide-react-native";

// 1. Context สำหรับจัดการสถานะ
const SelectContext = React.createContext<any>(null);

function Select({ value, onValueChange, children, ...props }: any) {
  const [open, setOpen] = React.useState(false);
  
  // หา Label ของตัวที่เลือกอยู่ (เพื่อแสดงใน SelectValue)
  const [displayValue, setDisplayValue] = React.useState("");

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen, setDisplayValue }}>
      <View data-slot="select" {...props}>
        {children}
      </View>
    </SelectContext.Provider>
  );
}

function SelectTrigger({ children, style, ...props }: any) {
  const { setOpen } = React.useContext(SelectContext);
  return (
    <TouchableOpacity
      data-slot="select-trigger"
      onPress={() => setOpen(true)}
      style={[styles.trigger, style]}
      activeOpacity={0.7}
      {...props}
    >
      <View style={styles.triggerContent}>{children}</View>
      <ChevronDown size={16} color="#71717a" style={{ opacity: 0.5 }} />
    </TouchableOpacity>
  );
}

function SelectValue({ placeholder }: { placeholder?: string }) {
  const { value, displayValue } = React.useContext(SelectContext);
  return (
    <Text style={[styles.valueText, !value && { color: "#a1a1aa" }]}>
      {value ? displayValue : placeholder}
    </Text>
  );
}

function SelectContent({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = React.useContext(SelectContext);

  return (
    <Modal
      visible={open}
      transparent
      animationType="slide"
      onRequestClose={() => setOpen(false)}
    >
      <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
        <View style={styles.content}>
          <View style={styles.indicator} />
          {/* ใช้ View ธรรมดาหุ้ม children เพื่อให้จัดสไตล์ได้ง่าย */}
          <View style={{ padding: 8 }}>{children}</View>
        </View>
      </Pressable>
    </Modal>
  );
}

function SelectItem({ value: itemValue, children }: any) {
  const { value, onValueChange, setOpen, setDisplayValue } = React.useContext(SelectContext);
  const isSelected = value === itemValue;

  // อัปเดต Display Value เมื่อตัวนี้ถูกเลือก
  React.useEffect(() => {
    if (isSelected) setDisplayValue(children);
  }, [isSelected]);

  return (
    <TouchableOpacity
      style={[styles.item, isSelected && styles.itemSelected]}
      onPress={() => {
        onValueChange?.(itemValue);
        setOpen(false);
      }}
    >
      <Text style={[styles.itemText, isSelected && styles.itemTextSelected]}>
        {children}
      </Text>
      {isSelected && <Check size={16} color="#18181b" />}
    </TouchableOpacity>
  );
}

function SelectLabel({ children }: { children: string }) {
  return <Text style={styles.label}>{children}</Text>;
}

function SelectSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 6,
    paddingHorizontal: 12,
    height: 40,
    backgroundColor: "#ffffff",
  },
  triggerContent: {
    flex: 1,
    marginRight: 8,
  },
  valueText: {
    fontSize: 14,
    color: "#18181b",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end", // แสดงจากด้านล่างแบบ Mobile Native
  },
  content: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    paddingBottom: 40, // เผื่อระยะขอบล่างของมือถือ
    maxHeight: "80%",
  },
  indicator: {
    width: 40,
    height: 4,
    backgroundColor: "#e4e4e7",
    borderRadius: 2,
    alignSelf: "center",
    marginVertical: 12,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  itemSelected: {
    backgroundColor: "#f4f4f5",
  },
  itemText: {
    fontSize: 16,
    color: "#18181b",
  },
  itemTextSelected: {
    fontWeight: "600",
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#71717a",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#e4e4e7",
    marginVertical: 4,
    marginHorizontal: 8,
  },
});

// Mock components เพื่อให้ API เหมือนเดิม
const SelectGroup = ({ children }: any) => <View>{children}</View>;
const SelectScrollUpButton = () => null;
const SelectScrollDownButton = () => null;

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};