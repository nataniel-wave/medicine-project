import { StyleSheet } from "react-native";
import { cores, fonts } from "../../theme/theme";

export const styles = StyleSheet.create({
  iconContainer: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: 'white',
    fontFamily: fonts.family.bold,
    fontSize: fonts.size.lg,
    lineHeight: fonts.lineHeight.md,
  },
  headerContainer: {
    width: "100%",
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
});
