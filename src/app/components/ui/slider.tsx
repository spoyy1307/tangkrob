import * as React from "react";
import {
  View,
  StyleSheet,
  PanResponder,
  Animated,
  Dimensions,
  LayoutChangeEvent,
} from "react-native";

interface SliderProps {
  min?: number;
  max?: number;
  value?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  style?: any;
}

function Slider({
  min = 0,
  max = 100,
  value = 0,
  onValueChange,
  step = 1,
  style,
}: SliderProps) {
  const [sliderWidth, setSliderWidth] = React.useState(0);
  
  // ใช้ Animated Value เพื่อให้การเลื่อนลื่นไหล (60fps)
  const animatedValue = React.useRef(new Animated.Value(value)).current;
  const lastCompletedValue = React.useRef(value);

  // ฟังก์ชันคำนวณค่าจากตำแหน่ง Pixel เป็นตัวเลข (0-100)
  const getValueFromX = (x: number) => {
    const rawValue = (x / sliderWidth) * (max - min) + min;
    const steppedValue = Math.round(rawValue / step) * step;
    return Math.min(Math.max(steppedValue, min), max);
  };

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (sliderWidth <= 0) return;
        
        // gestureState.moveX คือตำแหน่งนิ้วบนหน้าจอ
        // เราต้องหาตำแหน่งสัมพัทธ์ข้างใน Slider
        const newValue = getValueFromX(gestureState.locationX);
        animatedValue.setValue(newValue);
        onValueChange?.(newValue);
      },
      onPanResponderRelease: (_, gestureState) => {
        lastCompletedValue.current = getValueFromX(gestureState.locationX);
      },
    })
  ).current;

  // คำนวณความกว้างของแถบ (Range) สีเข้ม
  const rangeWidth = animatedValue.interpolate({
    inputRange: [min, max],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  // คำนวณตำแหน่งปุ่ม (Thumb)
  const thumbLeft = animatedValue.interpolate({
    inputRange: [min, max],
    outputRange: [0, sliderWidth - 20], // 20 คือความกว้างปุ่ม
    extrapolate: "clamp",
  });

  return (
    <View
      style={[styles.container, style]}
      onLayout={(e: LayoutChangeEvent) => setSliderWidth(e.nativeEvent.layout.width)}
    >
      {/* Track (แถบพื้นหลัง) */}
      <View style={styles.track}>
        {/* Range (แถบสีเข้มที่เลื่อนตาม) */}
        <Animated.View style={[styles.range, { width: rangeWidth }]} />
      </View>

      {/* Thumb (ปุ่มลาก) */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.thumb,
          { transform: [{ translateX: thumbLeft }] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 40,
    justifyContent: "center",
    position: "relative",
  },
  track: {
    height: 6, // h-1.5 ในต้นฉบับ
    backgroundColor: "#e4e4e7", // bg-muted
    borderRadius: 3,
    overflow: "hidden",
  },
  range: {
    height: "100%",
    backgroundColor: "#18181b", // bg-primary
    position: "absolute",
  },
  thumb: {
    width: 20, // size-5
    height: 20,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#18181b",
    position: "absolute",
    left: 0,
    elevation: 3, // Shadow สำหรับ Android
    shadowColor: "#000", // Shadow สำหรับ iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
});

export { Slider };