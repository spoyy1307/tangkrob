import * as React from "react";
import { View, Text, StyleSheet, Animated, Platform } from "react-native";
// แนะนำให้ลง library นี้: npm install react-native-toast-message
import Toast, { BaseToast, ErrorToast, ToastConfig } from 'react-native-toast-message';

/**
 * โครงสร้าง ToastConfig สำหรับเลียนแบบสไตล์ Shadcn / Sonner
 * - ใช้สีจากระบบ (Light/Dark)
 * - มีความโค้งมน (rounded-lg)
 * - มีเส้นขอบบางๆ (border)
 */
const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={styles.successBorder}
      contentContainerStyle={styles.container}
      text1Style={styles.titleText}
      text2Style={styles.descriptionText}
    />
  ),
  error: (props) => (
    <ErrorToast
      {...props}
      style={styles.errorBorder}
      contentContainerStyle={styles.container}
      text1Style={styles.titleText}
      text2Style={styles.descriptionText}
    />
  ),
  // สร้าง Type ใหม่ชื่อ 'sonner' เพื่อเลียนแบบ UI ต้นฉบับ
  sonner: ({ text1, text2, props }) => (
    <View style={styles.sonnerWrapper}>
      <View style={styles.sonnerContainer}>
        <View style={styles.textContent}>
          {text1 && <Text style={styles.titleText}>{text1}</Text>}
          {text2 && <Text style={styles.descriptionText}>{text2}</Text>}
        </View>
      </View>
    </View>
  )
};

/**
 * ตัวประกอบร่างสุดท้ายที่จะเอาไปวางไว้ที่ Root ของ App.tsx
 */
export function Toaster() {
  return (
    <Toast 
      config={toastConfig} 
      position="top" // หรือ "bottom" ตามความชอบ
      topOffset={Platform.OS === 'ios' ? 60 : 40}
    />
  );
}

const styles = StyleSheet.create({
  sonnerWrapper: {
    width: '90%',
    paddingHorizontal: 16,
  },
  sonnerContainer: {
    backgroundColor: '#ffffff', // --popover
    borderRadius: 8, // rounded-md
    borderWidth: 1,
    borderColor: '#e4e4e7', // --border
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  container: {
    paddingHorizontal: 15,
  },
  textContent: {
    flex: 1,
    gap: 2,
  },
  titleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#18181b', // --popover-foreground
  },
  descriptionText: {
    fontSize: 12,
    color: '#71717a', // muted-foreground
  },
  successBorder: {
    borderLeftColor: '#22c55e',
    backgroundColor: '#ffffff',
  },
  errorBorder: {
    borderLeftColor: '#ef4444',
    backgroundColor: '#ffffff',
  },
});