import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, Platform, LayoutAnimation, UIManager
} from 'react-native';
import { 
  HelpCircle, ChevronDown, Mail, 
  MessageSquare, FileText, Shield 
} from "lucide-react-native";

// เปิดใช้งาน LayoutAnimation สำหรับ Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const Help = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    { id: 1, question: "ตังค์ครบคืออะไร?", answer: "ตังค์ครบเป็นแอปพลิเคชันสำหรับจัดการค่าใช้จ่ายกลุ่มและหารบิล ช่วยให้คุณสามารถแบ่งจ่ายค่าใช้จ่ายกับเพื่อนได้อย่างง่ายดาย พร้อมระบบ OCR สแกนใบเสร็จและ PromptPay QR Code" },
    { id: 2, question: "วิธีสร้างกลุ่มใหม่", answer: "ไปที่หน้า 'กลุ่ม' แล้วกดปุ่ม '+ สร้างกลุ่มใหม่' ใส่ชื่อกลุ่มและเพิ่มสมาชิกที่คุณต้องการ จากนั้นกดยืนยันเพื่อสร้างกลุ่ม" },
    { id: 3, question: "วิธีสแกนใบเสร็จด้วย OCR", answer: "ไปที่หน้า 'เพิ่มรายการ' กดปุ่ม 'สแกนบิล' ระบบจะอ่านข้อมูลจากใบเสร็จและแยกรายการพร้อมราคาให้อัตโนมัติ" },
    { id: 4, question: "วิธีการแบ่งจ่ายค่าใช้จ่าย", answer: "หลังจากเพิ่มรายการแล้ว คุณสามารถเลือกวิธีแบ่งจ่ายได้ 3 แบบ: แบ่งเท่าๆ กัน, คำนวณเอง, หรือระบุจำนวนตายตัว" },
    { id: 5, question: "PromptPay QR Code คืออะไร?", answer: "หลังจากแบ่งจ่ายเสร็จ ระบบจะสร้าง QR Code PromptPay ให้อัตโนมัติ เพื่อนสามารถสแกนและโอนเงินให้คุณได้ทันที" },
  ];

  const supportOptions = [
    { icon: Mail, title: "อีเมล", desc: "support@tangkrob.app", color: "#dbeafe", textColor: "#2563eb" },
    { icon: MessageSquare, title: "แชท", desc: "พูดคุยกับเรา", color: "#dcfce7", textColor: "#059669" },
    { icon: FileText, title: "เอกสารประกอบ", desc: "คู่มือการใช้งาน", color: "#f3e8ff", textColor: "#9333ea" },
  ];

  const toggleFaq = (id: number) => {
    // ใช้ LayoutAnimation เพื่อให้ตอนกาง FAQ ออกดูนุ่มนวล
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>ช่วยเหลือและสนับสนุน</Text>
          <Text style={styles.subtitle}>ค้นหาคำตอบและรับความช่วยเหลือ</Text>
        </View>

        {/* Support Options Grid */}
        <View style={styles.supportGrid}>
          {supportOptions.map((option, idx) => (
            <TouchableOpacity key={idx} style={styles.supportCard} activeOpacity={0.7}>
              <View style={[styles.iconBox, { backgroundColor: option.color }]}>
                <option.icon size={24} color={option.textColor} />
              </View>
              <View style={styles.supportInfo}>
                <Text style={styles.supportTitle}>{option.title}</Text>
                <Text style={styles.supportDesc}>{option.desc}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ Section */}
        <View style={styles.faqHeader}>
          <HelpCircle size={20} color="#059669" />
          <Text style={styles.faqHeaderText}>คำถามที่พบบ่อย</Text>
        </View>

        <View style={styles.faqList}>
          {faqs.map((faq) => (
            <View key={faq.id} style={styles.faqItem}>
              <TouchableOpacity 
                style={styles.faqTrigger} 
                onPress={() => toggleFaq(faq.id)}
                activeOpacity={0.6}
              >
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <ChevronDown 
                  size={20} 
                  color="#94a3b8" 
                  style={{ transform: [{ rotate: expandedFaq === faq.id ? '180deg' : '0deg' }] }}
                />
              </TouchableOpacity>
              
              {expandedFaq === faq.id && (
                <View style={styles.faqAnswerContainer}>
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Version Info */}
        <View style={styles.footer}>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>เวอร์ชัน 1.0.0</Text>
          </View>
          <Text style={styles.copyrightText}>© 2026 ตังค์ครบ. All rights reserved.</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#f8fafc', paddingHorizontal: 20 },
  header: { marginTop: 24, marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 4 },
  
  supportGrid: { gap: 12, marginBottom: 32 },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  iconBox: {
    width: 48, height: 48, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center'
  },
  supportInfo: { flex: 1, marginLeft: 16 },
  supportTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  supportDesc: { fontSize: 12, color: '#64748b', marginTop: 2 },

  faqHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  faqHeaderText: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  
  faqList: { gap: 10, marginBottom: 32 },
  faqItem: {
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    overflow: 'hidden'
  },
  faqTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
  },
  faqQuestion: { fontSize: 14, fontWeight: '600', color: '#334155', flex: 1, paddingRight: 10 },
  faqAnswerContainer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  faqAnswer: { fontSize: 14, color: '#64748b', lineHeight: 22, paddingTop: 12 },

  footer: { alignItems: 'center', paddingVertical: 20 },
  versionBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8
  },
  versionText: { fontSize: 11, fontWeight: 'bold', color: '#94a3b8' },
  copyrightText: { fontSize: 11, color: '#cbd5e1' }
});