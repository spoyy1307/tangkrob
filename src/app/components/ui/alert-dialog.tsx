import * as React from "react";
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Pressable, 
  Dimensions 
} from "react-native";

// สร้าง Context เพื่อจัดการสถานะ เปิด/ปิด ของ Modal
const AlertDialogContext = createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

function createContext(arg0: { open: boolean; setOpen: (open: boolean) => void; }) {
  return React.createContext(arg0);
}

function AlertDialog({
  children,
  open: openProp,
  onOpenChange,
  ...props
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [openState, setOpenState] = React.useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : openState;

  const setOpen = (value: boolean) => {
    if (!isControlled) setOpenState(value);
    onOpenChange?.(value);
  };

  return (
    <AlertDialogContext.Provider value={{ open, setOpen }}>
      {children}
    </AlertDialogContext.Provider>
  );
}

function AlertDialogTrigger({
  children,
  asChild,
  ...props
}: {
  children: React.ReactElement;
  asChild?: boolean;
}) {
  const { setOpen } = React.useContext(AlertDialogContext);

  // ใน Native เราต้องหุ้มด้วย Pressable เพื่อให้กดได้
  return (
    <TouchableOpacity onPress={() => setOpen(true)} activeOpacity={0.7}>
      {children}
    </TouchableOpacity>
  );
}

function AlertDialogPortal({ children }: { children: React.ReactNode }) {
  // ใน React Native เราไม่ต้องใช้ Portal แยก แต่จะใช้ Modal ใน Content แทน
  return <>{children}</>;
}

function AlertDialogOverlay({ style }: { style?: any }) {
  const { setOpen } = React.useContext(AlertDialogContext);
  return (
    <Pressable 
      style={[styles.overlay, style]} 
      onPress={() => setOpen(false)} 
    />
  );
}

function AlertDialogContent({
  children,
  style,
  ...props
}: {
  children: React.ReactNode;
  style?: any;
}) {
  const { open, setOpen } = React.useContext(AlertDialogContext);

  return (
    <Modal
      transparent
      visible={open}
      animationType="fade"
      onRequestClose={() => setOpen(false)}
    >
      <View style={styles.centeredView}>
        <AlertDialogOverlay />
        <View style={[styles.content, style]} {...props}>
          {children}
        </View>
      </View>
    </Modal>
  );
}

function AlertDialogHeader({
  style,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
}) {
  return <View style={[styles.header, style]} {...props} />;
}

function AlertDialogFooter({
  style,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
}) {
  return <View style={[styles.footer, style]} {...props} />;
}

function AlertDialogTitle({
  style,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
}) {
  return <Text style={[styles.title, style]} {...props} />;
}

function AlertDialogDescription({
  style,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
}) {
  return <Text style={[styles.description, style]} {...props} />;
}

function AlertDialogAction({
  style,
  children,
  onPress,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
  onPress?: () => void;
}) {
  const { setOpen } = React.useContext(AlertDialogContext);
  return (
    <TouchableOpacity
      style={[styles.actionButton, style]}
      onPress={() => {
        onPress?.();
        setOpen(false);
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.actionText}>{children}</Text>
    </TouchableOpacity>
  );
}

function AlertDialogCancel({
  style,
  children,
  onPress,
  ...props
}: {
  style?: any;
  children?: React.ReactNode;
  onPress?: () => void;
}) {
  const { setOpen } = React.useContext(AlertDialogContext);
  return (
    <TouchableOpacity
      style={[styles.cancelButton, style]}
      onPress={() => {
        onPress?.();
        setOpen(false);
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.cancelText}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  content: {
    width: Dimensions.get("window").width - 32,
    backgroundColor: "white",
    borderRadius: 8,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row-reverse",
    justifyContent: "flex-start",
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: "#111827",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: "center",
  },
  actionText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  cancelButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: "center",
  },
  cancelText: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "500",
  },
});

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};