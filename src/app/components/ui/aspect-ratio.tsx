import * as React from "react";
// ใช้ View จาก react-native แทน AspectRatioPrimitive
import { View, StyleSheet, ViewProps } from "react-native";

// กำหนด Interface เพื่อรับค่า ratio (เช่น 16 / 9)
interface AspectRatioProps extends ViewProps {
  ratio?: number;
  children?: React.ReactNode;
}

function AspectRatio({
  ratio = 1 / 1, // ค่าเริ่มต้นเป็น 1:1
  style,
  children,
  ...props
}: AspectRatioProps) {
  return (
    <View 
      style={[
        styles.container, 
        { aspectRatio: ratio }, // ใช้ Property aspectRatio ของ React Native โดยตรง
        style
      ]} 
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',     // ให้ขยายเต็มความกว้างของตัวแม่
    overflow: 'hidden', // กันเนื้อหาข้างในล้นขอบกรณีมี borderRadius
  },
});

export { AspectRatio };