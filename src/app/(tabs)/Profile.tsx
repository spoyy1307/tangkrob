import React, { useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, Clipboard, Modal, Animated
} from "react-native";
import { 
  User, Settings, Bell, Lock, HelpCircle, 
  LogOut, ChevronRight, Users, Copy, Check, TrendingUp 
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export const Profile = () => {
  const router = useRouter();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [copied, setCopied] = useState(false);

  // ข้อมูลสมมติ (ในอนาคตจะดึงจาก Context)
  const username = "Thanaphat";
  const uid = "TK-998822";

  const copyUID = () => {
    Clipboard.setString(uid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    router.replace("/login");
  };

  const menuItems = [
    { icon: Users, label: "รายชื่อเพื่อน", desc: "จัดการรายชื่อเพื่อนของคุณ", color: "#dbeafe", iconColor: "#2563eb", route: "/friends-list" },
    { icon: TrendingUp, label: "รายรับ/รายจ่าย", desc: "ตรวจสอบรายรับรายจ่ายของคุณ", color: "#dcfce7", iconColor: "#059669", route: "/income-expense" },
    { icon: Bell, label: "การแจ้งเตือน", desc: "ตั้งค่าการแจ้งเตือน", color: "#f3e8ff", iconColor: "#9333ea", route: "/notifications" },
    { icon: Settings, label: "ตั้งค่า", desc: "การตั้งค่าและความเป็นส่วนตัว", color: "#f1f5f9", iconColor: "#475569", route: "/settings" },
    { icon: HelpCircle, label: "ช่วยเหลือและสนับสนุน", desc: "คำถามที่พบบ่อย", color: "#d1fae5", iconColor: "#059669", route: "/help" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card Header */}
        <LinearGradient colors={["#059669", "#047857"]} style={styles.headerCard}>
          <View style={styles.avatarWrapper}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.userName}>{username}</Text>
          <Text style={styles.userEmail}>user@tangkrob.app</Text>

          {/* UID Box */}
          <View style={styles.uidBox}>
            <View>
              <Text style={styles.uidLabel}>User ID</Text>
              <Text style={styles.uidText}>{uid}</Text>
            </View>
            <TouchableOpacity onPress={copyUID} style={styles.copyBtn}>
              {copied ? <Check size={18} color="white" /> : <Copy size={18} color="white" />}
            </TouchableOpacity>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>เพื่อน</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>5</Text>
              <Text style={styles.statLabel}>กลุ่ม</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>38</Text>
              <Text style={styles.statLabel}>ธุรกรรม</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity 
              key={idx} 
              style={styles.menuItem}
              onPress={() => router.push(item.route)}
            >
              <View style={[styles.menuIconBox, { backgroundColor: item.color }]}>
                <item.icon size={22} color={item.iconColor} />
              </View>
              <View style={styles.menuTextBox}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <Text style={styles.menuDesc}>{item.desc}</Text>
              </View>
              <ChevronRight size={20} color="#cbd5e1" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={() => setShowLogoutConfirm(true)}
        >
          <LogOut size={20} color="#e11d48" />
          <Text style={styles.logoutBtnText}>ออกจากระบบ</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Logout Confirmation Modal */}
      <Modal visible={showLogoutConfirm} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>ยืนยันการออกจากระบบ</Text>
            <Text style={styles.modalSub}>คุณแน่ใจหรือไม่ว่าต้องการออกจากระบบ?</Text>
            <View style={styles.modalActionRow}>
              <TouchableOpacity 
                style={styles.cancelBtn} 
                onPress={() => setShowLogoutConfirm(false)}
              >
                <Text style={styles.cancelBtnText}>ยกเลิก</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={handleLogout}>
                <Text style={styles.confirmBtnText}>ออกจากระบบ</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc', paddingHorizontal: 20 },
  
  headerCard: {
    marginTop: 20, borderRadius: 32, padding: 24, alignItems: 'center',
    shadowColor: "#059669", shadowOpacity: 0.3, shadowRadius: 15, elevation: 8
  },
  avatarWrapper: {
    width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)',
    marginBottom: 12
  },
  avatarEmoji: { fontSize: 40 },
  userName: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  userEmail: { fontSize: 13, color: '#d1fae5', marginBottom: 20 },
  
  uidBox: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)', padding: 12, borderRadius: 16,
    width: '100%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', marginBottom: 20
  },
  uidLabel: { fontSize: 10, color: '#d1fae5', marginBottom: 2 },
  uidText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  copyBtn: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 10 },
  
  statsRow: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  statLabel: { fontSize: 11, color: '#d1fae5' },
  statDivider: { width: 1, height: 25, backgroundColor: 'rgba(255,255,255,0.2)' },

  menuContainer: { marginTop: 24, gap: 10 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
    padding: 16, borderRadius: 24, borderWidth: 1, borderColor: '#f1f5f9'
  },
  menuIconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  menuTextBox: { flex: 1, marginLeft: 16 },
  menuLabel: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  menuDesc: { fontSize: 11, color: '#94a3b8', marginTop: 2 },

  logoutBtn: {
    marginTop: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff1f2', padding: 18, borderRadius: 24, gap: 8,
    borderWidth: 1, borderColor: '#ffe4e6'
  },
  logoutBtnText: { color: '#e11d48', fontWeight: 'bold', fontSize: 15 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 24 },
  modalContent: { backgroundColor: 'white', borderRadius: 32, padding: 24, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b', marginBottom: 8 },
  modalSub: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 24 },
  modalActionRow: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 2, borderColor: '#f1f5f9', alignItems: 'center' },
  cancelBtnText: { fontWeight: 'bold', color: '#64748b' },
  confirmBtn: { flex: 1, padding: 14, borderRadius: 16, backgroundColor: '#e11d48', alignItems: 'center' },
  confirmBtnText: { fontWeight: 'bold', color: 'white' }
});