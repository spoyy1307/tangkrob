import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  TextInput, Modal, SafeAreaView, KeyboardAvoidingView, Platform
} from 'react-native';
import { Plus, Users, ChevronRight, X } from "lucide-react-native";
import { useRouter } from "expo-router";

export const Groups = () => {
  const router = useRouter();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [groups, setGroups] = useState([
    { id: '1', name: "เพื่อนมหาลัย", members: 5, balance: 1200, type: "owe_you", color: "#3b82f6" },
    { id: '2', name: "ทริปหัวหิน 2567", members: 4, balance: -749.50, type: "you_owe", color: "#10b981" },
    { id: '3', name: "รูมเมท", members: 2, balance: 0, type: "settled", color: "#f59e0b" },
    { id: '4', name: "ครอบครัว", members: 6, balance: 450, type: "owe_you", color: "#6366f1" },
  ]);

  const handleCreateGroup = () => {
    if (!newGroupName.trim()) return;
    
    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#6366f1", "#a855f7", "#ec4899"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newGroup = {
      id: String(groups.length + 1),
      name: newGroupName,
      members: 1,
      balance: 0,
      type: "settled" as const,
      color: randomColor
    };
    
    setGroups([newGroup, ...groups]); // เอาอันใหม่ขึ้นบนสุด
    setNewGroupName("");
    setShowCreateModal(false);
  };

  const renderGroupItem = ({ item }: { item: typeof groups[0] }) => (
    <TouchableOpacity 
      style={styles.groupCard}
      onPress={() => router.push(`/groups/${item.id}`)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconBox, { backgroundColor: item.color }]}>
        <Users size={24} color="white" />
      </View>
      
      <View style={styles.groupInfo}>
        <Text style={styles.groupName}>{item.name}</Text>
        <Text style={styles.memberCount}>{item.members} สมาชิก</Text>
      </View>

      <View style={styles.balanceInfo}>
        <Text style={[
          styles.statusLabel,
          { color: item.type === 'owe_you' ? '#059669' : item.type === 'you_owe' ? '#e11d48' : '#94a3b8' }
        ]}>
          {item.type === 'owe_you' ? 'ได้รับคืน' : item.type === 'you_owe' ? 'ต้องจ่าย' : 'ลงตัวแล้ว'}
        </Text>
        {item.balance !== 0 && (
          <Text style={[
            styles.balanceAmount,
            { color: item.type === 'owe_you' ? '#059669' : '#e11d48' }
          ]}>
            ฿{Math.abs(item.balance).toLocaleString()}
          </Text>
        )}
      </View>
      <ChevronRight size={20} color="#cbd5e1" style={styles.chevron} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>กลุ่มของคุณ</Text>
          <TouchableOpacity 
            style={styles.plusBtn}
            onPress={() => setShowCreateModal(true)}
          >
            <Plus size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Groups List */}
        <FlatList
          data={groups}
          renderItem={renderGroupItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <TouchableOpacity 
              style={styles.dashedBtn}
              onPress={() => setShowCreateModal(true)}
            >
              <Plus size={18} color="#94a3b8" />
              <Text style={styles.dashedBtnText}>สร้างกลุ่มใหม่</Text>
            </TouchableOpacity>
          }
        />

        {/* Create Group Modal */}
        <Modal
          visible={showCreateModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowCreateModal(false)}
        >
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView 
              behavior={Platform.OS === "ios" ? "padding" : "height"}
              style={styles.modalContainer}
            >
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>สร้างกลุ่มใหม่</Text>
                  <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                    <X size={24} color="#94a3b8" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.inputLabel}>ชื่อกลุ่ม</Text>
                <TextInput
                  style={styles.input}
                  placeholder="เช่น เพื่อนมหาลัย, ทริปหัวหิน..."
                  placeholderTextColor="#94a3b8"
                  value={newGroupName}
                  onChangeText={setNewGroupName}
                  autoFocus
                />

                <View style={styles.modalActions}>
                  <TouchableOpacity 
                    style={styles.cancelBtn}
                    onPress={() => setShowCreateModal(false)}
                  >
                    <Text style={styles.cancelBtnText}>ยกเลิก</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.createBtn, !newGroupName.trim() && styles.btnDisabled]}
                    onPress={handleCreateGroup}
                    disabled={!newGroupName.trim()}
                  >
                    <Text style={styles.createBtnText}>สร้างกลุ่ม</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </View>
        </Modal>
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
  plusBtn: { 
    backgroundColor: '#059669', 
    padding: 10, 
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#059669',
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  listContent: { paddingBottom: 40 },
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 24,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  iconBox: {
    width: 48, height: 48, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center'
  },
  groupInfo: { flex: 1, marginLeft: 16 },
  groupName: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  memberCount: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  balanceInfo: { alignItems: 'flex-end', marginRight: 8 },
  statusLabel: { fontSize: 11, fontWeight: '600' },
  balanceAmount: { fontSize: 15, fontWeight: 'bold', marginTop: 2 },
  chevron: { marginLeft: 4 },
  dashedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#e2e8f0',
    borderRadius: 24,
    marginTop: 8,
    gap: 8
  },
  dashedBtnText: { color: '#94a3b8', fontSize: 14, fontWeight: '600' },
  
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20
  },
  modalContainer: { width: '100%' },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    height: 52,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 24
  },
  modalActions: { flexDirection: 'row', gap: 12 },
  cancelBtn: {
    flex: 1, height: 52, borderRadius: 16,
    borderWidth: 1, borderColor: '#e2e8f0',
    justifyContent: 'center', alignItems: 'center'
  },
  cancelBtnText: { color: '#94a3b8', fontWeight: 'bold' },
  createBtn: {
    flex: 1, height: 52, borderRadius: 16,
    backgroundColor: '#059669',
    justifyContent: 'center', alignItems: 'center'
  },
  createBtnText: { color: 'white', fontWeight: 'bold' },
  btnDisabled: { backgroundColor: '#cbd5e1' }
});