import * as React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  Pressable,
} from "react-native";
import { X } from "lucide-react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const SheetContext = React.createContext<{
  open: boolean;
  setOpen: (v: boolean) => void;
}>({ open: false, setOpen: () => {} });

function Sheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <SheetContext.Provider value={{ open, setOpen }}>
      {children}
    </SheetContext.Provider>
  );
}

function SheetTrigger({ children }: { children: React.ReactNode }) {
  const { setOpen } = React.useContext(SheetContext);
  return (
    <TouchableOpacity onPress={() => setOpen(true)} activeOpacity={0.7}>
      {children}
    </TouchableOpacity>
  );
}

function SheetClose({ children }: { children: React.ReactNode }) {
  const { setOpen } = React.useContext(SheetContext);
  return (
    <TouchableOpacity onPress={() => setOpen(false)}>
      {children}
    </TouchableOpacity>
  );
}

function SheetContent({
  children,
  side = "right",
  style,
}: {
  children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  style?: any;
}) {
  const { open, setOpen } = React.useContext(SheetContext);
  const animValue = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (open) {
      Animated.timing(animValue, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      animValue.setValue(0);
    }
  }, [open]);

  // คำนวณตำแหน่งการสไลด์
  const getTranslateStyle = () => {
    const translate = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [side === "right" || side === "bottom" ? 400 : -400, 0],
    });

    if (side === "left" || side === "right") return { transform: [{ translateX: translate }] };
    return { transform: [{ translateY: translate }] };
  };

  return (
    <Modal
      transparent
      visible={open}
      onRequestClose={() => setOpen(false)}
      animationType="none"
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
        <Animated.View
          style={[
            styles.content,
            styles[side],
            getTranslateStyle(),
            style,
          ]}
        >
          {children}
          <TouchableOpacity
            onPress={() => setOpen(false)}
            style={styles.closeButton}
          >
            <X size={20} color="#71717a" />
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

function SheetHeader({ children, style }: any) {
  return <View style={[styles.header, style]}>{children}</View>;
}

function SheetTitle({ children, style }: any) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

function SheetDescription({ children, style }: any) {
  return <Text style={[styles.description, style]}>{children}</Text>;
}

function SheetFooter({ children, style }: any) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
  },
  content: {
    backgroundColor: "#ffffff",
    position: "absolute",
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  right: {
    right: 0,
    top: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.75,
  },
  left: {
    left: 0,
    top: 0,
    bottom: 0,
    width: SCREEN_WIDTH * 0.75,
  },
  top: {
    top: 0,
    left: 0,
    right: 0,
    height: "auto",
  },
  bottom: {
    bottom: 0,
    left: 0,
    right: 0,
    height: "auto",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
  },
  header: {
    marginBottom: 16,
    gap: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#18181b",
  },
  description: {
    fontSize: 14,
    color: "#71717a",
  },
  footer: {
    marginTop: "auto",
    paddingTop: 16,
    gap: 8,
  },
});

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};