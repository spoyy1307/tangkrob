import React, { useState, useMemo } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  StyleSheet, Alert, ActivityIndicator, Platform 
} from 'react-native';
import { Camera, X, Plus, Users, Receipt, ArrowRight, Check, QrCode } from "lucide-react-native";
import QRCode from 'react-native-qrcode-svg'; // ต้องลงเพิ่ม: npx expo install react-native-qrcode-svg react-native-svg

export const AddExpense = () => {
  const [step, setStep] = useState(1);
  const [isScanning, setIsScanning] = useState(false);
  
  // Form states
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  const [items, setItems] = useState<Array<{ id: number; name: string; price: number; splitWith: string[] }>>([]);

  // Mock data
  const groups = [
    { id: "1", name: "เพื่อนมหาลัย", members: ["คุณ", "นนท์", "มุก", "ก้อง"] },
    { id: "2", name: "ทริปหัวหิน", members: ["คุณ", "นนท์", "เดียร์"] },
  ];
  const allFriends = ["นนท์", "มุก", "ก้อง", "เดียร์", "พลอย"];

  const availablePeople = useMemo(() => {
    if (selectedGroup) {
      const group = groups.find(g => g.id === selectedGroup);
      return group ? group.members : ["คุณ"];
    }
    return ["คุณ", ...selectedFriends];
  }, [selectedGroup, selectedFriends]);

  const totalAmount = items.reduce((sum, item) => sum + item.price, 0);

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      const ocrItems = [
        { id: Date.now(), name: "ส้มตำปูปลาร้า", price: 120, splitWith: availablePeople },
        { id: Date.now() + 1, name: "ลาบหมู", price: 85, splitWith: availablePeople },
      ];
      setItems(ocrItems);
      setStep(2);
    }, 2000);
  };

  const addItem = () => {
    if (!itemName || !itemPrice) return;
    setItems([...items, { id: Date.now(), name: itemName, price: parseFloat(itemPrice), splitWith: availablePeople }]);
    setItemName(""); setItemPrice("");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {step === 1 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>เพิ่มรายการใหม่</Text>
          
          <TouchableOpacity style={styles.scanButton} onPress={startScan} disabled={isScanning}>
            {isScanning ? <ActivityIndicator color="#059669" /> : <Camera size={32} color="#94a3b8" />}
            <Text style={styles.scanText}>{isScanning ? "กำลังประมวลผล..." : "สแกนใบเสร็จ (OCR)"}</Text>
          </TouchableOpacity>

          <View style={styles.inputGroup}>
            <View style={styles.inputBox}>
              <Receipt size={20} color="#94a3b8" />
              <TextInput placeholder="จ่ายค่าอะไร?" value={itemName} onChangeText={setItemName} style={styles.input} />
            </View>
            <View style={styles.inputBox}>
              <Text style={styles.currencySymbol}>฿</Text>
              <TextInput placeholder="0.00" value={itemPrice} onChangeText={setItemPrice} keyboardType="decimal-pad" style={[styles.input, styles.priceInput]} />
            </View>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={addItem}>
            <Plus size={20} color="white" />
            <Text style={styles.addButtonText}>เพิ่มรายการ</Text>
          </TouchableOpacity>

          {items.map(item => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemRowText}>{item.name}</Text>
              <Text style={styles.itemRowPrice}>฿{item.price}</Text>
              <TouchableOpacity onPress={() => setItems(items.filter(i => i.id !== item.id))}><X size={16} color="#ef4444" /></TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity 
            style={[styles.nextButton, items.length === 0 && styles.disabledButton]} 
            onPress={() => setStep(2)} 
            disabled={items.length === 0}
          >
            <Text style={styles.nextButtonText}>ดำเนินการต่อ</Text>
            <ArrowRight size={20} color="white" />
          </TouchableOpacity>
        </View>
      )}

      {step === 2 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>แยกจ่ายตามจริง</Text>
          {items.map((item, idx) => (
            <View key={item.id} style={styles.splitBox}>
              <View style={styles.splitHeader}>
                <Text style={styles.splitName}>{item.name}</Text>
                <Text style={styles.splitPrice}>฿{item.price}</Text>
              </View>
              <View style={styles.chipRow}>
                {availablePeople.map(p => (
                  <TouchableOpacity 
                    key={p} 
                    style={[styles.miniChip, item.splitWith.includes(p) && styles.miniChipActive]}
                    onPress={() => {
                       const newItems = [...items];
                       newItems[idx].splitWith = item.splitWith.includes(p) 
                        ? item.splitWith.filter(f => f !== p) 
                        : [...item.splitWith, p];
                       setItems(newItems);
                    }}
                  >
                    <Text style={[styles.miniChipText, item.splitWith.includes(p) && styles.miniChipTextActive]}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
          <TouchableOpacity style={styles.nextButton} onPress={() => setStep(3)}>
            <Text style={styles.nextButtonText}>สรุปยอดหาร</Text>
            <Check size={20} color="white" />
          </TouchableOpacity>
        </View>
      )}

      {step === 3 && (
        <View style={[styles.card, styles.finalCard]}>
          <View style={styles.successIcon}><Check size={32} color="#059669" /></View>
          <Text style={styles.cardTitle}>สรุปรายการ</Text>
          
          <View style={styles.summaryList}>
            {availablePeople.filter(p => p !== "คุณ").map(p => {
              const total = items.reduce((s, i) => i.splitWith.includes(p) ? s + (i.price / i.splitWith.length) : s, 0);
              return (
                <View key={p} style={styles.summaryRow}>
                  <Text style={styles.summaryName}>{p}</Text>
                  <Text style={styles.summaryTotal}>฿{total.toFixed(2)}</Text>
                </View>
              );
            })}
          </View>

          <View style={styles.qrSection}>
            <QRCode value="0801234567" size={150} />
            <Text style={styles.qrText}>สแกนเพื่อโอนเงิน (PromptPay)</Text>
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={() => setStep(1)}>
            <Text style={styles.nextButtonText}>ส่งแจ้งเตือนเพื่อน</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 32, padding: 24, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  cardTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b', marginBottom: 20, textAlign: 'center' },
  scanButton: { height: 120, borderSize: 2, borderStyle: 'dashed', borderColor: '#e2e8f0', borderRadius: 24, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc', marginBottom: 20 },
  scanText: { fontSize: 13, color: '#64748b', marginTop: 8, fontWeight: '500' },
  inputGroup: { gap: 12, marginBottom: 20 },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f5f9', borderRadius: 16, paddingHorizontal: 16, height: 56 },
  input: { flex: 1, marginLeft: 12, fontSize: 16, color: '#1e293b' },
  currencySymbol: { fontSize: 18, fontWeight: '700', color: '#94a3b8' },
  priceInput: { fontWeight: '700' },
  addButton: { backgroundColor: '#059669', flexDirection: 'row', height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', gap: 8 },
  addButtonText: { color: 'white', fontWeight: '700' },
  itemRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0fdf4', padding: 12, borderRadius: 12, marginTop: 8 },
  itemRowText: { flex: 1, fontSize: 14, color: '#1e293b' },
  itemRowPrice: { fontWeight: '700', color: '#059669', marginRight: 12 },
  nextButton: { backgroundColor: '#059669', height: 60, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 24 },
  nextButtonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  disabledButton: { backgroundColor: '#cbd5e1' },
  splitBox: { backgroundColor: '#f8fafc', padding: 16, borderRadius: 20, marginBottom: 12 },
  splitHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  splitName: { fontWeight: '700', color: '#1e293b' },
  splitPrice: { fontWeight: '700', color: '#059669' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  miniChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: '#fff', borderSize: 1, borderColor: '#e2e8f0' },
  miniChipActive: { backgroundColor: '#059669', borderColor: '#059669' },
  miniChipText: { fontSize: 11, color: '#64748b' },
  miniChipTextActive: { color: '#fff', fontWeight: '700' },
  finalCard: { alignItems: 'center' },
  successIcon: { width: 64, height: 64, backgroundColor: '#dcfce7', borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  summaryList: { width: '100%', marginBottom: 24 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  summaryName: { fontSize: 15, color: '#475569' },
  summaryTotal: { fontSize: 16, fontWeight: '700', color: '#059669' },
  qrSection: { alignItems: 'center', backgroundColor: '#f8fafc', padding: 24, borderRadius: 24, width: '100%' },
  qrText: { fontSize: 10, color: '#94a3b8', marginTop: 12 }
});