import * as React from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ViewProps, 
  TextStyle 
} from "react-native";
import { ChevronRight, MoreHorizontal } from "lucide-react-native";

// 1. Breadcrumb - ใช้ View แทน nav
function Breadcrumb({ style, ...props }: ViewProps) {
  return <View style={[styles.breadcrumb, style]} {...props} />;
}

// 2. BreadcrumbList - ใช้ View แทน ol และตั้งค่า Flex เป็นแนวขวาง
function BreadcrumbList({ style, ...props }: ViewProps) {
  return <View style={[styles.list, style]} {...props} />;
}

// 3. BreadcrumbItem - ใช้ View แทน li
function BreadcrumbItem({ style, ...props }: ViewProps) {
  return <View style={[styles.item, style]} {...props} />;
}

// 4. BreadcrumbLink - ใช้ TouchableOpacity แทน a เพื่อให้กดได้
interface BreadcrumbLinkProps extends ViewProps {
  onPress?: () => void;
  textStyle?: TextStyle;
  children?: React.ReactNode;
}

function BreadcrumbLink({
  onPress,
  style,
  textStyle,
  children,
  ...props
}: BreadcrumbLinkProps) {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      activeOpacity={0.7} 
      style={style} 
      {...props}
    >
      <Text style={[styles.linkText, textStyle]}>{children}</Text>
    </TouchableOpacity>
  );
}

// 5. BreadcrumbPage - ใช้ Text แทน span (แสดงหน้าปัจจุบันที่กดไม่ได้)
function BreadcrumbPage({ 
  style, 
  ...props 
}: { 
  style?: TextStyle; 
  children?: React.ReactNode 
}) {
  return <Text style={[styles.pageText, style]} {...props} />;
}

// 6. BreadcrumbSeparator - ใช้ View หุ้มไอคอนตัวคั่น
function BreadcrumbSeparator({
  children,
  style,
  ...props
}: ViewProps) {
  return (
    <View style={[styles.separator, style]} {...props}>
      {children ?? <ChevronRight size={14} color="#9ca3af" />}
    </View>
  );
}

// 7. BreadcrumbEllipsis - จุดไข่ปลากรณีมีหน้าเยอะเกินไป
function BreadcrumbEllipsis({
  style,
  ...props
}: ViewProps) {
  return (
    <View style={[styles.ellipsis, style]} {...props}>
      <MoreHorizontal size={16} color="#6b7280" />
    </View>
  );
}

const styles = StyleSheet.create({
  breadcrumb: {
    paddingVertical: 8,
  },
  list: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
  },
  linkText: {
    fontSize: 14,
    color: "#6b7280", // text-muted-foreground
  },
  pageText: {
    fontSize: 14,
    fontWeight: "400",
    color: "#111827", // text-foreground
  },
  separator: {
    marginHorizontal: 6, // sm:gap-2.5 -> ประมาณ 6-10px
  },
  ellipsis: {
    height: 36, // size-9 (9 * 4)
    width: 36,
    alignItems: "center",
    justifyContent: "center",
  },
});

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};