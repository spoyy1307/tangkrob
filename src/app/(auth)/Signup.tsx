import React, { useState } from "react";
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, SafeAreaView, Image, ActivityIndicator, Alert, KeyboardAvoidingView, Platform
} from "react-native";
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export const Signup = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = () => {
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("ข้อผิดพลาด", "รหัสผ่านไม่ตรงกัน");
      return;
    }

    setIsLoading(true);
    // จำลองการสมัครสมาชิก
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert("สำเร็จ", "สมัครสมาชิกเรียบร้อยแล้ว", [
        { text: "ตกลง", onPress: () => router.replace("/(tabs)") }
      ]);
    }, 1500);
  };

  return (
    <LinearGradient colors={["#059669", "#047857"]} style={styles.background}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            
            {/* Back Button */}
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <ArrowLeft size={24} color="white" />
              <Text style={styles.backBtnText}>กลับไปหน้าเข้าสู่ระบบ</Text>
            </TouchableOpacity>

            {/* Logo & Header */}
            <View style={styles.headerContainer}>
              <View style={styles.logoBox}>
                <Image 
                  source={require("../assets/logo.png")} 
                  style={styles.logoImage} 
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.title}>สมัครสมาชิก</Text>
              <Text style={styles.subtitle}>สร้างบัญชีใหม่เพื่อเริ่มใช้งาน</Text>
            </View>

            {/* Signup Form Card */}
            <View style={styles.formCard}>
              {/* Username Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>ชื่อเล่น (Username)</Text>
                <View style={styles.inputWrapper}>
                  <User size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="ชื่อเล่นของคุณ"
                    value={username}
                    onChangeText={setUsername}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>อีเมล</Text>
                <View style={styles.inputWrapper}>
                  <Mail size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="your@email.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>รหัสผ่าน</Text>
                <View style={styles.inputWrapper}>
                  <Lock size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={20} color="#94a3b8" /> : <Eye size={20} color="#94a3b8" />}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>ยืนยันรหัสผ่าน</Text>
                <View style={styles.inputWrapper}>
                  <Lock size={20} color="#94a3b8" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    secureTextEntry={!showConfirmPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                  <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff size={20} color="#94a3b8" /> : <Eye size={20} color="#94a3b8" />}
                  </TouchableOpacity>
                </View>
              </View>

              {/* Submit Button */}
              <TouchableOpacity 
                style={[styles.submitBtn, isLoading && styles.disabledBtn]} 
                onPress={handleSignup}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.submitBtnText}>สมัครสมาชิก</Text>
                )}
              </TouchableOpacity>

              {/* Login Redirect */}
              <View style={styles.footerRow}>
                <Text style={styles.footerText}>มีบัญชีอยู่แล้ว? </Text>
                <TouchableOpacity onPress={() => router.push("/login")}>
                  <Text style={styles.loginLink}>เข้าสู่ระบบ</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.copyrightText}>© 2026 ตังค์ครบ. All rights reserved.</Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { padding: 24, paddingBottom: 40 },
  
  backBtn: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, gap: 8 },
  backBtnText: { color: 'white', fontSize: 14, fontWeight: '500' },

  headerContainer: { alignItems: 'center', marginBottom: 32 },
  logoBox: {
    width: 80, height: 80, backgroundColor: 'white', borderRadius: 24,
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
    elevation: 10, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10
  },
  logoImage: { width: '100%', height: '100%', borderRadius: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 4 },
  subtitle: { fontSize: 15, color: '#d1fae5' },

  formCard: {
    backgroundColor: 'white', borderRadius: 32, padding: 24,
    elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20
  },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc',
    borderRadius: 16, borderWidth: 1, borderColor: '#e2e8f0', paddingHorizontal: 12
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#1e293b' },

  submitBtn: {
    backgroundColor: '#059669', paddingVertical: 16, borderRadius: 16,
    alignItems: 'center', marginTop: 10, elevation: 4, shadowColor: '#059669', shadowOpacity: 0.3, shadowRadius: 8
  },
  disabledBtn: { backgroundColor: '#94a3b8' },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 },

  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  footerText: { color: '#64748b', fontSize: 14 },
  loginLink: { color: '#059669', fontWeight: 'bold', fontSize: 14 },

  copyrightText: { textAlign: 'center', color: '#d1fae5', fontSize: 12, marginTop: 30 }
});