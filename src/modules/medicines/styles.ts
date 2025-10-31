import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f1113",
  },
  content: {
    padding: 20,
  },
  medicineName: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
  },
  medicineDose: {
    color: "#b0b0b0",
    fontSize: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  scheduleItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  iconBox: {
    backgroundColor: "#1e2329",
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  scheduleTime: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  scheduleDose: {
    color: "#8a8f98",
    fontSize: 13,
  },
  adherenceCard: {
    backgroundColor: "#121417",
    borderRadius: 12,
    padding: 16,
    marginTop: 10,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#1e2329",
  },
  adherenceTitle: {
    color: "#b0b0b0",
    fontSize: 14,
  },
  adherencePercent: {
    color: "white",
    fontSize: 32,
    fontWeight: "700",
    marginVertical: 4,
  },
  adherenceSub: {
    color: "#b0b0b0",
    fontSize: 14,
    marginBottom: 10,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  historyDate: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  historyStatus: {
    color: "#8a8f98",
    fontSize: 13,
  },
});
