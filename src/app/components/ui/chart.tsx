import * as React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";

// เนื่องจาก Recharts ใช้ไม่ได้บน Native เราจะจำลอง Props ให้ใกล้เคียงที่สุด
// เพื่อให้ Config เดิมของคุณยังใช้งานได้

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType<any>;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<"light" | "dark", string> }
  );
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

// 1. ChartContainer - เปลี่ยนจาก div เป็น View และตัดระบบฉีด CSS ออก
function ChartContainer({
  id,
  style,
  children,
  config,
  ...props
}: {
  id?: string;
  style?: any;
  config: ChartConfig;
  children: React.ReactNode;
}) {
  return (
    <ChartContext.Provider value={{ config }}>
      <View
        style={[styles.container, style]}
        {...props}
      >
        {/* ใน Native เราจะส่งผ่านสีทาง Props แทนการใช้ CSS Variables */}
        {children}
      </View>
    </ChartContext.Provider>
  );
}

// 2. ChartStyle - ใน Native ไม่ต้องมีแท็ก <style> แต่เราเก็บฟังก์ชันไว้เพื่อไม่ให้โค้ดพัง
const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  return null; // ไม่ต้อง Render อะไรบนมือถือ
};

// 3. ChartTooltipContent - จำลอง Tooltip ที่ลอยบนกราฟ
function ChartTooltipContent({
  active,
  payload,
  style,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  formatter,
  color,
  nameKey,
  labelKey,
}: any) {
  const { config } = useChart();

  if (!active || !payload?.length) {
    return null;
  }

  return (
    <View style={[styles.tooltipContainer, style]}>
      {payload.map((item: any, index: number) => {
        const key = `${nameKey || item.name || item.dataKey || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        const indicatorColor = color || item.payload?.fill || item.color;

        return (
          <View key={index} style={styles.tooltipItem}>
            {!hideIndicator && (
              <View 
                style={[
                  styles.indicator, 
                  { backgroundColor: indicatorColor },
                  indicator === "line" && { width: 4, height: 12 },
                  indicator === "dashed" && { borderStyle: "dashed", borderWidth: 1 }
                ]} 
              />
            )}
            <View style={styles.tooltipTextWrapper}>
              <Text style={styles.tooltipLabel}>
                {itemConfig?.label || item.name}
              </Text>
              <Text style={styles.tooltipValue}>
                {item.value?.toLocaleString()}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

// 4. ChartLegendContent - ส่วนอธิบายสัญลักษณ์กราฟ
function ChartLegendContent({
  payload,
  verticalAlign = "bottom",
  nameKey,
  style,
}: any) {
  const { config } = useChart();

  if (!payload?.length) return null;

  return (
    <View style={[
      styles.legendContainer, 
      verticalAlign === "top" ? { marginBottom: 12 } : { marginTop: 12 },
      style
    ]}>
      {payload.map((item: any, index: number) => {
        const key = `${nameKey || item.dataKey || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);

        return (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>{itemConfig?.label || item.value}</Text>
          </View>
        );
      })}
    </View>
  );
}

// Helper เดิมที่รักษาไว้เพื่อให้ดึง Config ได้เหมือนเดิมเป๊ะ
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string,
) {
  if (typeof payload !== "object" || payload === null) return undefined;
  const payloadPayload = (payload as any).payload;
  let configLabelKey: string = key;

  if (key in payload && typeof (payload as any)[key] === "string") {
    configLabelKey = (payload as any)[key];
  } else if (payloadPayload && key in payloadPayload && typeof payloadPayload[key] === "string") {
    configLabelKey = payloadPayload[key];
  }

  return configLabelKey in config ? config[configLabelKey] : (config as any)[key];
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    aspectRatio: 1.5, // แทน aspect-video
    justifyContent: "center",
    alignItems: "center",
  },
  tooltipContainer: {
    backgroundColor: "white",
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 120,
  },
  tooltipItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 2,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 2,
  },
  tooltipTextWrapper: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tooltipLabel: {
    fontSize: 12,
    color: "#71717a",
  },
  tooltipValue: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#18181b",
    marginLeft: 8,
  },
  legendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 2,
  },
  legendText: {
    fontSize: 12,
    color: "#18181b",
  },
});

export {
  ChartContainer,
  ChartTooltipContent,
  ChartLegendContent,
  ChartStyle,
};