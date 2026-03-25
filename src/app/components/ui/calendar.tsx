import * as React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
// ในอนาคตที่บ้าน แนะนำให้ลง: npm install date-fns
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval 
} from "date-fns";

// หมายเหตุ: เนื่องจาก react-day-picker ใช้ไม่ได้บน Native 
// ผมจึงสร้างคอมโพเนนต์ Calendar ขึ้นมาใหม่โดยใช้ Logic พื้นฐานให้ครบตามเดิม
function Calendar({
  className,
  style,
  onSelect,
  selected,
  ...props
}: any) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  // ส่วนหัวปฏิทิน (เดือน/ปี และปุ่มเปลี่ยนเดือน)
  const renderHeader = () => {
    return (
      <View style={styles.header}>
        <Text style={styles.monthLabel}>
          {format(currentMonth, "MMMM yyyy")}
        </Text>
        <View style={styles.nav}>
          <TouchableOpacity 
            onPress={() => setCurrentMonth(subMonths(currentMonth, 1))}
            style={styles.navButton}
          >
            <ChevronLeft size={18} color="#18181b" />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setCurrentMonth(addMonths(currentMonth, 1))}
            style={styles.navButton}
          >
            <ChevronRight size={18} color="#18181b" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // ส่วนชื่อวัน (อา. - ส.)
  const renderDays = () => {
    const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    return (
      <View style={styles.daysRow}>
        {days.map((day, i) => (
          <Text key={i} style={styles.dayHeaderCell}>{day}</Text>
        ))}
      </View>
    );
  };

  // ส่วนตารางวันที่
  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });
    const rows: any[] = [];
    let days: any[] = [];

    calendarDays.forEach((day, i) => {
      const isSelected = selected ? isSameDay(day, selected) : false;
      const isCurrentMonth = isSameMonth(day, monthStart);

      days.push(
        <TouchableOpacity
          key={day.toString()}
          style={[
            styles.cell,
            isSelected && styles.selectedCell,
            !isCurrentMonth && styles.outsideCell
          ]}
          onPress={() => onSelect?.(day)}
        >
          <Text style={[
            styles.cellText,
            isSelected && styles.selectedCellText,
            !isCurrentMonth && styles.outsideCellText
          ]}>
            {format(day, "d")}
          </Text>
        </TouchableOpacity>
      );

      if ((i + 1) % 7 === 0) {
        rows.push(<View key={day.toString()} style={styles.row}>{days}</View>);
        days = [];
      }
    });

    return <View>{rows}</View>;
  };

  return (
    <View style={[styles.container, style]}>
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "white",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  monthLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#18181b",
  },
  nav: {
    flexDirection: "row",
    gap: 8,
  },
  navButton: {
    padding: 4,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 6,
  },
  daysRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  dayHeaderCell: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    color: "#71717a",
    fontWeight: "400",
  },
  row: {
    flexDirection: "row",
    marginBottom: 4,
  },
  cell: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  cellText: {
    fontSize: 14,
    color: "#18181b",
  },
  selectedCell: {
    backgroundColor: "#18181b",
  },
  selectedCellText: {
    color: "white",
    fontWeight: "600",
  },
  outsideCell: {
    opacity: 0.3,
  },
  outsideCellText: {
    color: "#a1a1aa",
  },
});

export { Calendar };