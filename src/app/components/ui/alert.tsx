import * as React from "react";
// React Native ไม่รองรับ Grid แบบ Web เราจะใช้ Flexbox แทน
import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";

// กำหนด Type สำหรับ Props ของ Alert
interface AlertProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  variant?: "default" | "destructive";
}

function Alert({
  children,
  style,
  variant = "default",
  ...props
}: AlertProps) {
  // เลือกสไตล์ตาม variant (เหมือน cva ใน Web)
  const containerStyle = variant === "destructive" ? styles.alertDestructive : styles.alertDefault;

  return (
    <View 
      style={[styles.alertBase, containerStyle, style]} 
      {...props}
    >
      {/* ใน React Native หากมี Icon (SVG) ส่งมาใน children 
        Flexbox จะจัดการเรียงตัวจากซ้ายไปขวา (row) ตามสไตล์ที่ตั้งไว้
      */}
      <View style={styles.contentWrapper}>
        {children}
      </View>
    </View>
  );
}

function AlertTitle({ 
  style, 
  children, 
  ...props 
}: { 
  style?: TextStyle; 
  children?: React.ReactNode 
}) {
  return (
    <Text 
      style={[styles.title, style]} 
      numberOfLines={1} // แทน line-clamp-1
      {...props}
    >
      {children}
    </Text>
  );
}

function AlertDescription({ 
  style, 
  children, 
  ...props 
}: { 
  style?: TextStyle; 
  children?: React.ReactNode 
}) {
  return (
    <Text 
      style={[styles.description, style]} 
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  alertBase: {
    position: "relative",
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  alertDefault: {
    backgroundColor: "#ffffff", // bg-card
    borderColor: "#e5e7eb",     // border color
  },
  alertDestructive: {
    backgroundColor: "#ffffff",
    borderColor: "#ef4444",     // destructive border
  },
  contentWrapper: {
    flexDirection: "row",       // เรียงไอคอนกับข้อความต่อกัน
    alignItems: "flex-start",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: -0.5,        // tracking-tight
    color: "#111827",
    marginBottom: 2,
    marginLeft: 0,              // ปรับค่านี้หากมีการใช้ไอคอนด้านหน้า
  },
  description: {
    fontSize: 14,
    color: "#6b7280",           // text-muted-foreground
    lineHeight: 20,             // leading-relaxed
  },
});

export { Alert, AlertTitle, AlertDescription };