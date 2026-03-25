import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '../context/AppContext';
import "../global.css"; // เรียกใช้ Tailwind

// ป้องกันไม่ให้ Splash Screen หายไปจนกว่าฟอนต์จะโหลดเสร็จ
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    // เปลี่ยน path ตามที่เก็บไฟล์ฟอนต์จริงของคุณใน assets/fonts
    'Kanit-Regular': require('../assets/fonts/Kanit-Regular.ttf'),
    'Kanit-Bold': require('../assets/fonts/Kanit-Bold.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        {/* กลุ่มหน้า Login/Signup */}
        <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
        
        {/* กลุ่มหน้าหลักที่มี Tab Bar */}
        <Stack.Screen name="(tabs)" options={{ animation: 'slide_from_right' }} />
        
        {/* หน้าพิเศษอื่นๆ */}
        <Stack.Screen 
          name="add-expense" 
          options={{ presentation: 'modal', headerShown: true, title: 'เพิ่มรายการ' }} 
        />
      </Stack>
    </AppProvider>
  );
}