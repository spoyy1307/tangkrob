import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  Image, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView
} from 'react-native';
import { ArrowLeft, Send, Paperclip, Image as ImageIcon } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export const Chat = () => {
  const router = useRouter();
  const { friendId } = useLocalSearchParams();
  const [message, setMessage] = useState("");
  
  // Mock data (ในโปรเจกต์จริงอาจดึงจาก Context)
  const friend = {
    name: "นนท์",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80",
    online: true
  };

  const [messages, setMessages] = useState([
    { id: '1', text: "ส้มตำแซ่บมากเลย!", sender: "them", time: "10:30" },
    { id: '2', text: "จ่ายไปก่อนนะ รอบหน้าผมเลี้ยง", sender: "me", time: "10:31" },
    { id: '3', text: "โอเค ขอบคุณมาก!", sender: "them", time: "10:32" },
    { id: '4', text: "ผมโอนเงินให้แล้วนะครับ", sender: "them", time: "12:15" },
  ].reverse()); // Invert เพื่อให้ใช้กับ FlatList inverted ได้ง่าย

  const handleSend = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      sender: "me" as const,
      time: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([newMessage, ...messages]);
    setMessage("");
  };

  const renderItem = ({ item }: { item: typeof messages[0] }) => (
    <View style={[
      styles.messageWrapper, 
      item.sender === 'me' ? styles.myMessageWrapper : styles.theirMessageWrapper
    ]}>
      <View style={[
        styles.messageBubble,
        item.sender === 'me' ? styles.myBubble : styles.theirBubble
      ]}>
        <Text style={[styles.messageText, item.sender === 'me' && styles.myMessageText]}>
          {item.text}
        </Text>
        <Text style={[styles.timeText, item.sender === 'me' ? styles.myTime : styles.theirTime]}>
          {item.time}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        style={styles.container}
      >
        {/* Chat Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={22} color="#475569" />
          </TouchableOpacity>
          
          <View style={styles.profileSection}>
            <View>
              <Image source={{ uri: friend.avatar }} style={styles.avatar} />
              {friend.online && <View style={styles.onlineDot} />}
            </View>
            <View>
              <Text style={styles.friendName}>{friend.name}</Text>
              <Text style={styles.onlineStatus}>{friend.online ? "ออนไลน์" : "ออฟไลน์"}</Text>
            </View>
          </View>
        </View>

        {/* Messages List */}
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          inverted // ทำให้รายการเริ่มจากล่างขึ้นบน
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Input Bar */}
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.iconBtn}><Paperclip size={20} color="#94a3b8" /></TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}><ImageIcon size={20} color="#94a3b8" /></TouchableOpacity>
          
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="พิมพ์ข้อความ..."
            placeholderTextColor="#94a3b8"
            style={styles.input}
            multiline={false}
          />
          
          <TouchableOpacity 
            onPress={handleSend}
            style={[styles.sendBtn, !message.trim() && styles.sendBtnDisabled]}
          >
            <Send size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingTop: Platform.OS === 'android' ? 40 : 16,
  },
  backBtn: { padding: 8, marginRight: 8 },
  profileSection: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#e2e8f0' },
  onlineDot: { 
    position: 'absolute', bottom: 0, right: 0, 
    width: 12, height: 12, borderRadius: 6, 
    backgroundColor: '#10b981', borderWidth: 2, borderColor: '#fff' 
  },
  friendName: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  onlineStatus: { fontSize: 12, color: '#10b981' },

  listContent: { padding: 16, gap: 12 },
  messageWrapper: { flexDirection: 'row', marginBottom: 4 },
  myMessageWrapper: { justifyContent: 'flex-end' },
  theirMessageWrapper: { justifyContent: 'flex-start' },
  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.02, shadowRadius: 5, elevation: 1 },
  myBubble: { backgroundColor: '#059669', borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#f1f5f9' },
  messageText: { fontSize: 14, color: '#334155', lineHeight: 20 },
  myMessageText: { color: '#fff' },
  timeText: { fontSize: 10, marginTop: 4 },
  myTime: { color: '#dcfce7', textAlign: 'right' },
  theirTime: { color: '#94a3b8' },

  inputBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 12, 
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
  },
  iconBtn: { padding: 8 },
  input: { 
    flex: 1, 
    height: 40, 
    backgroundColor: '#f1f5f9', 
    borderRadius: 20, 
    paddingHorizontal: 16, 
    marginHorizontal: 8,
    fontSize: 14,
    color: '#1e293b'
  },
  sendBtn: { 
    width: 40, height: 40, 
    borderRadius: 20, 
    backgroundColor: '#059669', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  sendBtnDisabled: { backgroundColor: '#94a3b8' }
});