import * as React from "react";
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { ArrowLeft, ArrowRight } from "lucide-react-native";
import { Button } from "./button"; // ใช้ปุ่มที่เราแก้เป็น Native แล้ว

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type CarouselProps = {
  orientation?: "horizontal" | "vertical";
  children?: React.ReactNode;
  style?: any;
};

type CarouselContextProps = {
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  orientation: "horizontal" | "vertical";
  flatListRef: React.RefObject<FlatList>;
};

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

function Carousel({
  orientation = "horizontal",
  style,
  children,
  ...props
}: CarouselProps) {
  const flatListRef = React.useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [totalItems, setTotalItems] = React.useState(0);

  // คำนวณจำนวนลูกทั้งหมดที่ส่งเข้ามา
  React.useEffect(() => {
    setTotalItems(React.Children.count(children));
  }, [children]);

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < totalItems - 1;

  const scrollPrev = React.useCallback(() => {
    flatListRef.current?.scrollToIndex({
      index: currentIndex - 1,
      animated: true,
    });
  }, [currentIndex]);

  const scrollNext = React.useCallback(() => {
    flatListRef.current?.scrollToIndex({
      index: currentIndex + 1,
      animated: true,
    });
  }, [currentIndex]);

  return (
    <CarouselContext.Provider
      value={{
        flatListRef,
        orientation,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <View style={[styles.carouselContainer, style]} {...props}>
        {children}
      </View>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ children, style }: any) {
  const { flatListRef, orientation } = useCarousel();

  // ฟังก์ชันเช็คว่าตอนนี้อยู่ที่หน้าไหน
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / slideSize);
    // ในโปรเจกต์จริงสามารถเชื่อมต่อ setCurrentIndex ผ่าน Context ได้ถ้าต้องการ
  };

  return (
    <View style={[styles.contentWrapper, style]}>
      <FlatList
        ref={flatListRef}
        data={React.Children.toArray(children)}
        horizontal={orientation === "horizontal"}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        renderItem={({ item }: any) => (
          <View style={styles.itemWrapper}>{item}</View>
        )}
        keyExtractor={(_, index) => index.toString()}
      />
    </View>
  );
}

function CarouselItem({ style, ...props }: any) {
  return <View style={[styles.item, style]} {...props} />;
}

function CarouselPrevious({ variant = "outline", size = "icon", style }: any) {
  const { scrollPrev, canScrollPrev, orientation } = useCarousel();

  return (
    <Button
      variant={variant}
      size={size}
      style={[
        styles.navButton,
        orientation === "horizontal" ? styles.prevLeft : styles.prevTop,
        style,
      ]}
      disabled={!canScrollPrev}
      onPress={scrollPrev}
    >
      <ArrowLeft size={16} color={canScrollPrev ? "#000" : "#ccc"} />
    </Button>
  );
}

function CarouselNext({ variant = "outline", size = "icon", style }: any) {
  const { scrollNext, canScrollNext, orientation } = useCarousel();

  return (
    <Button
      variant={variant}
      size={size}
      style={[
        styles.navButton,
        orientation === "horizontal" ? styles.nextRight : styles.nextBottom,
        style,
      ]}
      disabled={!canScrollNext}
      onPress={scrollNext}
    >
      <ArrowRight size={16} color={canScrollNext ? "#000" : "#ccc"} />
    </Button>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    position: "relative",
  },
  contentWrapper: {
    overflow: "hidden",
  },
  itemWrapper: {
    width: SCREEN_WIDTH, // ให้แต่ละแผ่นสไลด์กว้างเท่าจอ (หรือปรับตามต้องการ)
  },
  item: {
    width: "100%",
    padding: 16,
  },
  navButton: {
    position: "absolute",
    zIndex: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  prevLeft: { left: 10, top: "50%", transform: [{ translateY: -16 }] },
  nextRight: { right: 10, top: "50%", transform: [{ translateY: -16 }] },
  prevTop: { top: 10, left: "50%", transform: [{ translateX: -16 }, { rotate: "90deg" }] },
  nextBottom: { bottom: 10, left: "50%", transform: [{ translateX: -16 }, { rotate: "90deg" }] },
});

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};