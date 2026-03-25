import * as React from "react";
import { View, StyleSheet, Animated, ViewProps } from "react-native";

interface ProgressProps extends ViewProps {
  value?: number; // 0 ถึง 100
}

function Progress({
  style,
  value = 0,
  ...props
}: ProgressProps) {
  // สร้าง Animation สำหรับการขยายของแถบ (Optional แต่ช่วยให้ดูสมูทขึ้น)
  const animatedWidth = React.useRef(new Animated.Value(value)).current;

  React.useEffect(() => {
    Animated.spring(animatedWidth, {
      toValue: value,
      useNativeDriver: false, // width ไม่รองรับ native driver ในบางเคส
      tension: 20,
      friction: 7,
    }).start();
  }, [value]);

  // คำนวณความกว้างเป็นเปอร์เซ็นต์
  const widthInterpolate = animatedWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  return (
    <View
      data-slot="progress"
      style={[styles.track, style]}
      {...props}
    >
      <Animated.View
        data-slot="progress-indicator"
        style={[
          styles.indicator,
          { width: widthInterpolate },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8, // h-2 (2 * 4 = 8px)
    width: "100%",
    backgroundColor: "rgba(24, 24, 27, 0.2)", // bg-primary/20 (สีเข้มจางๆ)
    borderRadius: 9999, // rounded-full
    overflow: "hidden",
    position: "relative",
  },
  indicator: {
    height: "100%",
    backgroundColor: "#18181b", // bg-primary
    borderRadius: 9999,
  },
});

export { Progress };