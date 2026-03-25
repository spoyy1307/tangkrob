import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Settings } from "lucide-react-native"; // เปลี่ยนเป็นเวอร์ชัน Native
import { useRouter } from "expo-router"; // ใช้ Expo Router แทน useNavigate

export const Header = () => {
  const router = useRouter();
  
  return (
    <View style={styles.header}>
      {/* ฝั่งซ้าย: โลโก้และชื่อแอป */}
      <View style={styles.leftContainer}>
        <View style={styles.logoWrapper}>
          <Image 
            source={require('../assets/logo.png')} // แก้ Path ให้ตรงกับที่เก็บรูปในเครื่อง
            style={styles.logo}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.title}>ตังค์ครบ</Text>
      </View>

      {/* ฝั่งขวา: ปุ่มตั้งค่า */}
      <View style={styles.rightContainer}>
        <TouchableOpacity 
          onPress={() => router.push('/settings')}
          style={styles.iconButton}
          activeOpacity={0.7}
        >
          <Settings size={20} color="#64748b" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    // sticky top-0 ใน Native ต้องจัดการที่ตัว Layout หรือใช้ marginTop ช่วย
    paddingTop: Platform.OS === 'ios' ? 50 : 20, // เผื่อพื้นที่รอยบาก iPhone
    paddingHorizontal: 16,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // bg-white/80
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9', // border-slate-100
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoWrapper: {
    width: 32,
    height: 32,
    backgroundColor: '#059669', // bg-emerald-600
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 18,
    fontWeight: '700', // font-bold
    letterSpacing: -0.5, // tracking-tight
    color: '#1e293b', // text-slate-800
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    borderRadius: 999, // rounded-full
  },
});