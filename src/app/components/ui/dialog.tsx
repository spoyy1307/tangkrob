import * as React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  ViewProps,
  TextStyle,
} from "react-native";
import { X } from "lucide-react-native";

// Context เพื่อแชร์สถานะเปิด/ปิด
const DialogContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

// 1. Dialog (Root)
function Dialog({
  children,
  open: openProp,
  onOpenChange,
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [openState, setOpenState] = React.useState(false);
  const isOpen = openProp !== undefined ? openProp : openState;

  const setOpen = React.useCallback(
    (val: boolean) => {
      if (onOpenChange) onOpenChange(val);
      setOpenState(val);
    },
    [onOpenChange]
  );

  return (
    <DialogContext.Provider value={{ open: isOpen, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

// 2. DialogTrigger - ปุ่มกดเปิด
function DialogTrigger({ children, asChild, ...props }: any) {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <TouchableOpacity onPress={() => setOpen(true)} activeOpacity={0.7} {...props}>
      {children}
    </TouchableOpacity>
  );
}

// 3. DialogPortal & Content - ใช้ Modal ของ Native
function DialogContent({ children, style, ...props }: ViewProps) {
  const { open, setOpen } = React.useContext(DialogContext);

  return (
    <Modal
      transparent
      visible={open}
      animationType="fade"
      onRequestClose={() => setOpen(false)}
    >
      <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
        {/* คลุมกันไม่ให้กดในเนื้อหาแล้ว Modal ปิด */}
        <Pressable style={[styles.content, style]} {...props}>
          {children}
          <TouchableOpacity
            onPress={() => setOpen(false)}
            style={styles.closeButton}
          >
            <X size={20} color="#71717a" />
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// 4. Header & Footer
function DialogHeader({ style, ...props }: ViewProps) {
  return <View style={[styles.header, style]} {...props} />;
}

function DialogFooter({ style, ...props }: ViewProps) {
  return <View style={[styles.footer, style]} {...props} />;
}

// 5. Title & Description
function DialogTitle({ style, ...props }: { style?: TextStyle; children: React.ReactNode }) {
  return <Text style={[styles.title, style]} {...props} />;
}

function DialogDescription({ style, ...props }: { style?: TextStyle; children: React.ReactNode }) {
  return <Text style={[styles.description, style]} {...props} />;
}

// 6. DialogClose - ปุ่มปิดแบบกำหนดเองภายใน Content
function DialogClose({ children, ...props }: any) {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <TouchableOpacity onPress={() => setOpen(false)} {...props}>
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // bg-black/50
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  content: {
    width: "100%",
    backgroundColor: "#ffffff", // bg-background
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    padding: 24,
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    opacity: 0.7,
  },
  header: {
    flexDirection: "column",
    gap: 4,
  },
  footer: {
    flexDirection: "column-reverse", // sm:flex-row
    gap: 8,
    marginTop: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#18181b",
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    color: "#71717a",
  },
});

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
};