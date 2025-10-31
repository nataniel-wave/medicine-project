import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View } from "react-native";
import Pill from "./pill";
import { styles } from "../styles";

export default function PillContainer({
  title,
  label,
  time,
}: {
  readonly title: string;
  readonly label: string;
  readonly time: string;
}) {
  return (
    <View style={{ flexDirection: "row", width: "100%", marginBottom: 20 }}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name="pill" size={30} color="white" />
      </View>
      <Pill title={title} label={label} time={time} />
    </View>
  );
}
