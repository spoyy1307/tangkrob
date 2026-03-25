import * as React from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  ViewStyle, 
  TextStyle 
} from "react-native";

// --- Table Root ---
function Table({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={true}>
      <View style={[styles.table, style]}>
        {children}
      </View>
    </ScrollView>
  );
}

// --- Table Header ---
function TableHeader({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.header, style]}>{children}</View>;
}

// --- Table Body ---
function TableBody({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={style}>{children}</View>;
}

// --- Table Footer ---
function TableFooter({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

// --- Table Row ---
function TableRow({ children, style, isLast }: { children: React.ReactNode; style?: ViewStyle; isLast?: boolean }) {
  return (
    <View style={[styles.row, !isLast && styles.borderBottom, style]}>
      {children}
    </View>
  );
}

// --- Table Head (Cell ใน Header) ---
function TableHead({ children, style, width = 100 }: { children: React.ReactNode; style?: TextStyle; width?: number }) {
  return (
    <View style={[styles.cell, { width }]}>
      <Text style={[styles.headText, style]}>{children}</Text>
    </View>
  );
}

// --- Table Cell (Cell ใน Body) ---
function TableCell({ children, style, width = 100 }: { children: React.ReactNode; style?: TextStyle; width?: number }) {
  return (
    <View style={[styles.cell, { width }]}>
      <Text style={[styles.cellText, style]}>{children}</Text>
    </View>
  );
}

// --- Table Caption ---
function TableCaption({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[styles.caption, style]}>{children}</Text>;
}

// --- Stylesheet ---
const styles = StyleSheet.create({
  table: {
    width: "100%",
    backgroundColor: "#ffffff",
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#e4e4e7", // border
  },
  footer: {
    backgroundColor: "#f4f4f5", // bg-muted/50
    borderTopWidth: 1,
    borderTopColor: "#e4e4e7",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: "#f4f4f5", // muted
  },
  cell: {
    padding: 12,
    justifyContent: "center",
  },
  headText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#71717a", // muted-foreground
    textAlign: "left",
  },
  cellText: {
    fontSize: 14,
    color: "#18181b", // foreground
    textAlign: "left",
  },
  caption: {
    marginTop: 16,
    fontSize: 14,
    color: "#71717a",
    textAlign: "center",
  },
});

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};