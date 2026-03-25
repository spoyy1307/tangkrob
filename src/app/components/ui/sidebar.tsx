"use client";

import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  ScrollView,
  TextInput,
  Platform,
  Pressable,
  Keyboard,
  ViewStyle,
  TextStyle,
} from "react-native";
import { PanelLeft } from "lucide-react-native";

// --- Constants (Matching original shadcn config) ---
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = 256;
const SIDEBAR_WIDTH_MOBILE = 288;
const SIDEBAR_WIDTH_ICON = 48;
const { width: SCREEN_WIDTH } = Dimensions.get("window");

// --- Types ---
type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
  animValue: Animated.Value;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

// --- Hooks ---
export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

// --- Provider ---
export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  children,
  style,
}: {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const isMobile = SCREEN_WIDTH < 768;
  const [openMobile, setOpenMobile] = React.useState(false);
  const [_open, _setOpen] = React.useState(defaultOpen);
  
  const open = openProp ?? _open;
  const animValue = React.useRef(new Animated.Value(open ? 1 : 0)).current;

  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      Animated.timing(animValue, {
        toValue: openState ? 1 : 0,
        duration: 200,
        useNativeDriver: false, // width/flex doesn't support native driver
      }).start();
    },
    [setOpenProp, open, animValue]
  );

  const toggleSidebar = React.useCallback(() => {
    return isMobile 
      ? setOpenMobile((prev) => !prev) 
      : setOpen((prev) => !prev);
  }, [isMobile, setOpen, setOpenMobile]);

  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      animValue,
    }),
    [state, open, isMobile, openMobile, toggleSidebar, animValue]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <View style={[styles.providerWrapper, style]}>
        {children}
      </View>
    </SidebarContext.Provider>
  );
}

// --- Main Sidebar Component ---
export function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  children,
  style,
}: {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  children?: React.ReactNode;
  style?: ViewStyle;
}) {
  const { isMobile, state, openMobile, setOpenMobile, animValue, toggleSidebar } = useSidebar();

  // Mobile Render
  if (isMobile) {
    const translateX = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [side === "left" ? -SIDEBAR_WIDTH_MOBILE : SIDEBAR_WIDTH_MOBILE, 0],
    });

    if (!openMobile) return null;

    return (
      <View style={StyleSheet.absoluteFill}>
        <Pressable 
          style={[styles.mobileOverlay]} 
          onPress={() => setOpenMobile(false)} 
        />
        <Animated.View 
          style={[
            styles.sidebarMobileContainer, 
            { width: SIDEBAR_WIDTH_MOBILE, transform: [{ translateX }] }
          ]}
        >
          <View style={styles.sidebarInner}>{children}</View>
        </Animated.View>
      </View>
    );
  }

  // Desktop Render
  const desktopWidth = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [collapsible === "icon" ? SIDEBAR_WIDTH_ICON : 0, SIDEBAR_WIDTH],
  });

  return (
    <Animated.View 
      style={[
        styles.sidebarDesktopContainer,
        { width: desktopWidth },
        variant === "floating" && styles.variantFloating,
        variant === "inset" && styles.variantInset,
        style
      ]}
    >
      <View style={[styles.sidebarInner, { width: SIDEBAR_WIDTH }]}>
        {children}
      </View>
    </Animated.View>
  );
}

// --- Sub-Components ---

export function SidebarHeader({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarHeader, style]}>{children}</View>;
}

export function SidebarContent({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <ScrollView style={[styles.sidebarContent, style]} contentContainerStyle={{ flexGrow: 1 }}>
      {children}
    </ScrollView>
  );
}

export function SidebarFooter({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarFooter, style]}>{children}</View>;
}

export function SidebarSeparator({ style }: { style?: ViewStyle }) {
  return <View style={[styles.sidebarSeparator, style]} />;
}

export function SidebarInset({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarInset, style]}>{children}</View>;
}

// --- Grouping ---

export function SidebarGroup({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarGroup, style]}>{children}</View>;
}

export function SidebarGroupLabel({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const { state } = useSidebar();
  if (state === "collapsed") return null;
  return <Text style={[styles.sidebarGroupLabel, style]}>{children}</Text>;
}

export function SidebarGroupAction({ children, onPress, style }: { children: React.ReactNode; onPress?: () => void; style?: ViewStyle }) {
  return (
    <TouchableOpacity style={[styles.sidebarGroupAction, style]} onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
}

export function SidebarGroupContent({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarGroupContent, style]}>{children}</View>;
}

// --- Menu Elements ---

export function SidebarMenu({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarMenu, style]}>{children}</View>;
}

export function SidebarMenuItem({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.sidebarMenuItem, style]}>{children}</View>;
}

export function SidebarMenuButton({
  isActive,
  children,
  onPress,
  style,
  tooltip, // Included for API compatibility
}: {
  isActive?: boolean;
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  tooltip?: string;
}) {
  const { state } = useSidebar();
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.sidebarMenuButton,
        isActive && styles.sidebarMenuButtonActive,
        state === "collapsed" && { paddingHorizontal: 12, justifyContent: 'center' },
        style
      ]}
    >
      <View style={styles.menuButtonContent}>
        {children}
      </View>
    </TouchableOpacity>
  );
}

