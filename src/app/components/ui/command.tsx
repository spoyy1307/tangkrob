import * as React from "react";
import { 
  View, 
  TextInput, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  ViewProps,
  TextStyle
} from "react-native";
import { Search } from "lucide-react-native";

// 1. Command - ตัวหุ้มหลัก
function Command({ style, ...props }: ViewProps) {
  return <View style={[styles.command, style]} {...props} />;
}

// 2. CommandInput - ช่องค้นหา
interface CommandInputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  style?: any;
}

function CommandInput({ placeholder, value, onChangeText, style }: CommandInputProps) {
  return (
    <View style={[styles.inputWrapper, style]}>
      <Search size={16} color="#71717a" style={styles.searchIcon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder ?? "Type a command or search..."}
        placeholderTextColor="#a1a1aa"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

// 3. CommandList - ส่วนแสดงรายการ (ใช้ ScrollView)
function CommandList({ style, ...props }: ViewProps) {
  return <ScrollView style={[styles.list, style]} {...props} />;
}

// 4. CommandEmpty - แสดงเมื่อไม่พบข้อมูล
function CommandEmpty({ children, ...props }: { children?: React.ReactNode }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>{children ?? "No results found."}</Text>
    </View>
  );
}

// 5. CommandGroup - กลุ่มของรายการ
function CommandGroup({ heading, children, style }: { heading?: string; children: React.ReactNode; style?: any }) {
  return (
    <View style={[styles.group, style]}>
      {heading && <Text style={styles.groupHeading}>{heading}</Text>}
      {children}
    </View>
  );
}

// 6. CommandItem - รายการแต่ละแถว
function CommandItem({ 
  onSelect, 
  children, 
  style 
}: { 
  onSelect?: () => void; 
  children: React.ReactNode; 
  style?: any 
}) {
  return (
    <TouchableOpacity 
      onPress={onSelect} 
      activeOpacity={0.7} 
      style={[styles.item, style]}
    >
      <View style={styles.itemContent}>
        {children}
      </View>
    </TouchableOpacity>
  );
}

// 7. CommandSeparator - เส้นคั่น
function CommandSeparator() {
  return <View style={styles.separator} />;
}

// 8. CommandShortcut - ตัวอักษรย่อด้านขวา (มักใช้ใน Desktop แต่ใส่ไว้ให้ครบ)
function CommandShortcut({ children }: { children: string }) {
  return <Text style={styles.shortcut}>{children}</Text>;
}

const styles = StyleSheet.create({
  command: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    flex: 1,
    overflow: "hidden",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7",
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#18181b",
    height: "100%",
  },
  list: {
    maxHeight: 300,
  },
  empty: {
    paddingVertical: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#71717a",
  },
  group: {
    padding: 4,
  },
  groupHeading: {
    fontSize: 12,
    fontWeight: "500",
    color: "#71717a",
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  item: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  separator: {
    height: 1,
    backgroundColor: "#e4e4e7",
    marginHorizontal: -4,
    marginVertical: 4,
  },
  shortcut: {
    marginLeft: "auto",
    fontSize: 10,
    color: "#a1a1aa",
    letterSpacing: 1,
  },
});

export {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};