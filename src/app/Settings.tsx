import React, { useState } from "react";
import {
  View, Text, StyleSheet, ScrollView, TextInput,
  TouchableOpacity, Switch, SafeAreaView, Alert, Platform
} from "react-native";
import { Lock, Mail, Bell, Moon, Shield, Eye, EyeOff } from "lucide-react-native";

export const Settings = () => {
  const [email, setEmail] = useState("user@tangkrob.app");
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("••••••••");
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSaveEmail = () => {
    setIsEditingEmail(false);
    Alert.alert("สำเร็จ", "อัปเดตอีเมลเรียบร้อยแล้ว");
  };

  const handleSavePassword = () => {
    setIsEditingPassword(false);
    setPassword("••••••••");
    Alert.alert("สำเร็จ", "เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "ยืนยันการลบบัญชี",
      "ข้อมูลทั้งหมดของคุณจะถูกลบถาวรและไม่สามารถกู้คืนได้ คุณแน่ใจหรือไม่?",
      [
        { text: "ยกเลิก", style: "cancel" },
        { text: "ลบบัญชี", style: "destructive", onPress: () => console.log("Delete Account") }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>ตั้งค่า</Text>
          <Text style={styles.subtitle}>จัดการข้อมูลและการตั้งค่าของคุณ</Text>
        </View>

        {/* Section: Privacy & Security */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Shield size={18} color="#059669" />
            <Text style={styles.sectionTitle}>ความเป็นส่วนตัวและความปลอดภัย</Text>
          </View>

          {/* Email Row */}
          <View style={styles.row}>
            <View style={styles.labelRow}>
              <Mail size={18} color="#94a3b8" />
              <Text style={styles.label}>อีเมล</Text>
            </View>
            {isEditingEmail ? (
              <View style={styles.editContainer}>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoFocus
                />
                <View style={styles.editActionRow}>
                  <TouchableOpacity style={styles.saveBtn} onPress={handleSaveEmail}>
                    <Text style={styles.saveBtnText}>บันทึก</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.cancelBtn} 
                    onPress={() => setIsEditingEmail(false)}
                  >
                    <Text style={styles.cancelBtnText}>ยกเลิก</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.displayRow}>
                <Text style={styles.displayText}>{email}</Text>
                <TouchableOpacity onPress={() => setIsEditingEmail(true)}>
                  <Text style={styles.editText}>แก้ไข</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Password Row */}
          <View style={[styles.row, { borderBottomWidth: 0 }]}>
            <View style={styles.labelRow}>
              <Lock size={18} color="#94a3b8" />
              <Text style={styles.label}>รหัสผ่าน</Text>
            </View>
            {isEditingPassword ? (
              <View style={styles.editContainer}>
                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={[styles.input, { flex: 1 }]}
                    secureTextEntry={!showPassword}
                    placeholder="รหัสผ่านใหม่"
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={20} color="#94a3b8" /> : <Eye size={20} color="#94a3b8" />}
                  </TouchableOpacity>
                </View>
                <View style={styles.editActionRow}>
                  <TouchableOpacity style={styles.saveBtn} onPress={handleSavePassword}>
                    <Text style={styles.saveBtnText}>บันทึก</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.cancelBtn} 
                    onPress={() => {
                      setIsEditingPassword(false);
                      setPassword("••••••••");
                    }}
                  >
                    <Text style={styles.cancelBtnText}>ยกเลิก</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.displayRow}>
                <Text style={styles.displayText}>••••••••</Text>
                <TouchableOpacity onPress={() => setIsEditingPassword(true)}>
                  <Text style={styles.editText}>เปลี่ยน</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Section: App Settings */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>การตั้งค่าแอป</Text>
          </View>

          {/* Notifications Toggle */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <View style={[styles.iconBox, { backgroundColor: '#f3e8ff' }]}>
                <Bell size={20} color="#9333ea" />
              </View>
              <View>
                <Text style={styles.toggleLabel}>การแจ้งเตือน</Text>
                <Text style={styles.toggleSub}>ธุรกรรมและกิจกรรม</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#cbd5e1", true: "#a7f3d0" }}
              thumbColor={notificationsEnabled ? "#059669" : "#f4f3f4"}
            />
          </View>

          {/* Dark Mode Toggle */}
          <View style={[styles.toggleRow, { borderBottomWidth: 0 }]}>
            <View style={styles.toggleInfo}>
              <View style={[styles.iconBox, { backgroundColor: '#1e293b' }]}>
                <Moon size={20} color="#fff" />
              </View>
              <View>
                <Text style={styles.toggleLabel}>โหมดมืด</Text>
                <Text style={styles.toggleSub}>เปลี่ยนรูปแบบการแสดงผล</Text>
              </View>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: "#cbd5e1", true: "#a7f3d0" }}
              thumbColor={darkMode ? "#059669" : "#f4f3f4"}
            />
          </View>
        </View>

        {/* Danger Zone */}
        <View style={[styles.sectionCard, styles.dangerZone]}>
          <View style={styles.dangerHeader}>
            <Text style={styles.dangerTitle}>ระวัง</Text>
          </View>
          <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteAccount}>
            <Text style={styles.deleteBtnText}>ลบบัญชี</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc', paddingHorizontal: 20 },
  header: { marginVertical: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 4 },

  sectionCard: {
    backgroundColor: 'white', borderRadius: 24, overflow: 'hidden',
    borderWidth: 1, borderColor: '#f1f5f9', marginBottom: 16,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: 16, backgroundColor: '#f8fafc', borderBottomWidth: 1, borderBottomColor: '#f1f5f9'
  },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },

  row: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#475569' },
  
  displayRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  displayText: { fontSize: 16, color: '#1e293b' },
  editText: { fontSize: 14, color: '#059669', fontWeight: 'bold' },

  editContainer: { marginTop: 4 },
  input: { 
    backgroundColor: '#f8fafc', padding: 12, borderRadius: 12, 
    borderWidth: 1, borderColor: '#e2e8f0', fontSize: 16, color: '#1e293b' 
  },
  passwordWrapper: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', 
    borderRadius: 12, borderWidth: 1, borderColor: '#e2e8f0', paddingRight: 12 
  },
  editActionRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  saveBtn: { flex: 1, backgroundColor: '#059669', padding: 12, borderRadius: 12, alignItems: 'center' },
  saveBtnText: { color: 'white', fontWeight: 'bold' },
  cancelBtn: { flex: 1, backgroundColor: '#f1f5f9', padding: 12, borderRadius: 12, alignItems: 'center' },
  cancelBtnText: { color: '#64748b', fontWeight: 'bold' },

  toggleRow: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', 
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' 
  },
  toggleInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  toggleLabel: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  toggleSub: { fontSize: 11, color: '#94a3b8' },

  dangerZone: { borderColor: '#fee2e2' },
  dangerHeader: { padding: 12, backgroundColor: '#fef2f2', borderBottomWidth: 1, borderBottomColor: '#fee2e2' },
  dangerTitle: { fontSize: 14, fontWeight: 'bold', color: '#991b1b' },
  deleteBtn: { padding: 16, alignItems: 'center' },
  deleteBtnText: { color: '#dc2626', fontWeight: 'bold', fontSize: 16 }
});