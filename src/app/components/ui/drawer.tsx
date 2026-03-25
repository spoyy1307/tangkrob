import * as React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Dimensions,
  ViewProps,
} from "react-native";

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get("window");

type DrawerDirection = "top" | "bottom" | "left" | "right";

const DrawerContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
  direction: DrawerDirection;
}>({
  open: false,
  setOpen: () => {},
  direction: "bottom",
});

function Drawer({
  children,
  open: openProp,
  onOpenChange,
  direction = "bottom",
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  direction?: DrawerDirection;
}) {
  const [openState, setOpenState] = React.useState(false);
  const isOpen = openProp !== undefined ? openProp : openState;

  const setOpen = (val: boolean) => {
    if (onOpenChange) onOpenChange(val);
    setOpenState(val);
  };

  return (
    <DrawerContext.Provider value={{ open: isOpen, setOpen, direction }}>
      {children}
    </DrawerContext.Provider>
  );
}

function DrawerTrigger({ children, style }: any) {
  const { setOpen } = React.useContext(DrawerContext);
  return (
    <TouchableOpacity onPress={() => setOpen(true)} style={style} activeOpacity={0.7}>
      {children}
    </TouchableOpacity>
  );
}

function DrawerContent({ children, style, ...props }: ViewProps) {
  const { open, setOpen, direction } = React.useContext(DrawerContext);

  return (
    <Modal
      transparent
      visible={open}
      animationType="slide" // Native Slide Animation
      onRequestClose={() => setOpen(false)}
    >
      <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
        <Pressable
          style={[
            styles.content,
            styles[direction], // ปรับสไตล์ตามทิศทาง
            style,
          ]}
          {...props}
        >
          {/* แถบสำหรับลาก (Handle) เฉพาะด้านล่าง */}
          {direction === "bottom" && <View style={styles.handle} />}
          
          <View style={styles.innerContent}>{children}</View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function DrawerHeader({ style, ...props }: ViewProps) {
  return <View style={[styles.header, style]} {...props} />;
}

function DrawerFooter({ style, ...props }: ViewProps) {
  return <View style={[styles.footer, style]} {...props} />;
}

function DrawerTitle({ style, children }: any) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

function DrawerDescription({ style, children }: any) {
  return <Text style={[styles.description, style]}>{children}</Text>;
}

function DrawerClose({ children }: any) {
  const { setOpen } = React.useContext(DrawerContext);
  return (
    <TouchableOpacity onPress={() => setOpen(false)}>
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end", // ค่าเริ่มต้นสำหรับ bottom
  },
  content: {
    backgroundColor: "#ffffff",
    position: "absolute",
  },
  innerContent: {
    padding: 16,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#e4e4e7",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 8,
  },
  // ทิศทางต่างๆ
  bottom: {
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: SCREEN_HEIGHT * 0.8,
  },
  top: {
    top: 0,
    left: 0,
    right: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  left: {
    top: 0,
    bottom: 0,
    left: 0,
    width: SCREEN_WIDTH * 0.75,
  },
  right: {
    top: 0,
    bottom: 0,
    right: 0,
    width: SCREEN_WIDTH * 0.75,
  },
  header: {
    paddingBottom: 8,
  },
  footer: {
    paddingTop: 8,
    marginTop: "auto",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#18181b",
  },
  description: {
    fontSize: 14,
    color: "#71717a",
    marginTop: 4,
  },
});

export {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
};