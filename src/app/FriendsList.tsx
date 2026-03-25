import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  Image, StyleSheet, SafeAreaView, Platform
} from 'react-native';
import { Plus, Search, MessageSquare } from "lucide-react-native";
import { useRouter } from "expo-router";

export const FriendsList = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const friends = [
    { id: '1', name: "นนท์", balance: 1200, type: "owe_you", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80" },
    { id: '2', name: "มุก", balance: -450, type: "you_owe", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
    { id: '3', name: "ก้อง", balance: 0, type: "settled", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" },
    { id: '4', name: "เดียร์", balance: 150, type: "owe_you", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" },
  ];

  // กรองรายชื่อตามที่พิมพ์ค้นหา
  const filteredFriends = friends.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderFriendItem = ({ item }: { item: typeof friends[0] }) => (
    <TouchableOpacity 
      style={styles.friendCard}
      onPress={() => router.push(`/chat/${item.id}`)}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View style={[
          styles.statusDot, 
          { backgroundColor: item.type === 'owe_you' ? '#10b981' : item.type === 'you_owe' ? '#f43f5e' : '#cbd5e1' }
        ]} />
      </View>

      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{item.name}</Text>
        <Text style={[
          styles.statusText,
          { color: item.type === 'owe_you' ? '#059669' : item.type === 'you_owe' ? '#e11d48' : '#64748b' }
        ]}>
          {item.type === 'owe_you' ? 'ติดเงินคุณ' : item.type === 'you_owe' ? 'คุณติดเงิน' : 'ลงตัวแล้ว'}
        </Text>
      </View>

      <View style={styles.rightContent}>
        {item.balance !== 0 && (
          <Text style={[
            styles.balanceText,
            { color: item.type === 'owe_you' ? '#059669' : '#e11d48' }
          ]}>
            ฿{Math.abs(item.balance).toLocaleString()}
          </Text>
        )}
        <TouchableOpacity 
          style={styles.chatIconBtn}
          onPress={() => router.push(`/chat/${item.id}`)}
        >
          <MessageSquare size={18} color="#94a3b8" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>รายชื่อเพื่อน</Text>
          <TouchableOpacity style={styles.addButton}>
            <Plus size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={18} color="#94a3b8" style={styles.searchIcon} />
          <TextInput
            placeholder="ค้นหาเพื่อน..."
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Friends List */}
        <FlatList
          data={filteredFriends}
          renderItem={renderFriendItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listPadding}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>ไม่พบรายชื่อเพื่อน</Text>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginVertical: 20 
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  addButton: { 
    backgroundColor: '#4f46e5', 
    padding: 10, 
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#4f46e5',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 20,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 48, fontSize: 16, color: '#1e293b' },
  listPadding: { paddingBottom: 20 },
  friendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  avatarContainer: { position: 'relative' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#e2e8f0' },
  statusDot: { 
    position: 'absolute', bottom: 0, right: 0, 
    width: 14, height: 14, borderRadius: 7, 
    borderWidth: 2, borderColor: 'white' 
  },
  friendInfo: { flex: 1, marginLeft: 16 },
  friendName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  statusText: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  rightContent: { alignItems: 'flex-end' },
  balanceText: { fontSize: 15, fontWeight: 'bold' },
  chatIconBtn: { padding: 6, marginTop: 4 },
  emptyText: { textAlign: 'center', color: '#94a3b8', marginTop: 40 }
});