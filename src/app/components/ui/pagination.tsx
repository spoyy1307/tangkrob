import * as React from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ViewProps 
} from "react-native";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react-native";

// 1. Pagination Root
function Pagination({ style, ...props }: ViewProps) {
  return (
    <View
      data-slot="pagination"
      style={[styles.container, style]}
      {...props}
    />
  );
}

// 2. Pagination Content - ตัวจัดเรียงปุ่มแนวนอน
function PaginationContent({ style, ...props }: ViewProps) {
  return (
    <View
      data-slot="pagination-content"
      style={[styles.content, style]}
      {...props}
    />
  );
}

// 3. Pagination Item
function PaginationItem({ style, ...props }: ViewProps) {
  return <View data-slot="pagination-item" style={style} {...props} />;
}

// 4. Pagination Link - ปุ่มแต่ละปุ่ม
interface PaginationLinkProps {
  isActive?: boolean;
  children?: React.ReactNode;
  onPress?: () => void;
  style?: any;
}

function PaginationLink({
  isActive,
  onPress,
  children,
  style,
}: PaginationLinkProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.link,
        isActive ? styles.linkActive : styles.linkGhost,
        style,
      ]}
    >
      {typeof children === "string" ? (
        <Text style={[styles.linkText, isActive && styles.linkTextActive]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

// 5. Previous & Next Buttons
function PaginationPrevious({ onPress, label = "Previous" }: any) {
  return (
    <PaginationLink onPress={onPress} style={styles.navButton}>
      <ChevronLeft size={18} color="#18181b" />
      <Text style={styles.navButtonText}>{label}</Text>
    </PaginationLink>
  );
}

function PaginationNext({ onPress, label = "Next" }: any) {
  return (
    <PaginationLink onPress={onPress} style={styles.navButton}>
      <Text style={styles.navButtonText}>{label}</Text>
      <ChevronRight size={18} color="#18181b" />
    </PaginationLink>
  );
}

// 6. Ellipsis (...)
function PaginationEllipsis({ style }: any) {
  return (
    <View style={[styles.ellipsis, style]}>
      <MoreHorizontal size={18} color="#71717a" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 16,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  link: {
    minWidth: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    paddingHorizontal: 8,
  },
  linkGhost: {
    backgroundColor: "transparent",
  },
  linkActive: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e4e4e7",
  },
  linkText: {
    fontSize: 14,
    color: "#18181b",
  },
  linkTextActive: {
    fontWeight: "600",
  },
  navButton: {
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 10,
  },
  navButtonText: {
    fontSize: 14,
    color: "#18181b",
  },
  ellipsis: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
});

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};