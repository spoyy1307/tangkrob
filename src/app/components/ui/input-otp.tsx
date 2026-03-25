import * as React from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ViewProps,
} from "react-native";
import { Minus } from "lucide-react-native";

// 1. InputOTP Context เพื่อส่งต่อค่าไปยัง Slots
const OTPContext = React.createContext<{
  value: string;
  focusedIndex: number;
  maxLength: number;
}>({ value: "", focusedIndex: -1, maxLength: 6 });

function InputOTP({
  value = "",
  onChangeText,
  maxLength = 6,
  children,
  style,
  ...props
}: any) {
  const inputRef = React.useRef<TextInput>(null);
  const [isFocused, setIsFocused] = React.useState(false);

  const handlePress = () => {
    inputRef.current?.focus();
  };

  return (
    <OTPContext.Provider 
      value={{ value, focusedIndex: isFocused ? value.length : -1, maxLength }}
    >
      <Pressable onPress={handlePress} style={[styles.container, style]}>
        {/* Hidden TextInput สำหรับรับค่าจาก Keyboard */}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={(text) => {
            if (text.length <= maxLength) onChangeText?.(text);
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode" // รองรับ Auto-fill OTP จาก SMS
          style={styles.hiddenInput}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        {children}
      </Pressable>
    </OTPContext.Provider>
  );
}

// 2. InputOTPGroup - ตัวจัดกลุ่มช่อง
function InputOTPGroup({ children, style }: ViewProps) {
  return <View style={[styles.group, style]}>{children}</View>;
}

// 3. InputOTPSlot - ช่องกรอกแต่ละช่อง
function InputOTPSlot({ index, style }: { index: number; style?: any }) {
  const { value, focusedIndex } = React.useContext(OTPContext);
  const char = value[index];
  const isActive = focusedIndex === index;

  return (
    <View
      style={[
        styles.slot,
        isActive && styles.slotActive,
        index === 0 && styles.firstSlot,
        style,
      ]}
    >
      <Text style={styles.slotText}>{char}</Text>
      
      {/* Fake Caret (เส้นกะพริบ) */}
      {isActive && <View style={styles.caret} />}
    </View>
  );
}

// 4. InputOTPSeparator - เส้นคั่นระหว่างกลุ่ม
function InputOTPSeparator() {
  return (
    <View style={styles.separator}>
      <Minus size={16} color="#71717a" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
  },
  group: {
    flexDirection: "row",
    alignItems: "center",
    gap: 0, // Shadcn มักจะเอาช่องติดกันแล้วใช้ border คั่น
  },
  slot: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 0, // เพื่อไม่ให้เส้นซ้อนกัน
  },
  firstSlot: {
    borderLeftWidth: 1,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  slotActive: {
    borderColor: "#18181b", // ring color
    zIndex: 1,
    // ใน Native ทำ Ring ล้อมรอบยาก มักจะเปลี่ยนสีขอบให้เข้มขึ้นแทน
  },
  slotText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#18181b",
  },
  caret: {
    position: "absolute",
    width: 1,
    height: 16,
    backgroundColor: "#18181b",
  },
  separator: {
    paddingHorizontal: 8,
  },
});

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };