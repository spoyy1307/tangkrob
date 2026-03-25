import * as React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";

// กำหนด Type สำหรับ Props ของ Badge
export interface BadgeProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  variant?: "default" | "secondary" | "destructive" | "outline";
}

function Badge({
  children,
  style,
  textStyle,
  variant = "default",
  ...props
}: BadgeProps) {
  
  // เลือกสไตล์ Container ตาม variant
  const getVariantStyle = () => {
    switch (variant) {
      case "secondary": return styles.secondary;
      case "destructive": return styles.destructive;
      case "outline": return styles.outline;
      default: return styles.default;
    }
  };

  // เลือกสไตล์ตัวอักษรตาม variant
  const getVariantTextStyle = () => {
    switch (variant) {
      case "secondary": return styles.textSecondary;
      case "destructive": return styles.textDestructive;
      case "outline": return styles.textOutline;
      default: return styles.textDefault;
    }
  };

  return (
    <View 
      style={[styles.badgeBase, getVariantStyle(), style]} 
      {...props}
    >
      <Text style={[styles.textBase, getVariantTextStyle(), textStyle]}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badgeBase: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6, // rounded-md
    borderWidth: 1,
    paddingHorizontal: 8, // px-2
    paddingVertical: 2,   // py-0.5
    alignSelf: "flex-start", // w-fit (หดตามเนื้อหา)
  },
  textBase: {
    fontSize: 12, // text-xs
    fontWeight: "500", // font-medium
  },
  
  // Variants สำหรับ Container
  default: {
    backgroundColor: "#18181b", // bg-primary (Zinc-900)
    borderColor: "transparent",
  },
  secondary: {
    backgroundColor: "#f4f4f5", // bg-secondary (Zinc-100)
    borderColor: "transparent",
  },
  destructive: {
    backgroundColor: "#ef4444", // bg-destructive (Red-500)
    borderColor: "transparent",
  },
  outline: {
    backgroundColor: "transparent",
    borderColor: "#e4e4e7", // border-input (Zinc-200)
  },

  // Variants สำหรับ Text
  textDefault: {
    color: "#ffffff", // primary-foreground
  },
  textSecondary: {
    color: "#18181b", // secondary-foreground
  },
  textDestructive: {
    color: "#ffffff", // white
  },
  textOutline: {
    color: "#18181b", // foreground
  },
});

export { Badge };