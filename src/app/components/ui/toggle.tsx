import * as React from "react";
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";

// --- Types & Variants Definition ---
type ToggleVariant = "default" | "outline";
type ToggleSize = "default" | "sm" | "lg";

interface ToggleProps {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
}

function Toggle({
  pressed = false,
  onPressedChange,
  variant = "default",
  size = "default",
  disabled = false,
  children,
  style,
}: ToggleProps) {
  
  // จัดการสไตล์หลักตาม Variant และ Size
  const getRootStyle = (isPressed: boolean): ViewStyle[] => [
    styles.base,
    variantStyles[variant],
    sizeStyles[size],
    pressed && activeStyles.root, // สถานะ On (data-[state=on])
    disabled && styles.disabled,
    style as ViewStyle,
  ];

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onPressedChange?.(!pressed)}
      style={({ pressed: isPressing }) => [
        ...getRootStyle(pressed),
        isPressing && styles.hover, // เลียนแบบ Hover/Active state บน Mobile
      ]}
    >
      {/* ถ้า children เป็น Text ให้ใส่ Style อัตโนมัติ แต่ถ้าเป็น Icon ก็จะแสดงผลปกติ */}
      {typeof children === "string" ? (
        <Text style={[styles.text, pressed && activeStyles.text]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

// --- Stylesheet (Mapping ตาม Shadcn) ---

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6, // rounded-md
    gap: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: "#18181b", // text-foreground
  },
  hover: {
    backgroundColor: "#f4f4f5", // hover:bg-muted
  },
  disabled: {
    opacity: 0.5,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    backgroundColor: "transparent",
  },
  outline: {
    borderWidth: 1,
    borderColor: "#e4e4e7", // border-input
    backgroundColor: "transparent",
  },
});

const sizeStyles = StyleSheet.create({
  default: {
    height: 36, // h-9
    paddingHorizontal: 8,
    minWidth: 36,
  },
  sm: {
    height: 32, // h-8
    paddingHorizontal: 6,
    minWidth: 32,
  },
  lg: {
    height: 40, // h-10
    paddingHorizontal: 10,
    minWidth: 40,
  },
});

const activeStyles = StyleSheet.create({
  root: {
    backgroundColor: "#f4f4f5", // bg-accent (Zinc 100)
  },
  text: {
    color: "#18181b", // accent-foreground
  },
});

export { Toggle };