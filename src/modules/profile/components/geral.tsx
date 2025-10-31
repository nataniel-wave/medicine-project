import { Text, View } from "react-native";
import { styles } from "../styles";

export default function Geral({
  title,
  label,
}: {
  readonly title: string;
  readonly label: string;
}) {
  return (
    <View style={styles.geralContainer}>
      <Text style={styles.textH2}>{title}</Text>
      <Text style={styles.textH2}>{label}</Text>
    </View>
  );
}
