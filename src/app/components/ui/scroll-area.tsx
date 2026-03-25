import * as React from "react";
import { ScrollView, View, StyleSheet, ScrollViewProps } from "react-native";

interface ScrollAreaProps extends ScrollViewProps {
  orientation?: "vertical" | "horizontal";
}

function ScrollArea({
  className,
  children,
  orientation = "vertical",
  style,
  contentContainerStyle,
  ...props
}: ScrollAreaProps) {
  const horizontal = orientation === "horizontal";

  return (
    <View data-slot="scroll-area" style={[styles.root, style]}>
      <ScrollView
        data-slot="scroll-area-viewport"
        horizontal={horizontal}
        // ปรับแต่งแถบเลื่อนให้ดู Minimal ตามสไตล์ Shadcn
        showsVerticalScrollIndicator={!horizontal}
        showsHorizontalScrollIndicator={horizontal}
        // บนมือถือ แถบเลื่อนมักจะเป็นสีเทาจางๆ อัตโนมัติ
        indicatorStyle="default" 
        style={styles.viewport}
        contentContainerStyle={contentContainerStyle}
        {...props}
      >
        {children}
      </ScrollView>
    </View>
  );
}

// ใน React Native เรามักไม่แยก ScrollBar ออกมาวาดเองเหมือนเว็บ 
// เพราะ OS (iOS/Android) จัดการให้ตามมาตรฐาน Accessibility 
// แต่เราสามารถสร้าง View เปล่าๆ ไว้เพื่อรักษาโครงสร้าง API เดิมได้
function ScrollBar() {
  return null; 
}

const styles = StyleSheet.create({
  root: {
    position: "relative",
    flex: 1, // กินพื้นที่เต็มเท่าที่ทำได้
    width: "100%",
  },
  viewport: {
    width: "100%",
    height: "100%",
    borderRadius: 8, // rounded-[inherit] โดยประมาณ
  },
});

export { ScrollArea, ScrollBar };