export function SidebarMenuAction({ children, onPress, style }: { children: React.ReactNode; onPress?: () => void; style?: ViewStyle }) {
  return (
    <TouchableOpacity style={[styles.sidebarMenuAction, style]} onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
}

export function SidebarMenuBadge({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { state } = useSidebar();
  if (state === "collapsed") return null;
  return (
    <View style={[styles.sidebarMenuBadge, style]}>
      <Text style={styles.sidebarMenuBadgeText}>{children}</Text>
    </View>
  );
}

// --- Sub-Menus ---

export function SidebarMenuSub({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { state } = useSidebar();
  if (state === "collapsed") return null;
  return <View style={[styles.sidebarMenuSub, style]}>{children}</View>;
}

export function SidebarMenuSubItem({ children }: { children: React.ReactNode }) {
  return <View>{children}</View>;
}

export function SidebarMenuSubButton({ children, isActive, onPress, style }: { children: React.ReactNode; isActive?: boolean; onPress?: () => void; style?: ViewStyle }) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      style={[styles.sidebarMenuSubButton, isActive && styles.sidebarMenuSubButtonActive, style]}
    >
      <Text style={[styles.sidebarMenuSubButtonText, isActive && { fontWeight: "600", color: "#18181b" }]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

// --- Tools & UI ---

export function SidebarInput({ ...props }: any) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.sidebarInput}
        placeholderTextColor="#a1a1aa"
        {...props}
      />
    </View>
  );
}

export function SidebarTrigger({ style, onPress }: { style?: ViewStyle; onPress?: (e: any) => void }) {
  const { toggleSidebar } = useSidebar();
  return (
    <TouchableOpacity 
      onPress={(e) => {
        onPress?.(e);
        toggleSidebar();
      }}
      style={[styles.sidebarTrigger, style]}
    >
      <PanelLeft size={20} color="#18181b" />
    </TouchableOpacity>
  );
}

export function SidebarRail() {
  const { toggleSidebar } = useSidebar();
  return (
    <TouchableOpacity 
      activeOpacity={1}
      onPress={toggleSidebar} 
      style={styles.sidebarRail}
    />
  );
}

export function SidebarMenuSkeleton({ showIcon = false }: { showIcon?: boolean }) {
  const width = React.useMemo(() => `${Math.floor(Math.random() * 40) + 50}%`, []);
  return (
    <View style={styles.skeletonContainer}>
      {showIcon && <View style={styles.skeletonIcon} />}
      <View style={[styles.skeletonText, { width: width as any }]} />
    </View>
  );
}

// --- Detailed Stylesheet ---

const styles = StyleSheet.create({
  providerWrapper: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#ffffff",
  },
  sidebarDesktopContainer: {
    height: "100%",
    backgroundColor: "#ffffff",
    borderRightWidth: 1,
    borderRightColor: "#e4e4e7",
    overflow: "hidden",
  },
  sidebarMobileContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#ffffff",
    zIndex: 50,
    elevation: 16,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  mobileOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 49,
  },
  sidebarInner: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 44 : 10,
  },
  sidebarHeader: {
    padding: 16,
    gap: 8,
  },
  sidebarContent: {
    flex: 1,
  },
  sidebarFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#f4f4f5",
  },
  sidebarSeparator: {
    height: 1,
    backgroundColor: "#f4f4f5",
    marginHorizontal: 12,
    marginVertical: 8,
  },
  sidebarInset: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  variantFloating: {
    margin: 8,
    borderRadius: 12,
    borderRightWidth: 0,
    borderWidth: 1,
    borderColor: "#e4e4e7",
  },
  variantInset: {
    backgroundColor: "#f4f4f5",
  },
  sidebarGroup: {
    paddingVertical: 8,
    width: '100%',
  },
  sidebarGroupLabel: {
    paddingHorizontal: 16,
    fontSize: 12,
    fontWeight: "500",
    color: "#71717a",
    marginBottom: 8,
    marginTop: 8,
  },
  sidebarGroupAction: {
    position: "absolute",
    right: 12,
    top: 10,
  },
  sidebarGroupContent: {
    width: "100%",
  },
  sidebarMenu: {
    paddingHorizontal: 8,
    width: '100%',
  },
  sidebarMenuItem: {
    marginBottom: 2,
  },
  sidebarMenuButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  menuButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  sidebarMenuButtonActive: {
    backgroundColor: "#f4f4f5",
  },
  sidebarMenuAction: {
    position: "absolute",
    right: 8,
    top: 8,
  },
  sidebarMenuBadge: {
    backgroundColor: "#f4f4f5",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  sidebarMenuBadgeText: {
    fontSize: 10,
    color: "#18181b",
    fontWeight: "600",
  },
  sidebarMenuSub: {
    marginLeft: 24,
    marginTop: 4,
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderLeftColor: "#e4e4e7",
    gap: 4,
  },
  sidebarMenuSubButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  sidebarMenuSubButtonActive: {
    backgroundColor: "#f4f4f5",
  },
  sidebarMenuSubButtonText: {
    fontSize: 14,
    color: "#71717a",
  },
  inputContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sidebarInput: {
    height: 36,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#18181b",
  },
  sidebarTrigger: {
    padding: 8,
    borderRadius: 6,
  },
  sidebarRail: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  skeletonContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  skeletonIcon: {
    width: 18,
    height: 18,
    backgroundColor: "#f4f4f5",
    borderRadius: 4,
  },
  skeletonText: {
    height: 10,
    backgroundColor: "#f4f4f5",
    borderRadius: 4,
  },
});