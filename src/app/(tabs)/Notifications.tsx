import React, { useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, 
  FlatList, SafeAreaView, Platform, LayoutAnimation
} from "react-native";
import { Bell, BellOff, Check, X, Clock, Users, Receipt } from "lucide-react-native";

export const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { 
      id: '1', 
      title: "นนท์ชำระเงินแล้ว", 
      message: "นนท์ได้ชำระค่าส้มตำปูปลาร้า ฿150", 
      time: "5 นาทีที่แล้ว", 
      type: "payment",
      read: false,
      icon: Check,
      color: "#dcfce7",
      textColor: "#059669"
    },
    { 
      id: '2', 
      title: "แจ้งเตือนทวงเงิน", 
      message: "มุกทวงเงินค่าทางด่วน ฿120", 
      time: "2 ชั่วโมงที่แล้ว", 
      type: "reminder",
      read: false,
      icon: Bell,
      color: "#ffedd5",
      textColor: "#ea580c"
    },
    { 
      id: '3', 
      title: "รายการใหม่ในกลุ่ม", 
      message: "เดียร์เพิ่มรายการใหม่ในกลุ่ม \"ทริปหัวหิน\"", 
      time: "เมื่อวาน, 18:30", 
      type: "group",
      read: true,
      icon: Users,
      color: "#dbeafe",
      textColor: "#2563eb"
    },
  ]);

  const markAsRead = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const renderItem = ({ item }: { item: typeof notifications[0] }) => (
    <View style={[
      styles.card, 
      !item.read && styles.unreadCard
    ]}>
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <item.icon size={22} color={item.textColor} />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={styles.cardMessage}>{item.message}</Text>
        <View style={styles.timeContainer}>
          <Clock size={12} color="#94a3b8" />
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>

      <View style={styles.actionColumn}>
        {!item.read && (
          <TouchableOpacity 
            onPress={() => markAsRead(item.id)}
            style={styles.actionBtn}
          >
            <Check size={18} color="#059669" />
          </TouchableOpacity>
        )}
        <TouchableOpacity 
          onPress={() => deleteNotification(item.id)}
          style={styles.actionBtn}
        >
          <X size={18} color="#94a3b8" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>การแจ้งเตือน</Text>
            {unreadCount > 0 && (
              <Text style={styles.subtitle}>{unreadCount} การแจ้งเตือนใหม่</Text>
            )}
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity onPress={markAllAsRead}>
              <Text style={styles.markAllText}>อ่านทั้งหมด</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Notification List */}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconWrapper}>
                <BellOff size={40} color="#94a3b8" />
              </View>
              <Text style={styles.emptyTitle}>ไม่มีการแจ้งเตือน</Text>
              <Text style={styles.emptySubtitle}>การแจ้งเตือนของคุณจะแสดงที่นี่</Text>
            </View>
          }
          contentContainerStyle={styles.listPadding}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#fff'
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 2 },
  markAllText: { fontSize: 14, color: '#059669', fontWeight: '600' },
  
  listPadding: { paddingHorizontal: 16, paddingBottom: 30, paddingTop: 10 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 8,
  },
  unreadCard: {
    borderColor: '#a7f3d0',
    backgroundColor: '#f0fdf4',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: { flex: 1, marginLeft: 14, marginRight: 8 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  unreadDot: { width: 8, height: 8, backgroundColor: '#059669', borderRadius: 4 },
  cardMessage: { fontSize: 13, color: '#475569', lineHeight: 18, marginBottom: 8 },
  timeContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timeText: { fontSize: 11, color: '#94a3b8' },
  
  actionColumn: { justifyContent: 'space-around', alignItems: 'center' },
  actionBtn: { padding: 4 },

  emptyContainer: { alignItems: 'center', marginTop: 100, paddingHorizontal: 40 },
  emptyIconWrapper: {
    width: 80, height: 80, borderRadius: 40, 
    backgroundColor: '#f1f5f9', justifyContent: 'center', 
    alignItems: 'center', marginBottom: 16
  },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: '#475569' },
  emptySubtitle: { fontSize: 12, color: '#94a3b8', textAlign: 'center', marginTop: 4 }
});