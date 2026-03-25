import * as React from "react";
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle } from "react-native";

// --- Context สำหรับแชร์สถานะระหว่าง Tabs ---
const TabsContext = React.createContext<{
  value: string;
  onValueChange: (val: string) => void;
} | null>(null);

// --- Tabs Root ---
function Tabs({
  value: valueProp,
  defaultValue,
  onValueChange,
  children,
  style,
}: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (val: string) => void;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const [internalValue, setInternalValue] = React.useState(defaultValue || "");
  const value = valueProp !== undefined ? valueProp : internalValue;

  const handleValueChange = React.useCallback(
    (val: string) => {
      if (onValueChange) onValueChange(val);
      else setInternalValue(val);
    },
    [onValueChange]
  );

  return (
    <TabsContext.Provider value={{ value, onValueChange: handleValueChange }}>
      <View style={[styles.tabs, style]}>{children}</View>
    </TabsContext.Provider>
  );
}

// --- Tabs List (แถบเมนู) ---
function TabsList({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.tabsList, style]}>{children}</View>;
}

// --- Tabs Trigger (ปุ่มกด) ---
function TabsTrigger({
  value,
  children,
  style,
}: {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const context = React.useContext(TabsContext);
  if (!context) return null;

  const isActive = context.value === value;

  return (
    <Pressable
      onPress={() => context.onValueChange(value)}
      style={[
        styles.tabsTrigger,
        isActive && styles.tabsTriggerActive,
        style,
      ]}
    >
      <Text style={[styles.triggerText, isActive && styles.triggerTextActive]}>
        {children}
      </Text>
    </Pressable>
  );
}

// --- Tabs Content (เนื้อหา) ---
function TabsContent({
  value,
  children,
  style,
}: {
  value: string;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const context = React.useContext(TabsContext);
  if (!context || context.value !== value) return null;

  return <View style={[styles.tabsContent, style]}>{children}</View>;
}

// --- Stylesheet (อิงตาม Shadcn UI Colors) ---
const styles = StyleSheet.create({
  tabs: {
    flexDirection: "column",
    gap: 8,
  },
  tabsList: {
    flexDirection: "row",
    backgroundColor: "#f4f4f5", // bg-muted
    padding: 4,
    borderRadius: 12, // rounded-xl
    alignSelf: "flex-start", // w-fit
  },
  tabsTrigger: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  tabsTriggerActive: {
    backgroundColor: "#ffffff", // bg-card
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  triggerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#71717a", // text-muted-foreground
  },
  triggerTextActive: {
    color: "#18181b", // text-foreground
  },
  tabsContent: {
    paddingTop: 8,
  },
});

export { Tabs, TabsList, TabsTrigger, TabsContent };