import * as React from "react";
import { View, Text, StyleSheet, ViewProps, TextStyle } from "react-native";

// 1. Card - ตัวหุ้มหลัก
function Card({ style, ...props }: ViewProps) {
  return (
    <View 
      style={[styles.card, style]} 
      {...props} 
    />
  );
}

// 2. CardHeader - ส่วนหัว (จัดการ Layout ให้รองรับ Title และ Action)
function CardHeader({ style, ...props }: ViewProps) {
  return (
    <View 
      style={[styles.cardHeader, style]} 
      {...props} 
    />
  );
}

// 3. CardTitle - ใช้ Text แทน h4
function CardTitle({ style, ...props }: { style?: TextStyle; children?: React.ReactNode }) {
  return (
    <Text 
      style={[styles.cardTitle, style]} 
      {...props} 
    />
  );
}

// 4. CardDescription - ใช้ Text แทน p
function CardDescription({ style, ...props }: { style?: TextStyle; children?: React.ReactNode }) {
  return (
    <Text 
      style={[styles.cardDescription, style]} 
      {...props} 
    />
  );
}

// 5. CardAction - ส่วนปุ่มหรือไอคอนด้านขวาของหัวการ์ด
function CardAction({ style, ...props }: ViewProps) {
  return (
    <View 
      style={[styles.cardAction, style]} 
      {...props} 
    />
  );
}

// 6. CardContent - เนื้อหาหลัก
function CardContent({ style, ...props }: ViewProps) {
  return (
    <View 
      style={[styles.cardContent, style]} 
      {...props} 
    />
  );
}

// 7. CardFooter - ส่วนท้าย
function CardFooter({ style, ...props }: ViewProps) {
  return (
    <View 
      style={[styles.cardFooter, style]} 
      {...props} 
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff", // bg-card
    borderRadius: 12,           // rounded-xl
    borderWidth: 1,
    borderColor: "#e4e4e7",     // border
    display: "flex",
    flexDirection: "column",
    gap: 24,                    // gap-6 (6 * 4)
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",       // เปลี่ยนจาก Grid เป็น Row เพื่อรองรับ Action
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 24,      // px-6
    paddingTop: 24,             // pt-6
    gap: 6,                     // gap-1.5
  },
  cardTitle: {
    fontSize: 16,               // h4 equivalent
    fontWeight: "600",
    color: "#18181b",           // card-foreground
    lineHeight: 16,             // leading-none
  },
  cardDescription: {
    fontSize: 14,
    color: "#71717a",           // text-muted-foreground
    marginTop: 4,
  },
  cardAction: {
    alignSelf: "flex-start",
  },
  cardContent: {
    paddingHorizontal: 24,      // px-6
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,      // px-6
    paddingBottom: 24,          // pb-6
  },
});

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};