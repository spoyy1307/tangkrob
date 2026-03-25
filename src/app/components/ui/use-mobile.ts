import * as React from "react";
import { useWindowDimensions } from "react-native";

// โดยปกติ Mobile Breakpoint ใน Native เรามักจะวัดจากความกว้างพิกเซล
// เช่น 768px (สำหรับ Tablet/iPad)
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const { width } = useWindowDimensions();

  // ใช้ useMemo เพื่อป้องกันการคำนวณใหม่โดยไม่จำเป็นถ้าความกว้างไม่เปลี่ยน
  const isMobile = React.useMemo(() => {
    return width < MOBILE_BREAKPOINT;
  }, [width]);

  return isMobile;
}