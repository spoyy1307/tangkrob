import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, Platform, FlatList
} from 'react-native';
import { 
  TrendingDown, TrendingUp, Calendar, 
  Filter, ChevronDown 
} from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient';

export const IncomeExpense = () => {
  const [selectedMonth, setSelectedMonth] = useState("มีนาคม 2026");
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  const summary = { totalIncome: 5240.0, totalExpense: 3890.5, balance: 1349.5 };

  const transactions = [
    { id: '1', title: "ค่าอาหาร", group: "เพื่อนมหาลัย", amount: -450, type: "expense", date: "23 ก.พ." },
    { id: '2', title: "รับคืนจากมุก", group: "ส่วนตัว", amount: 350, type: "income", date: "22 ก.พ." },
    { id: '3', title: "ค่าทางด่วน", group: "ทริปหัวหิน", amount: -120, type: "expense", date: "21 ก.พ." },
    { id: '4', title: "รับคืนจากก้อง", group: "ส่วนตัว", amount: 850, type: "income", date: "20 ก.พ." },
  ];

  const groupSummary = [
    { group: "เพื่อนมหาลัย", income: 1200, expense: 850, balance: 350 },
    { group: "ทริปหัวหิน", income: 0, expense: 120, balance: -120 },
    { group: "ส่วนตัว", income: 1200, expense: 380, balance: 820 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>รายรับ/รายจ่าย</Text>
          <Text style={styles.subtitle}>ติดตามการเงินของคุณ</Text>
        </View>

        {/* Month Selector */}
        <TouchableOpacity 
          style={styles.monthSelector}
          onPress={() => setShowMonthPicker(!showMonthPicker)}
          activeOpacity={0.7}
        >
          <View style={styles.row}>
            <Calendar size={20} color="#059669" />
            <Text style={styles.monthText}>{selectedMonth}</Text>
          </View>
          <ChevronDown size={20} color="#94a3b8" />
        </TouchableOpacity>

        {/* Summary Cards Grid */}
        <View style={styles.summaryGrid}>
          <View style={styles.smallCard}>
            <View style={styles.iconRow}>
              <TrendingUp size={14} color="#059669" />
              <Text style={styles.cardLabel}>รายรับ</Text>
            </View>
            <Text style={styles.incomeValue}>฿{summary.totalIncome.toLocaleString()}</Text>
          </View>

          <View style={styles.smallCard}>
            <View style={styles.iconRow}>
              <TrendingDown size={14} color="#e11d48" />
              <Text style={styles.cardLabel}>รายจ่าย</Text>
            </View>
            <Text style={styles.expenseValue}>฿{summary.totalExpense.toLocaleString()}</Text>
          </View>

          <LinearGradient colors={['#059669', '#047857']} style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>คงเหลือ</Text>
            <Text style={styles.balanceValue}>฿{summary.balance.toLocaleString()}</Text>
          </LinearGradient>
        </View>

        {/* Group Summary Table */}
        <Text style={styles.sectionTitle}>สรุปตามกลุ่ม</Text>
        <View style={styles.groupTable}>
          {groupSummary.map((item, idx) => (
            <View key={item.group} style={[styles.groupRow, idx === 0 && { borderTopWidth: 0 }]}>
              <View style={styles.groupMainInfo}>
                <Text style={styles.groupName}>{item.group}</Text>
                <View style={styles.groupDetailRow}>
                  <Text style={styles.subIncome}>รับ ฿{item.income.toLocaleString()}</Text>
                  <Text style={styles.subExpense}>จ่าย ฿{item.expense.toLocaleString()}</Text>
                </View>
              </View>
              <Text style={[
                styles.groupBalance, 
                { color: item.balance > 0 ? '#059669' : item.balance < 0 ? '#e11d48' : '#94a3b8' }
              ]}>
                {item.balance > 0 ? '+' : ''}฿{item.balance.toLocaleString()}
              </Text>
            </View>
          ))}
        </View>

        {/* Transactions List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>รายการทั้งหมด</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Filter size={16} color="#059669" />
            <Text style={styles.filterText}>กรอง</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionList}>
          {transactions.map((item) => (
            <View key={item.id} style={styles.transactionCard}>
              <View style={[styles.typeIcon, { backgroundColor: item.type === 'income' ? '#dcfce7' : '#ffe4e6' }]}>
                {item.type === 'income' ? 
                  <TrendingUp size={20} color="#059669" /> : 
                  <TrendingDown size={20} color="#e11d48" />
                }
              </View>
              <View style={styles.txInfo}>
                <Text style={styles.txTitle}>{item.title}</Text>
                <Text style={styles.txSub}>{item.group} • {item.date}</Text>
              </View>
              <Text style={[styles.txAmount, { color: item.type === 'income' ? '#059669' : '#e11d48' }]}>
                {item.amount > 0 ? '+' : ''}฿{Math.abs(item.amount).toLocaleString()}
              </Text>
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
  header: { marginTop: 20, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 2 },
  
  monthSelector: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', padding: 16, borderRadius: 20,
    borderWidth: 1, borderColor: '#f1f5f9', marginBottom: 20
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  monthText: { fontSize: 16, fontWeight: '600', color: '#1e293b' },

  summaryGrid: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  smallCard: { 
    flex: 1, backgroundColor: '#fff', padding: 12, 
    borderRadius: 20, borderWidth: 1, borderColor: '#f1f5f9' 
  },
  balanceCard: { flex: 1.2, padding: 12, borderRadius: 20, justifyContent: 'center' },
  iconRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 },
  cardLabel: { fontSize: 11, color: '#64748b' },
  incomeValue: { fontSize: 15, fontWeight: 'bold', color: '#059669' },
  expenseValue: { fontSize: 15, fontWeight: 'bold', color: '#e11d48' },
  balanceLabel: { fontSize: 11, color: '#d1fae5', marginBottom: 4 },
  balanceValue: { fontSize: 18, fontWeight: 'bold', color: '#fff' },

  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  
  groupTable: { backgroundColor: '#fff', borderRadius: 24, borderWidth: 1, borderColor: '#f1f5f9', marginBottom: 24 },
  groupRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  groupMainInfo: { flex: 1 },
  groupName: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  groupDetailRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  subIncome: { fontSize: 11, color: '#059669' },
  subExpense: { fontSize: 11, color: '#e11d48' },
  groupBalance: { fontSize: 14, fontWeight: 'bold' },

  filterBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  filterText: { color: '#059669', fontSize: 14, fontWeight: '600' },
  
  transactionList: { gap: 10 },
  transactionCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    padding: 16, borderRadius: 20, borderWidth: 1, borderColor: '#f1f5f9'
  },
  typeIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  txInfo: { flex: 1, marginLeft: 12 },
  txTitle: { fontSize: 14, fontWeight: 'bold', color: '#1e293b' },
  txSub: { fontSize: 10, color: '#94a3b8', marginTop: 2 },
  txAmount: { fontSize: 15, fontWeight: 'bold' }
});