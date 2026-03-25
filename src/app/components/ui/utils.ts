import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from "react-native";

export function cn(...styles: (ViewStyle | TextStyle | ImageStyle | undefined | null | false)[]) {

  return styles.filter(Boolean); 
}