import * as React from "react";
import { View, Pressable, StyleSheet, ViewProps } from "react-native";
import { Circle } from "lucide-react-native";

// 1. Context สำหรับจัดการค่าที่เลือก
const RadioGroupContext = React.createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
}>({});

function RadioGroup({
  value,
  onValueChange,
  disabled,
  style,
  children,
  ...props
}: any) {
  return (
    <RadioGroupContext.Provider value={{ value, onValueChange, disabled }}>
      <View 
        data-slot="radio-group" 
        style={[styles.group, style]} 
        {...props}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

// 2. RadioGroupItem - ช่องวงกลมสำหรับเลือก
function RadioGroupItem({
  value: itemValue,
  style,
  disabled: itemDisabled,
  ...props
}: any) {
  const { value, onValueChange, disabled: groupDisabled } = React.useContext(RadioGroupContext);
  
  const isSelected = value === itemValue;
  const isDisabled = groupDisabled || itemDisabled;

  return (
    <Pressable
      data-slot="radio-group-item"
      disabled={isDisabled}
      onPress={() => onValueChange?.(itemValue)}
      style={({ pressed }) => [
        styles.item,
        isSelected && styles.itemSelected,
        isDisabled && styles.disabled,
        pressed && { opacity: 0.7 },
        style,
      ]}
      {...props}
    >
      {isSelected && (
        <View data-slot="radio-group-indicator" style={styles.indicator}>
          {/* จุดวงกลมด้านใน เลียนแบบ CircleIcon size-2 */}
          <Circle size={8} fill="#18181b" color="#18181b" />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: 12, // gap-3 (3 * 4 = 12px)
  },
  item: {
    height: 16, // size-4 (4 * 4 = 16px)
    width: 16,
    borderRadius: 999, // rounded-full
    borderWidth: 1,
    borderColor: "#e4e4e7", // border-input
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  itemSelected: {
    borderColor: "#18181b", // border-primary
  },
  indicator: {
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});

export { RadioGroup, RadioGroupItem };