import React, { useState } from "react";
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Image, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator
} from "react-native";
import { Mail, Lock, Eye, EyeOff } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }
    setIsLoading(true);
    
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      router.replace("/(tabs)"); // นำทางไปหน้าหลัก (สมมติว่าเป็นระบบ Tabs)
    }, 1500);
  };

  return (
    <LinearGradient colors={["#059669", "#047857"]} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <View style={styles.logoWrapper}>
              <Image 
                source={require("../assets/logo.png")} // ตรวจสอบ Path ของไฟล์โลโก้คุณอีกครั้ง
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>
            <Text style={styles.brandName}>ตังค์ครบ</Text>
            <Text style={styles.brandTagline}>จัดการค่าใช้จ่ายกลุ่มและหารบิลอย่างง่ายดาย</Text>
          </View>

          {/* Login Form Card */}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>เข้าสู่ระบบ</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>อีเมล</Text>
              <View style={styles.inputWrapper}>
                <Mail size={20} color="#94a3b8" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="your@email.com"
                  placeholderTextColor="#94a3b8"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>รหัสผ่าน</Text>
              <View style={styles.inputWrapper}>
                <Lock size={20} color="#94a3b8" style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { paddingRight: 50 }]}
                  placeholder="••••••••"
                  placeholderTextColor="#94a3b8"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  {showPassword ? <EyeOff size={20} color="#94a3b8" /> : <Eye size={20} color="#94a3b8" />}
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.helperRow}>
              <TouchableOpacity style={styles.checkboxRow}>
                <View style={styles.checkbox} />
                <Text style={styles.helperText}>จดจำฉันไว้</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push("/forgot-password")}>
                <Text style={styles.forgotText}>ลืมรหัสผ่าน?</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={[styles.loginBtn, isLoading && styles.btnDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.loginBtnText}>เข้าสู่ระบบ</Text>
              )}
            </TouchableOpacity>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>ยังไม่มีบัญชี? </Text>
              <TouchableOpacity onPress={() => router.push("/signup")}>
                <Text style={styles.signupText}>สมัครสมาชิก</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.copyright}>© 2026 ตังค์ครบ. All rights reserved.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center", padding: 24 },
  
  logoContainer: { alignItems: "center", marginBottom: 32 },
  logoWrapper: {
    width: 80, height: 80, backgroundColor: "white",
    borderRadius: 24, justifyContent: "center", alignItems: "center",
    marginBottom: 16, elevation: 10, shadowColor: "#000",
    shadowOpacity: 0.2, shadowRadius: 15, overflow: "hidden"
  },
  logoImage: { width: "100%", height: "100%" },
  brandName: { fontSize: 36, fontWeight: "bold", color: "white" },
  brandTagline: { fontSize: 13, color: "#d1fae5", marginTop: 4, textAlign: "center" },

  formCard: {
    backgroundColor: "white", borderRadius: 32, padding: 32,
    elevation: 8, shadowColor: "#064e3b", shadowOpacity: 0.2, shadowRadius: 20
  },
  formTitle: { fontSize: 24, fontWeight: "bold", color: "#1e293b", marginBottom: 24 },
  
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: "600", color: "#475569", marginBottom: 8 },
  inputWrapper: {
    flexDirection: "row", alignItems: "center", backgroundColor: "#f8fafc",
    borderRadius: 16, borderWidth: 1, borderColor: "#e2e8f0"
  },
  inputIcon: { marginLeft: 16 },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 12, fontSize: 16, color: "#1e293b" },
  eyeIcon: { position: "absolute", right: 16 },

  helperRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  checkboxRow: { flexDirection: "row", alignItems: "center" },
  checkbox: { width: 18, height: 18, borderRadius: 4, borderWidth: 1, borderColor: "#cbd5e1", marginRight: 8 },
  helperText: { fontSize: 13, color: "#64748b" },
  forgotText: { fontSize: 13, color: "#059669", fontWeight: "600" },

  loginBtn: {
    backgroundColor: "#059669", height: 56, borderRadius: 16,
    justifyContent: "center", alignItems: "center", elevation: 4,
    shadowColor: "#059669", shadowOpacity: 0.3, shadowRadius: 10
  },
  loginBtnText: { color: "white", fontSize: 16, fontWeight: "bold" },
  btnDisabled: { backgroundColor: "#cbd5e1" },

  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  footerText: { fontSize: 14, color: "#64748b" },
  signupText: { fontSize: 14, color: "#059669", fontWeight: "bold" },
  
  copyright: { textAlign: "center", color: "#d1fae5", fontSize: 11, marginTop: 32 }
});