import * as React from "react";
import { View, StyleSheet, ViewProps } from "react-native";

interface SeparatorProps extends ViewProps {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

function Separator({
  style,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <View
      data-slot="separator-root"
      // สำหรับ Native เราใช้ accessibilityRole เพื่อบอกว่าเป็นเส้นแบ่ง
      accessible={!decorative}
      accessibilityRole="none" 
      style={[
        styles.base,
        orientation === "horizontal" ? styles.horizontal : styles.vertical,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: "#e4e4e7", // bg-border (สี Slate-200 โดยประมาณ)
    flexShrink: 0,
  },
  horizontal: {
    height: 1, // h-px
    width: "100%",
  },
  vertical: {
    width: 1, // w-px
    height: "100%",
  },
});

export { Separator };