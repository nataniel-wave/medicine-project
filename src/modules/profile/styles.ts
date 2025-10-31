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
  notificationContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 20,
  },
  geralContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 15,
  },
});
