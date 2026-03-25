import * as React from "react";
import { TouchableOpacity, View, StyleSheet, ViewStyle } from "react-native";
import { Check } from "lucide-react-native";

// กำหนด Props สำหรับ Checkbox
interface CheckboxProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
}

function Checkbox({
  checked = false,
  onCheckedChange,
  disabled = false,
  style,
  ...props
}: CheckboxProps) {
  // ฟังก์ชันสลับสถานะเมื่อกด
  const handlePress = () => {
    if (!disabled && onCheckedChange) {
      onCheckedChange(!checked);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled}
      style={[
        styles.base,
        checked ? styles.checked : styles.unchecked,
        disabled && styles.disabled,
        style,
      ]}
      {...props}
    >
      {/* แสดงเครื่องหมายถูกเมื่อสถานะเป็น checked */}
      {checked && (
        <View style={styles.indicator}>
          <Check 
            size={12} 
            color="#ffffff" // primary-foreground
            strokeWidth={3}
          />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 18,           // size-4 (ประมาณ 16-18px)
    width: 18,
    borderRadius: 4,      // rounded-[4px]
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  unchecked: {
    backgroundColor: "#ffffff", // bg-input-background
    borderColor: "#e4e4e7",     // border color (Zinc-200)
  },
  checked: {
    backgroundColor: "#18181b", // bg-primary (Zinc-900)
    borderColor: "#18181b",     // border-primary
  },
  indicator: {
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,               // disabled:opacity-50
  },
});

export { Checkbox };