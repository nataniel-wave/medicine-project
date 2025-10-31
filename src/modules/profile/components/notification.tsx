import { Switch, Text, View } from "react-native";
import { styles } from "../styles";

export default function Notification({ title, label} : {readonly title: string, readonly label: string}) {
  return (
  <View style={styles.notificationContainer}>
    <View>
      <Text style={styles.textH2}>{title}</Text>
      <Text style={styles.label}>
       {label}
      </Text>
    </View>
    <Switch />
  </View>
  )

}
