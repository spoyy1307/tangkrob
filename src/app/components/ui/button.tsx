import * as React from "react";
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ViewStyle, 
  TextStyle, 
  ActivityIndicator,
  View
} from "react-native";

// กำหนด Type สำหรับ Props ของ Button
export interface ButtonProps {
  children?: React.ReactNode;
  onPress?: () => void;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  disabled?: boolean;
  loading?: boolean; // เพิ่มเผื่อไว้สำหรับการรันบนแอป
  style?: ViewStyle;
  textStyle?: TextStyle;
}

function Button({
  children,
  onPress,
  variant = "default",
  size = "default",
  disabled = false,
  loading = false,
  style,
  textStyle,
  ...props
}: ButtonProps) {
  
  // รวมสไตล์ของ Container (ปุ่ม)
  const containerStyles = [
    styles.base,
    styles[variant as keyof typeof styles] as ViewStyle,
    styles[size as keyof typeof styles] as ViewStyle,
    disabled && styles.disabled,
    style,
  ];

  // รวมสไตล์ของ Text (ตัวอักษร)
  const textStyles = [
    styles.textBase,
    styles[`${variant}Text` as keyof typeof styles] as TextStyle,
    styles[`${size}Text` as keyof typeof styles] as TextStyle,
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled || loading}
      style={containerStyles}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" || variant === "ghost" ? "#18181b" : "#ffffff"} />
      ) : (
        <View style={styles.content}>
          {/* รองรับทั้งการใส่ Text โดยตรง หรือใส่ Icon มาคู่กับ Text */}
          {typeof children === "string" ? (
            <Text style={textStyles}>{children}</Text>
          ) : (
            children
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // --- Base Styles ---
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    flexShrink: 0,
  },
  textBase: {
    fontSize: 14,
    fontWeight: "500",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  // --- Variants (Containers) ---
  default: {
    backgroundColor: "#18181b", // primary
  },
  destructive: {
    backgroundColor: "#ef4444", // destructive
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e4e4e7",
  },
  secondary: {
    backgroundColor: "#f4f4f5", // secondary
  },
  ghost: {
    backgroundColor: "transparent",
  },
  link: {
    backgroundColor: "transparent",
  },

  // --- Variants (Texts) ---
  defaultText: { color: "#ffffff" },
  destructiveText: { color: "#ffffff" },
  outlineText: { color: "#18181b" },
  secondaryText: { color: "#18181b" },
  ghostText: { color: "#18181b" },
  linkText: { 
    color: "#18181b",
    textDecorationLine: "underline",
  },

  // --- Sizes ---
  default: { height: 36, paddingHorizontal: 16, paddingVertical: 8 },
  sm: { height: 32, paddingHorizontal: 12, borderRadius: 6 },
  lg: { height: 40, paddingHorizontal: 24, borderRadius: 6 },
  icon: { height: 36, width: 36 },

  // --- Size Texts (Optional adjustments) ---
  defaultText: { fontSize: 14 },
  smText: { fontSize: 12 },
  lgText: { fontSize: 16 },
  iconText: { fontSize: 14 },

  // --- States ---
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: "#a1a1aa",
  },
});

export { Button };