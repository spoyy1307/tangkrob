import * as React from "react";
import { Pressable, Animated, StyleSheet, ViewStyle } from "react-native";

interface SwitchProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle;
}

function Switch({
  checked = false,
  onCheckedChange,
  disabled = false,
  style,
}: SwitchProps) {
  // สร้างค่าสำหรับการเลื่อน (0 = ซ้าย, 1 = ขวา)
  const animatedValue = React.useRef(new Animated.Value(checked ? 1 : 0)).current;

  // จัดการการเปลี่ยนสถานะพร้อม Animation
  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: checked ? 1 : 0,
      duration: 200,
      useNativeDriver: false, // สีและตำแหน่งบางอย่างใน Native ไม่รองรับ Driver แท้
    }).start();
  }, [checked]);

  // คำนวณสีพื้นหลัง (bg-primary vs bg-input)
  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e4e4e7", "#18181b"], // Unchecked: zinc-200, Checked: zinc-900
  });

  // คำนวณตำแหน่งการเลื่อนของ Thumb (size 16px ในพื้นที่ 32px)
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 14], // เว้นขอบเล็กน้อยเพื่อให้ดูสวยงาม
  });

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onCheckedChange?.(!checked)}
      style={({ pressed }) => [
        styles.root,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Animated.View style={[styles.track, { backgroundColor }]}>
        <Animated.View
          style={[
            styles.thumb,
            { transform: [{ translateX }] },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 32, // w-8
    height: 18, // h-[1.15rem]
    justifyContent: "center",
  },
  track: {
    width: "100%",
    height: "100%",
    borderRadius: 999,
    justifyContent: "center",
  },
  thumb: {
    width: 14, // size-3.5 หรือ 4
    height: 14,
    borderRadius: 7,
    backgroundColor: "#ffffff", // bg-card
    // Shadow สำหรับความนูน
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  disabled: {
    opacity: 0.5,
  },
});

export { Switch };