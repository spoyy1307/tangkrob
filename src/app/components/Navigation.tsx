import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Users, User, Clock, Plus } from "lucide-react-native";
import { View, StyleSheet, Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#059669', // emerald-600
        tabBarInactiveTintColor: '#94a3b8', // slate-400
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        headerShown: false, // ซ่อน Header มาตรฐาน (เพราะเราทำ Header แยกไปแล้ว)
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'หน้าแรก',
          tabBarIcon: ({ color }) => <Home size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: 'กลุ่ม',
          tabBarIcon: ({ color }) => <Users size={22} color={color} />,
        }}
      />
      
      {/* ปุ่มกลาง (ปุ่มเพิ่ม) - ทำเป็นปุ่มลอยสไตล์ Center Button */}
      <Tabs.Screen
        name="add"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <View style={styles.centerButton}>
              <Plus size={28} color="white" />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="activity"
        options={{
          title: 'กิจกรรม',
          tabBarIcon: ({ color }) => <Clock size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'โปรไฟล์',
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    height: Platform.OS === 'ios' ? 88 : 65,
    paddingBottom: Platform.OS === 'ios' ? 30 : 10,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
  centerButton: {
    width: 54,
    height: 54,
    backgroundColor: '#059669', // emerald-600
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Platform.OS === 'ios' ? 35 : 25, // ให้ปุ่มลอยขึ้นมาเหมือน -mt-10 ในเว็บ
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 4,
    borderColor: '#ffffff',
  },
});