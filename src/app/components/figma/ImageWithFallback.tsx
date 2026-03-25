import React, { useState } from 'react';
// เปลี่ยนจาก HTML เป็น React Native components
import { View, Image, StyleSheet, ImageProps } from 'react-native';

// เก็บค่า SVG เดิมของคุณไว้
const ERROR_IMG_SRC = { 
  uri: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==' 
};

export function ImageWithFallback(props: ImageProps) {
  const [didError, setDidError] = useState(false);

  const handleError = () => {
    setDidError(true);
  };

  // ใน React Native จะใช้ source แทน src และไม่มี className
  const { source, style, ...rest } = props;

  return didError ? (
    // เปลี่ยน div เป็น View และใช้ StyleSheet แทน className
    <View style={[styles.fallbackContainer, style]}>
      <View style={styles.centerWrapper}>
        <Image 
          source={ERROR_IMG_SRC} 
          style={styles.icon} 
          {...rest} 
        />
      </View>
    </View>
  ) : (
    // เปลี่ยน img เป็น Image และใช้ onError ของ React Native
    <Image 
      source={source} 
      style={style} 
      {...rest} 
      onError={handleError} 
    />
  );
}

// สร้าง Style เพื่อรองรับการทำงานเดิมของ Tailwind (bg-gray-100, flex, items-center)
const styles = StyleSheet.create({
  fallbackContainer: {
    backgroundColor: '#f3f4f6', // gray-100
    display: 'flex',
  },
  centerWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  icon: {
    width: 88,
    height: 88,
  }
});