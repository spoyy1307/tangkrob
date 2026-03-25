import * as React from "react";
import { Text, StyleSheet, TextProps } from "react-native";

interface LabelProps extends TextProps {
  disabled?: boolean;
}

function Label({ 
  className, 
  style, 
  disabled, 
  children, 
  ...props 
}: LabelProps) {
  return (
    <Text
      data-slot="label"
      style={[
        styles.label,
        disabled && styles.disabled,
        style,
      ]}
      // เพิ่มความสามารถในการเข้าถึงสำหรับ Screen Reader
      accessible={true}
      accessibilityRole="text"
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14, // text-sm
    fontWeight: "500", // font-medium
    lineHeight: 14, // leading-none (มักจะตั้งเท่ากับ fontSize หรือมากกว่าเล็กน้อย)
    color: "#18181b", // text-foreground
    flexDirection: "row",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.5, // opacity-50
  },
});

export { Label };