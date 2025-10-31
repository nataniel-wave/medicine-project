import { StyleSheet } from "react-native";
import { cores, fonts } from "../../theme/theme";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.background },
  textH1: {
    color: cores.white,
    fontFamily: fonts.family.bold,
    fontSize: fonts.size.lg,
    lineHeight: fonts.lineHeight.md,
  },
  textH2: {
    color: cores.white,
    fontFamily: fonts.family.medium,
    fontSize: fonts.size.md,
    lineHeight: fonts.lineHeight.md,
  },
  label: {
    color: cores.gray,
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.sm,
    lineHeight: fonts.lineHeight.sm,
  },
  labelMedium: {
    color: cores.gray,
    fontFamily: fonts.family.regular,
    fontSize: fonts.size.md,
    lineHeight: fonts.lineHeight.lg,
  },
  iconContainer: {
    backgroundColor: cores.menuBar,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    marginRight: 10,
  },
  pillContainer: {
    width: "80%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
