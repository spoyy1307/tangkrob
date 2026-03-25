import * as React from "react";
import { TextInput, StyleSheet, ViewStyle, Platform } from "react-native";

interface TextareaProps {
  style?: ViewStyle;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  disabled?: boolean;
  numberOfLines?: number;
  [key: string]: any; // สำหรับ props อื่นๆ ของ TextInput
}

function Textarea({
  style,
  disabled = false,
  numberOfLines = 4,
  ...props
}: TextareaProps) {
  return (
    <TextInput
      multiline={true}
      numberOfLines={numberOfLines}
      editable={!disabled}
      textAlignVertical="top" // สำคัญมากสำหรับ Android เพื่อให้ข้อความเริ่มจากด้านบน
      placeholderTextColor="#a1a1aa" // muted-foreground
      style={[
        styles.textarea,
        disabled && styles.disabled,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  textarea: {
    width: "100%",
    minHeight: 80, // min-h-16 (~64px) แต่ใน mobile 80px จะดูพอดีกว่า
    backgroundColor: "#ffffff", // bg-input-background
    borderWidth: 1,
    borderColor: "#e4e4e7", // border-input
    borderRadius: 8, // rounded-md
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16, // text-base (iOS แนะนำ 16px เพื่อไม่ให้จอกระตุกตอน focus)
    color: "#18181b", // foreground
    ...Platform.select({
      ios: {
        fontSize: 16,
      },
      android: {
        fontSize: 14, // md:text-sm
      },
    }),
  },
  disabled: {
    backgroundColor: "#f4f4f5",
    opacity: 0.5,
    color: "#a1a1aa",
  },
});

export { Textarea };