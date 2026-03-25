import React, { useState, createContext, useContext } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  LayoutAnimation, 
  Platform, 
  UIManager 
} from "react-native";
import { ChevronDown } from "lucide-react-native";

// เปิดใช้งาน Animation สำหรับ Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// สร้าง Context เพื่อจัดการการเปิด-ปิด ภายในคอมโพเนนต์
const AccordionContext = createContext<{
  openValue?: string;
  setOpenValue: (value: string) => void;
}>({
  setOpenValue: () => {},
});

function Accordion({
  children,
  type = "single",
  defaultValue,
  ...props
}: {
  children: React.ReactNode;
  type?: "single";
  defaultValue?: string;
}) {
  const [openValue, setOpenValue] = useState<string | undefined>(defaultValue);

  const handleToggle = (value: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenValue(openValue === value ? undefined : value);
  };

  return (
    <AccordionContext.Provider value={{ openValue, setOpenValue: handleToggle }}>
      <View style={styles.accordion} {...props}>
        {children}
      </View>
    </AccordionContext.Provider>
  );
}

function AccordionItem({
  children,
  value,
  style,
  ...props
}: {
  children: React.ReactNode;
  value: string;
  style?: any;
}) {
  return (
    <View style={[styles.accordionItem, style]} {...props}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, { value });
        }
        return child;
      })}
    </View>
  );
}

function AccordionTrigger({
  children,
  value,
  style,
  ...props
}: {
  children: React.ReactNode;
  value?: string;
  style?: any;
}) {
  const { openValue, setOpenValue } = useContext(AccordionContext);
  const isOpen = openValue === value;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => value && setOpenValue(value)}
      style={[styles.trigger, style]}
      {...props}
    >
      <View style={styles.triggerContent}>
        <Text style={styles.triggerText}>{children}</Text>
        <View style={{ transform: [{ rotate: isOpen ? "180deg" : "0deg" }] }}>
          <ChevronDown size={16} color="#6b7280" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function AccordionContent({
  children,
  value,
  style,
  ...props
}: {
  children: React.ReactNode;
  value?: string;
  style?: any;
}) {
  const { openValue } = useContext(AccordionContext);
  const isOpen = openValue === value;

  if (!isOpen) return null;

  return (
    <View style={[styles.content, style]} {...props}>
      <View style={styles.contentInner}>
        <Text style={styles.contentText}>{children}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  accordion: {
    width: "100%",
  },
  accordionItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  trigger: {
    paddingVertical: 16,
    paddingHorizontal: 4,
  },
  triggerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  triggerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  content: {
    overflow: "hidden",
  },
  contentInner: {
    paddingBottom: 16,
    paddingTop: 0,
    paddingHorizontal: 4,
  },
  contentText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
});

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };