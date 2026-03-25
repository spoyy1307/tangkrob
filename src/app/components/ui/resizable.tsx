import * as React from "react";
import {
  View,
  StyleSheet,
  PanResponder,
  Animated,
  Dimensions,
} from "react-native";
import { GripVertical } from "lucide-react-native";

// 1. Context สำหรับจัดการทิศทางและสัดส่วน
const ResizableContext = React.createContext<{
  direction: "horizontal" | "vertical";
}>({ direction: "horizontal" });

function ResizablePanelGroup({
  direction = "horizontal",
  children,
  style,
}: any) {
  return (
    <ResizableContext.Provider value={{ direction }}>
      <View
        style={[
          styles.group,
          direction === "vertical" ? { flexDirection: "column" } : { flexDirection: "row" },
          style,
        ]}
      >
        {children}
      </View>
    </ResizableContext.Provider>
  );
}

// 2. ResizablePanel - ส่วนที่ขยาย/หดได้
function ResizablePanel({ children, style }: any) {
  // ในเวอร์ชันพื้นฐานนี้ เราใช้ flex: 1 เพื่อให้แบ่งพื้นที่กันเอง
  return <View style={[styles.panel, style]}>{children}</View>;
}

// 3. ResizableHandle - ตัวด้ามจับที่ลากได้ (หัวใจสำคัญ)
function ResizableHandle({ withHandle, onResize, style }: any) {
  const { direction } = React.useContext(ResizableContext);
  
  // PanResponder สำหรับจัดการการลากนิ้ว
  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        // ส่งค่าการเปลี่ยนแปลง (Delta) กลับไปให้ Parent จัดการขนาด
        const delta = direction === "horizontal" ? gestureState.dx : gestureState.dy;
        onResize?.(delta);
      },
    })
  ).current;

  return (
    <View
      {...panResponder.panHandlers}
      style={[
        direction === "horizontal" ? styles.handleHorizontal : styles.handleVertical,
        style,
      ]}
    >
      {withHandle && (
        <View style={styles.handleIconContainer}>
          <GripVertical 
            size={12} 
            color="#e4e4e7" 
            style={direction === "vertical" ? { transform: [{ rotate: "90deg" }] } : {}}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  panel: {
    flex: 1,
    overflow: "hidden",
  },
  handleHorizontal: {
    width: 4,
    backgroundColor: "#e4e4e7", // bg-border
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  handleVertical: {
    height: 4,
    width: "100%",
    backgroundColor: "#e4e4e7",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  handleIconContainer: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 2,
    padding: 2,
    position: "absolute",
  },
});

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };