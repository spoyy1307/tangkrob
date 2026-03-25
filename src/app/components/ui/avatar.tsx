import * as React from "react";
import { View, Image, Text, StyleSheet, ImageProps, ViewProps } from "react-native";

// สร้าง Context เพื่อให้ Image และ Fallback รู้สถานะการโหลด
const AvatarContext = React.createContext<{
  hasImage: boolean;
  setHasImage: (val: boolean) => void;
  hasError: boolean;
  setHasError: (val: boolean) => void;
}>({
  hasImage: false,
  setHasImage: () => {},
  hasError: false,
  setHasError: () => {},
});

function Avatar({
  style,
  children,
  ...props
}: ViewProps) {
  const [hasImage, setHasImage] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  return (
    <AvatarContext.Provider value={{ hasImage, setHasImage, hasError, setHasError }}>
      <View 
        style={[styles.avatarRoot, style]} 
        {...props}
      >
        {children}
      </View>
    </AvatarContext.Provider>
  );
}

function AvatarImage({
  style,
  source,
  ...props
}: ImageProps) {
  const { setHasImage, setHasError, hasError } = React.useContext(AvatarContext);

  // ถ้าโหลดรูปผิดพลาด จะไม่แสดงตัว Image เพื่อให้ Fallback ทำงาน
  if (hasError) return null;

  return (
    <Image
      source={source}
      style={[styles.avatarImage, style]}
      onLoadStart={() => setHasImage(true)}
      onError={() => {
        setHasError(true);
        setHasImage(false);
      }}
      {...props}
    />
  );
}

function AvatarFallback({
  style,
  children,
  ...props
}: ViewProps) {
  const { hasImage, hasError } = React.useContext(AvatarContext);

  // แสดง Fallback เฉพาะตอนที่ยังไม่มีรูป หรือ โหลดรูปไม่สำเร็จ (Error)
  if (hasImage && !hasError) return null;

  return (
    <View 
      style={[styles.avatarFallback, style]} 
      {...props}
    >
      <Text style={styles.fallbackText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarRoot: {
    position: "relative",
    display: "flex",
    height: 40,        // size-10 (10 * 4 = 40)
    width: 40,
    flexShrink: 0,
    overflow: "hidden",
    borderRadius: 20,  // rounded-full (ครึ่งหนึ่งของ size เพื่อให้กลมเป๊ะ)
    backgroundColor: "#f3f4f6", // สีพื้นหลังเผื่อไว้
  },
  avatarImage: {
    aspectRatio: 1,    // aspect-square
    height: "100%",    // size-full
    width: "100%",
  },
  avatarFallback: {
    display: "flex",
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: "#e5e7eb", // bg-muted
  },
  fallbackText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#4b5563",
  }
});

export { Avatar, AvatarImage, AvatarFallback };