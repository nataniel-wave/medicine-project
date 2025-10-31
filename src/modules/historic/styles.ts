import { StyleSheet } from "react-native";
import { cores } from "../../theme/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.background,
    paddingHorizontal: 16,
  },
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 16,
  },
  filterButton: {
    marginHorizontal: 10,
    backgroundColor: cores.menuBar,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  filterText: {
    color: "white",
    fontWeight: "500",
    fontSize: 14,
  },
  monthTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  medicineItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconBox: {
    backgroundColor: cores.menuBar,
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  medicineName: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  medicineTime: {
    color: cores.gray,
    fontSize: 13,
  },
});
