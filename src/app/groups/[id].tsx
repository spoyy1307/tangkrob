import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  Image, SafeAreaView, Platform
} from 'react-native';
import { 
  ArrowLeft, Users, UserPlus, MoreVertical, 
  Receipt, ShoppingCart, Coffee 
} from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from "expo-router";

export const GroupDetail = () => {
  const router = useRouter();
  const { groupId } = useLocalSearchParams();

  // Mock data
  const group = {
    name: "เพื่อนมหาลัย",
    color: "#3b82f6", // Blue-500
    members: [
      { id: '1', name: "คุณ", balance: 0, avatar: "👤" },
      { id: '2', name: "นนท์", balance: -450, type: "you_owe", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80" },
      { id: '3', name: "มุก", balance: 350, type: "owe_you", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
      { id: '4', name: "ก้อง", balance: 850, type: "owe_you", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
    ],
    recentActivities: [
      { id: '1', title: "ส้มตำปูปลาร้า", amount: 450, date: "วันนี้, 12:30", icon: ShoppingCart, iconBg: "#dbeafe", iconColor: "#2563eb", paidBy: "คุณ" },
      { id: '2', title: "ค่ากาแฟ", amount: 180, date: "เมื่อวาน, 09:15", icon: Coffee, iconBg: "#dcfce7", iconColor: "#059669", paidBy: "นนท์" },
    ]
  };

  const totalOwedToYou = group.members.reduce((sum, m) => m.type === "owe_you" ? sum + m.balance : sum, 0);
  const totalYouOwe = group.members.reduce((sum, m) => m.type === "you_owe" ? sum + Math.abs(m.balance) : sum, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft size={22} color="#475569" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{group.name}</Text>
          <Text style={styles.headerSub}>{group.members.length} สมาชิก</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <MoreVertical size={22} color="#475569" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Group Summary Card */}
        <LinearGradient colors={['#059669', '#047857']} style={styles.summaryCard}>
          <View style={[styles.groupIconBox, { backgroundColor: group.color }]}>
            <Users size={28} color="white" />
          </View>
          
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>รอรับคืนในกลุ่ม</Text>
              <Text style={styles.statValue}>฿{totalOwedToYou.toLocaleString()}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>ต้องจ่ายในกลุ่ม</Text>
              <Text style={styles.statValue}>฿{totalYouOwe.toLocaleString()}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Members Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>สมาชิก</Text>
          <TouchableOpacity style={styles.addMemberBtn}>
            <UserPlus size={16} color="#059669" />
            <Text style={styles.addMemberText}>เพิ่มสมาชิก</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.membersList}>
          {group.members.map((member, idx) => (
            <View key={member.id} style={[styles.memberItem, idx === 0 && { borderTopWidth: 0 }]}>
              {member.avatar.startsWith('http') ? (
                <Image source={{ uri: member.avatar }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}><Text style={styles.avatarEmoji}>{member.avatar}</Text></View>
              )}
              
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                {member.balance !== 0 && (
                  <Text style={[styles.memberStatus, { color: member.type === 'owe_you' ? '#059669' : '#e11d48' }]}>
                    {member.type === 'owe_you' ? 'ติดเงินคุณ' : 'คุณติดเงิน'}
                  </Text>
                )}
              </View>

              {member.balance !== 0 && (
                <Text style={[styles.memberBalance, { color: member.type === 'owe_you' ? '#059669' : '#e11d48' }]}>
                  ฿{Math.abs(member.balance).toLocaleString()}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Recent Activities Section */}
        <Text style={styles.sectionTitle}>กิจกรรมล่าสุด</Text>
        <View style={styles.activityList}>
          {group.recentActivities.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View style={[styles.activityIconBox, { backgroundColor: activity.iconBg }]}>
                <activity.icon size={22} color={activity.iconColor} />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={styles.activitySub}>จ่ายโดย {activity.paidBy} • {activity.date}</Text>
              </View>
              <Text style={styles.activityAmount}>฿{activity.amount}</Text>
            </View>
          ))}
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc', paddingHorizontal: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingTop: Platform.OS === 'android' ? 40 : 12,
  },
  headerInfo: { flex: 1, marginLeft: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  headerSub: { fontSize: 12, color: '#64748b' },
  iconBtn: { padding: 8 },
  
  summaryCard: {
    borderRadius: 28,
    padding: 20,
    marginTop: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#059669',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  groupIconBox: {
    width: 56, height: 56, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 20,
  },
  statsRow: { flexDirection: 'row', gap: 12 },
  statBox: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 12, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  statLabel: { color: '#d1fae5', fontSize: 11, marginBottom: 4 },
  statValue: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 16 },
  addMemberBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  addMemberText: { color: '#059669', fontSize: 14, fontWeight: '600' },

  membersList: {
    backgroundColor: '#fff', borderRadius: 24,
    borderWidth: 1, borderColor: '#f1f5f9',
    marginBottom: 24, overflow: 'hidden',
  },
  memberItem: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, borderTopWidth: 1, borderTopColor: '#f1f5f9',
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  avatarPlaceholder: { 
    width: 44, height: 44, borderRadius: 22, 
    backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center' 
  },
  avatarEmoji: { fontSize: 20 },
  memberInfo: { flex: 1, marginLeft: 12 },
  memberName: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  memberStatus: { fontSize: 10, fontWeight: '600', marginTop: 2 },
  memberBalance: { fontSize: 14, fontWeight: 'bold' },

  activityList: { gap: 10 },
  activityCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', padding: 16,
    borderRadius: 20, borderWidth: 1, borderColor: '#f1f5f9',
  },
  activityIconBox: {
    width: 44, height: 44, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
  },
  activityInfo: { flex: 1, marginLeft: 12 },
  activityTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  activitySub: { fontSize: 10, color: '#94a3b8', marginTop: 2 },
  activityAmount: { fontSize: 14, fontWeight: 'bold', color: '#059669' }
});