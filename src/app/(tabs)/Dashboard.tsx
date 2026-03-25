import React from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, ScrollView, 
  SafeAreaView, Platform 
} from 'react-native';
import { 
  ArrowUpRight, ArrowDownLeft, Receipt, Camera, Users, Bell 
} from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient'; // npx expo install expo-linear-gradient
import { useRouter } from "expo-router";

export const Dashboard = () => {
  const router = useRouter();
  
  // Mock data
  const username = "User"; // ดึงจาก Context จริงในภายหลัง
  const stats = { totalBalance: 450.50, youAreOwed: 1200.00, youOwe: 749.50 };
  const recentActivity = [
    { id: 1, title: "ส้มตำปูปลาร้า", group: "เพื่อนมหาลัย", amount: 450, type: 'paid', date: "วันนี้, 12:30" },
    { id: 2, title: "ค่าทางด่วน", group: "ทริปหัวหิน", amount: 120, type: 'borrowed', date: "เมื่อวาน, 18:45" },
    { id: 3, title: "ค่ากาแฟ", group: "ส่วนตัว", amount: 85, type: 'paid', date: "20 ก.พ., 09:15" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card ด้วย Gradient */}
        <TouchableOpacity activeOpacity={0.9} onPress={() => router.push('/profile')}>
          <LinearGradient
            colors={['#059669', '#047857']}
            style={styles.profileCard}
          >
            <View style={styles.profileHeader}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarEmoji}>👤</Text>
              </View>
              <View>
                <Text style={styles.greetingText}>สวัสดี {username}</Text>
                <Text style={styles.subText}>ดูโปรไฟล์</Text>
              </View>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <View style={styles.statLabelRow}>
                  <ArrowDownLeft size={14} color="#a7f3d0" />
                  <Text style={styles.statLabel}>รอรับคืน</Text>
                </View>
                <Text style={styles.statValue}>฿{stats.youAreOwed.toLocaleString()}</Text>
              </View>
              
              <View style={styles.statBox}>
                <View style={styles.statLabelRow}>
                  <ArrowUpRight size={14} color="#fecdd3" />
                  <Text style={styles.statLabel}>ต้องจ่ายคืน</Text>
                </View>
                <Text style={styles.statValue}>฿{stats.youOwe.toLocaleString()}</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.actionGrid}>
          <ActionButton 
            icon={Users} label="เพื่อน" 
            bgColor="#eff6ff" iconColor="#2563eb"
            onPress={() => router.push('/friends-list')} 
          />
          <ActionButton 
            icon={Camera} label="สแกนบิล" 
            bgColor="#059669" iconColor="#ffffff" isCenter
            onPress={() => router.push('/add')} 
          />
          <ActionButton 
            icon={Bell} label="แจ้งเตือน" 
            bgColor="#f5f3ff" iconColor="#7c3aed"
            onPress={() => router.push('/notifications')} 
          />
        </View>

        {/* Activity Feed */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>กิจกรรมล่าสุด</Text>
          <TouchableOpacity onPress={() => router.push('/activity')}>
            <Text style={styles.viewAllText}>ดูทั้งหมด</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.activityList}>
          {recentActivity.map((item) => (
            <TouchableOpacity key={item.id} style={styles.activityItem}>
              <View style={[styles.iconContainer, { backgroundColor: item.type === 'paid' ? '#dcfce7' : '#fee2e2' }]}>
                <Receipt size={24} color={item.type === 'paid' ? '#059669' : '#e11d48'} />
              </View>
              
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemSub}>{item.group} • {item.date}</Text>
              </View>

              <View style={styles.itemAmountContainer}>
                <Text style={[styles.amountText, { color: item.type === 'paid' ? '#059669' : '#e11d48' }]}>
                  {item.type === 'borrowed' ? '-' : '+'} ฿{item.amount.toLocaleString()}
                </Text>
                <Text style={styles.itemSub}>{item.type === 'paid' ? 'จ่ายแล้ว' : 'ต้องจ่าย'}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const ActionButton = ({ icon: Icon, label, bgColor, iconColor, isCenter, onPress }: any) => (
  <TouchableOpacity 
    style={[styles.actionBtn, isCenter ? styles.actionBtnCenter : styles.actionBtnNormal]} 
    onPress={onPress}
  >
    <View style={[styles.actionIconBox, { backgroundColor: isCenter ? 'rgba(255,255,255,0.2)' : bgColor }]}>
      <Icon size={24} color={isCenter ? '#ffffff' : iconColor} />
    </View>
    <Text style={[styles.actionLabel, { color: isCenter ? '#ffffff' : '#475569' }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  container: { flex: 1, padding: 20 },
  profileCard: { borderRadius: 32, padding: 24, marginBottom: 24, elevation: 8, shadowColor: '#059669', shadowOpacity: 0.3, shadowRadius: 15, shadowOffset: { width: 0, height: 10 } },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, gap: 16 },
  avatarCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', borderSize: 2, borderColor: 'rgba(255,255,255,0.3)' },
  avatarEmoji: { fontSize: 24 },
  greetingText: { fontSize: 22, fontWeight: 'bold', color: '#ffffff' },
  subText: { color: '#a7f3d0', fontSize: 14 },
  statsGrid: { flexDirection: 'row', gap: 12 },
  statBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', padding: 12, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  statLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  statLabel: { color: '#d1fae5', fontSize: 11 },
  statValue: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  actionGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32, gap: 12 },
  actionBtn: { flex: 1, padding: 16, borderRadius: 24, alignItems: 'center', gap: 8 },
  actionBtnNormal: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#f1f5f9' },
  actionBtnCenter: { backgroundColor: '#059669', elevation: 4 },
  actionIconBox: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionLabel: { fontSize: 12, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  viewAllText: { fontSize: 14, color: '#059669', fontWeight: '600' },
  activityList: { gap: 12, marginBottom: 40 },
  activityItem: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#ffffff', borderRadius: 24, borderWidth: 1, borderColor: '#f1f5f9' },
  iconContainer: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  itemSub: { fontSize: 10, color: '#94a3b8', marginTop: 2 },
  itemAmountContainer: { alignItems: 'flex-end' },
  amountText: { fontSize: 15, fontWeight: 'bold' }
});