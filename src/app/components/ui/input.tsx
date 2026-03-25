import * as React from "react";
import { 
  TextInput, 
  StyleSheet, 
  TextInputProps, 
  Platform 
} from "react-native";

// สร้าง Interface เพิ่มเติมเผื่อกรณีต้องการส่ง Style หรือสถานะ Error เข้ามา
interface InputProps extends TextInputProps {
  error?: boolean;
}

function Input({ 
  style, 
  error, 
  editable = true, 
  ...props 
}: InputProps) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <TextInput
      data-slot="input"
      style={[
        styles.input,
        !editable && styles.disabled,
        isFocused && styles.focused,
        error && styles.error,
        style,
      ]}
      placeholderTextColor="#a1a1aa" // placeholder:text-muted-foreground
      onFocus={(e) => {
        setIsFocused(true);
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        setIsFocused(false);
        props.onBlur?.(e);
      }}
      editable={editable}
      // ปรับขนาดตัวอักษรให้เหมาะสมตาม Platform
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 40, // h-9 ใน web (36px) แต่บนมือถือ 40-44px จะจิ้มง่ายกว่า
    backgroundColor: "#ffffff", // bg-input-background
    borderWidth: 1,
    borderColor: "#e4e4e7", // border-input
    borderRadius: 6, // rounded-md
    paddingHorizontal: 12, // px-3
    fontSize: 16, // text-base (ช่วยไม่ให้ iOS auto-zoom เวลา focus)
    color: "#18181b", // text-foreground
    ...Platform.select({
      ios: {
        paddingVertical: 10,
      },
      android: {
        paddingVertical: 8,
      },
    }),
  },
  focused: {
    borderColor: "#18181b", // focus-visible:border-ring
    // บน Native เรามักใช้การเปลี่ยนสีเส้นขอบแทนการทำ Ring ซ้อนกันหลายชั้นเพื่อ Performance
    borderWidth: 2,
  },
  error: {
    borderColor: "#ef4444", // aria-invalid:border-destructive
  },
  disabled: {
    backgroundColor: "#f4f4f5",
    opacity: 0.5, // disabled:opacity-50
    color: "#a1a1aa",
  },
});

export { Input };