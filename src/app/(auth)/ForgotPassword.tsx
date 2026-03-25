import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, SafeAreaView, KeyboardAvoidingView, Platform, Alert, ActivityIndicator
} from "react-native";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";

export const ForgotPassword = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = () => {
    if (!email || !email.includes('@')) {
      Alert.alert("ผิดพลาด", "กรุณากรอกอีเมลที่ถูกต้อง");
      return;
    }

    setIsLoading(true);
    // จำลองการส่ง API
    setTimeout(() => {
      setIsSent(true);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <LinearGradient colors={['#059669', '#047857']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.innerContainer}
        >
          {/* Back Button */}
          <TouchableOpacity 
            onPress={() => router.back()} 
            style={styles.backButton}
          >
            <ArrowLeft size={20} color="white" />
            <Text style={styles.backButtonText}>กลับไปหน้าเข้าสู่ระบบ</Text>
          </TouchableOpacity>

          <View style={styles.content}>
            {/* Logo & Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Image 
                  source={require('../assets/logo.png')} // ตรวจสอบ Path ของไฟล์โลโก้ในเครื่องคุณ
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.titleText}>ลืมรหัสผ่าน</Text>
              <Text style={styles.subTitleText}>กรอกอีเมลเพื่อรีเซ็ตรหัสผ่าน</Text>
            </View>

            {/* Form Card */}
            <View style={styles.card}>
              {!isSent ? (
                <View style={styles.form}>
                  <Text style={styles.label}>อีเมล</Text>
                  <View style={styles.inputWrapper}>
                    <Mail size={20} color="#94a3b8" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="your@email.com"
                      placeholderTextColor="#94a3b8"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={email}
                      onChangeText={setEmail}
                    />
                  </View>

                  <TouchableOpacity
                    style={[styles.submitButton, isLoading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="white" />
                    ) : (
                      <Text style={styles.submitButtonText}>ส่งลิงก์รีเซ็ตรหัสผ่าน</Text>
                    )}
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.successContainer}>
                  <View style={styles.successIconWrapper}>
                    <CheckCircle2 size={48} color="#059669" />
                  </View>
                  <Text style={styles.successTitle}>ส่งลิงก์สำเร็จ!</Text>
                  <Text style={styles.successDescription}>
                    เราได้ส่งลิงก์รีเซ็ตรหัสผ่านไปที่{"\n"}
                    <Text style={styles.emailHighlight}>{email}</Text>
                  </Text>
                  
                  <TouchableOpacity
                    style={styles.submitButton}
                    onPress={() => router.push('/login')}
                  >
                    <Text style={styles.submitButtonText}>กลับไปหน้าเข้าสู่ระบบ</Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.footerLinkContainer}>
                <Text style={styles.footerText}>นึกรหัสผ่านได้แล้ว? </Text>
                <TouchableOpacity onPress={() => router.push('/login')}>
                  <Text style={styles.loginLink}>เข้าสู่ระบบ</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.copyrightText}>© 2026 ตังค์ครบ. All rights reserved.</Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  innerContainer: { flex: 1 },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 8
  },
  backButtonText: { color: 'white', fontSize: 14, fontWeight: '500' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 32 },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: 'white',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  logo: { width: 60, height: 60 },
  titleText: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 8 },
  subTitleText: { fontSize: 16, color: '#d1fae5', textAlign: 'center' },
  card: {
    backgroundColor: 'white',
    borderRadius: 32,
    padding: 24,
    elevation: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  form: { gap: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: -8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, height: 52, color: '#1e293b', fontSize: 16 },
  submitButton: {
    backgroundColor: '#059669',
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
    shadowColor: '#059669',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: { backgroundColor: '#94a3b8' },
  submitButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  successContainer: { alignItems: 'center', py: 10 },
  successIconWrapper: {
    width: 64, height: 64,
    backgroundColor: '#dcfce7',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b', marginBottom: 8 },
  successDescription: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  emailHighlight: { color: '#059669', fontWeight: 'bold' },
  footerLinkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: { color: '#64748b', fontSize: 14 },
  loginLink: { color: '#059669', fontWeight: 'bold', fontSize: 14 },
  copyrightText: {
    textAlign: 'center',
    color: '#a7f3d0',
    fontSize: 12,
    marginTop: 32,
  }
});