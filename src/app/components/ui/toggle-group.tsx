import * as React from "react";
import { View, Pressable, Text, StyleSheet, ViewStyle } from "react-native";

// --- Context ---
const ToggleGroupContext = React.createContext<{
  value: string | string[];
  onValueChange: (val: string) => void;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
} | null>(null);

// --- Toggle Group Root ---
interface ToggleGroupProps {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: any) => void;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  children: React.ReactNode;
  style?: ViewStyle;
}

function ToggleGroup({
  type = "single",
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = "default",
  size = "default",
  children,
  style,
}: ToggleGroupProps) {
  const [internalValue, setInternalValue] = React.useState(
    defaultValue || (type === "multiple" ? [] : "")
  );

  const value = valueProp !== undefined ? valueProp : internalValue;

  const handlePress = (pressedValue: string) => {
    let newValue: any;

    if (type === "single") {
      // ถ้ากดตัวเดิมให้ล้างค่า (เหมือน Toggle) หรือจะล็อกไว้ก็ได้
      newValue = value === pressedValue ? "" : pressedValue;
    } else {
      const currentValues = Array.isArray(value) ? value : [];
      newValue = currentValues.includes(pressedValue)
        ? currentValues.filter((v) => v !== pressedValue)
        : [...currentValues, pressedValue];
    }

    if (onValueChange) onValueChange(newValue);
    else setInternalValue(newValue);
  };

  return (
    <ToggleGroupContext.Provider value={{ value, onValueChange: handlePress, variant, size }}>
      <View style={[styles.group, variant === "outline" && styles.groupOutline, style]}>
        {children}
      </View>
    </ToggleGroupContext.Provider>
  );
}

// --- Toggle Group Item ---
interface ToggleItemProps {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

function ToggleGroupItem({ value, children, style }: ToggleItemProps) {
  const context = React.useContext(ToggleGroupContext);
  if (!context) return null;

  const isSelected = Array.isArray(context.value)
    ? context.value.includes(value)
    : context.value === value;

  // จัดการสไตล์ตาม Variant และ Size
  const isOutline = context.variant === "outline";
  
  return (
    <Pressable
      onPress={() => context.onValueChange(value)}
      style={[
        styles.item,
        context.size === "sm" && styles.sizeSm,
        context.size === "lg" && styles.sizeLg,
        isSelected && styles.itemActive,
        isOutline && styles.itemOutline,
        isSelected && isOutline && styles.itemOutlineActive,
        style,
      ]}
    >
      <Text style={[styles.text, isSelected && styles.textActive]}>
        {children}
      </Text>
    </Pressable>
  );
}

// --- Stylesheet ---
const styles = StyleSheet.create({
  group: {
    flexDirection: "row",
    backgroundColor: "#f4f4f5", // bg-muted
    borderRadius: 8,
    alignSelf: "flex-start",
    overflow: "hidden",
  },
  groupOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#e4e4e7",
  },
  item: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  itemActive: {
    backgroundColor: "#ffffff", // bg-card
    // Shadow สำหรับตัวที่เลือก
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  itemOutline: {
    borderLeftWidth: 1,
    borderLeftColor: "#e4e4e7",
  },
  itemOutlineActive: {
    backgroundColor: "#f4f4f5",
  },
  sizeSm: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  sizeLg: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: "#71717a", // muted-foreground
  },
  textActive: {
    color: "#18181b", // foreground
  },
});

export { ToggleGroup, ToggleGroupItem };