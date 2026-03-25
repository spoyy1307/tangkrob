import * as React from "react";
import { 
  View, 
  Text, 
  Pressable, 
  Modal, 
  StyleSheet, 
  Dimensions, 
  ViewStyle, 
  LayoutRectangle 
} from "react-native";

interface TooltipProps {
  children: React.ReactElement;
  content: string | React.ReactNode;
  delayDuration?: number;
}

export function Tooltip({ children, content }: TooltipProps) {
  const [visible, setVisible] = React.useState(false);
  const [coords, setCoords] = React.useState({ x: 0, y: 0, width: 0 });
  const triggerRef = React.useRef<View>(null);

  const handleLongPress = () => {
    // วัดตำแหน่งของปุ่มที่กด เพื่อให้ Tooltip ลอยอยู่ตรงนั้นพอดี
    triggerRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setCoords({ x: pageX, y: pageY, width });
      setVisible(true);
    });
  };

  return (
    <View ref={triggerRef} collapsable={false}>
      <Pressable onLongPress={handleLongPress} delayLongPress={300}>
        {children}
      </Pressable>

      <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable 
          style={styles.overlay} 
          onPress={() => setVisible(false)}
        >
          <View style={[
            styles.content, 
            { 
              top: coords.y - 40, // แสดงเหนือปุ่มที่กด
              left: Math.max(10, coords.x + (coords.width / 2) - 50) 
            }
          ]}>
            <Text style={styles.text}>{content}</Text>
            {/* Arrow */}
            <View style={styles.arrow} />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  content: {
    position: "absolute",
    backgroundColor: "#18181b", // bg-primary
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    minWidth: 100,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  text: {
    color: "#ffffff", // text-primary-foreground
    fontSize: 12,
    fontWeight: "500",
  },
  arrow: {
    position: "absolute",
    bottom: -4,
    width: 8,
    height: 8,
    backgroundColor: "#18181b",
    transform: [{ rotate: "45deg" }],
  }
});