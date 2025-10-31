import { Switch, Text, View } from "react-native";
import { styles } from "../styles";
import { Octicons } from "@expo/vector-icons";

export default function Pill({
  title,
  label,
  time
}: {
  readonly title: string;
  readonly label: string;
  readonly time: string;
}) {
  return (
    <View style={styles.pillContainer}>
      <View>
        <Text style={styles.textH2}>{title}</Text>
        <Text style={styles.label}>{label}</Text>
          <Text style={styles.label}>{time}</Text>
      </View>
     <Octicons name="pencil" size={28} color='white'/>
    </View>
  );
}
