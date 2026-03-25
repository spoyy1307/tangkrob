import * as React from "react";
import { View, Animated, StyleSheet, ViewStyle } from "react-native";

// สไตล์และ Logic การกะพริบ (Pulse Animation)
function Skeleton({ 
  className, // รับมาเพื่อให้ API เหมือนต้นฉบับ แต่อาจต้องใช้ style แทนใน Native
  style,
  ...props 
}: { 
  className?: string; 
  style?: ViewStyle; 
  [key: string]: any 
}) {
  // สร้างค่าความโปร่งใส (Opacity) สำหรับ Animation
  const pulseAnim = React.useRef(new Animated.Value(0.3)).current;

  React.useEffect(() => {
    // สร้าง Loop การกะพริบ (เหมือน animate-pulse ใน Web)
    const sharedAnimation = Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 0.3,
        duration: 800,
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(sharedAnimation).start();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { opacity: pulseAnim },
        style, // ให้ Style จากภายนอกมาทับ (เช่น การกำหนด Width/Height)
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    // bg-accent ใน shadcn มักจะเป็นสีเทาอ่อนๆ
    backgroundColor: "#f4f4f5", 
    borderRadius: 6, // rounded-md
  },
});

export { Skeleton };