import * as React from "react";
import { 
  View, 
  TouchableOpacity, 
  LayoutAnimation, 
  Platform, 
  UIManager,
  ViewProps,
  TouchableOpacityProps
} from "react-native";

// เปิดใช้งาน LayoutAnimation สำหรับ Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// สร้าง Context เพื่อส่งสถานะเปิด/ปิดไปยังลูกๆ
const CollapsibleContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

function Collapsible({
  open: openProp,
  onOpenChange,
  children,
  style,
  ...props
}: ViewProps & { open?: boolean; onOpenChange?: (open: boolean) => void }) {
  const [openState, setOpenState] = React.useState(false);
  
  // ใช้ค่าจาก Props ถ้ามี หรือใช้ State ภายใน
  const isOpen = openProp !== undefined ? openProp : openState;
  const setOpen = (val: boolean) => {
    // เพิ่ม Animation เวลาขยับ
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (onOpenChange) onOpenChange(val);
    setOpenState(val);
  };

  return (
    <CollapsibleContext.Provider value={{ open: isOpen, setOpen }}>
      <View style={style} {...props}>
        {children}
      </View>
    </CollapsibleContext.Provider>
  );
}

function CollapsibleTrigger({ 
  style, 
  children, 
  ...props 
}: TouchableOpacityProps) {
  const { open, setOpen } = React.useContext(CollapsibleContext);

  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={() => setOpen(!open)} 
      style={style} 
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
}

function CollapsibleContent({ style, children, ...props }: ViewProps) {
  const { open } = React.useContext(CollapsibleContext);

  // ถ้าไม่ได้เปิด ไม่ต้อง Render อะไรเลย
  if (!open) return null;

  return (
    <View style={style} {...props}>
      {children}
    </View>
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };