import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  StyleSheet, LayoutAnimation, Platform, UIManager 
} from 'react-native';
import { Search, Filter, ShoppingCart, Coffee, FileText, ArrowUpRight, ChevronDown } from "lucide-react-native";
import { useRouter } from "expo-router";

// เปิดใช้งาน LayoutAnimation สำหรับ Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const Activity = () => {
  const router = useRouter();
  const [showFilter, setShowFilter] = useState(false);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  
  const groups = ["เพื่อนมหาลัย", "ทริปหัวหิน", "รูมเมท", "ครอบครัว"];
  
  const activities = [
    { id: 1, title: "ส้มตำปูปลาร้า", group: "เพื่อนมหาลัย", groupId: "1", amount: 450, type: "paid", date: "วันนี้, 12:30", icon: ShoppingCart, color: "#dbeafe", iconColor: "#2563eb" },
    { id: 2, title: "ค่าทางด่วน", group: "ทริปหัวหิน", groupId: "2", amount: 120, type: "borrowed", date: "เมื่อวาน, 18:45", icon: ArrowUpRight, color: "#ffedd5", iconColor: "#ea580c" },
    { id: 3, title: "ค่ากาแฟ", group: "ส่วนตัว", groupId: null, amount: 85, type: "paid", date: "20 ก.พ., 09:15", icon: Coffee, color: "#dcfce7", iconColor: "#059669" },
    { id: 4, title: "ค่าอาหารเย็น", group: "เพื่อนมหาลัย", groupId: "1", amount: 980, type: "settled", date: "19 ก.พ., 20:30", icon: FileText, color: "#f1f5f9", iconColor: "#475569" },
  ];

  const toggleFilter = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowFilter(!showFilter);
  };

  const toggleGroup = (group: string) => {
    if (selectedGroups.includes(group)) {
      setSelectedGroups(selectedGroups.filter(g => g !== group));
    } else {
      setSelectedGroups([...selectedGroups, group]);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header & Filter Button */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>กิจกรรมล่าสุด</Text>
        <TouchableOpacity 
          onPress={toggleFilter}
          style={[styles.filterBtn, (showFilter || selectedGroups.length > 0) && styles.filterBtnActive]}
        >
          <Filter size={20} color={showFilter || selectedGroups.length > 0 ? "#059669" : "#94a3b8"} />
          {selectedGroups.length > 0 && !showFilter && <View style={styles.filterDot} />}
        </TouchableOpacity>
      </View>

      {/* Filter Panel (Collapsible) */}
      {showFilter && (
        <View style={styles.filterPanel}>
          <Text style={styles.filterLabel}>กลุ่ม</Text>
          <View style={styles.groupChipContainer}>
            {groups.map(group => {
              const isActive = selectedGroups.includes(group);
              return (
                <TouchableOpacity
                  key={group}
                  onPress={() => toggleGroup(group)}
                  style={[styles.chip, isActive && styles.chipActive]}
                >
                  <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{group}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.filterActions}>
            <TouchableOpacity onPress={() => setSelectedGroups([])} style={styles.clearBtn}>
              <Text style={styles.clearBtnText}>ล้างตัวกรอง</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleFilter} style={styles.applyBtn}>
              <Text style={styles.applyBtnText}>ใช้ตัวกรอง</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Search size={18} color="#94a3b8" style={styles.searchIcon} />
        <TextInput 
          placeholder="ค้นหาตามชื่อร้าน หรือกลุ่ม..." 
          style={styles.searchInput}
          placeholderTextColor="#94a3b8"
        />
      </View>

      {/* Activity List */}
      <View style={styles.listContainer}>
        {activities.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            onPress={() => item.groupId && router.push(`/groups/${item.groupId}`)}
            style={styles.activityItem}
          >
            <View style={[styles.iconBox, { backgroundColor: item.color }]}>
              <item.icon size={24} color={item.iconColor} />
            </View>

            <View style={styles.infoContainer}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSub}>{item.group} • {item.date}</Text>
            </View>

            <View style={styles.amountContainer}>
              <Text style={[
                styles.amountText, 
                item.type === 'paid' ? styles.textEmerald : 
                item.type === 'borrowed' ? styles.textRose : styles.textSlate
              ]}>
                {item.type === 'borrowed' ? '-' : '+'} ฿{item.amount.toLocaleString()}
              </Text>
              <Text style={styles.statusText}>
                {item.type === 'paid' ? 'จ่ายไป' : item.type === 'borrowed' ? 'ติดค้าง' : 'ชำระแล้ว'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  filterBtn: { padding: 8, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: '#f1f5f9' },
  filterBtnActive: { backgroundColor: '#dcfce7', borderColor: '#86efac' },
  filterDot: { position: 'absolute', top: 6, right: 6, width: 8, height: 8, backgroundColor: '#059669', borderRadius: 4 },
  
  filterPanel: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16, borderSize: 1, borderColor: '#f1f5f9' },
  filterLabel: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 12 },
  groupChipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderSize: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc' },
  chipActive: { backgroundColor: '#059669', borderColor: '#059669' },
  chipText: { fontSize: 12, color: '#64748b' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  
  filterActions: { flexDirection: 'row', gap: 8 },
  clearBtn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#f1f5f9', alignItems: 'center' },
  clearBtnText: { color: '#64748b', fontSize: 14, fontWeight: '600' },
  applyBtn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#059669', alignItems: 'center' },
  applyBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },

  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 12, marginBottom: 20, borderSize: 1, borderColor: '#f1f5f9' },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 48, fontSize: 14, color: '#1e293b' },

  listContainer: { gap: 12 },
  activityItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 16, borderSize: 1, borderColor: '#f1f5f9' },
  iconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  infoContainer: { flex: 1, marginLeft: 12 },
  itemTitle: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  itemSub: { fontSize: 10, color: '#94a3b8', marginTop: 2 },
  amountContainer: { alignItems: 'flex-end' },
  amountText: { fontSize: 14, fontWeight: '700' },
  statusText: { fontSize: 10, color: '#94a3b8', marginTop: 2 },
  textEmerald: { color: '#059669' },
  textRose: { color: '#e11d48' },
  textSlate: { color: '#475569' },
});