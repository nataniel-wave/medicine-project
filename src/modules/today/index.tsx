import { Text, View } from "react-native";
import { styles } from "./styles";
import { Header } from "../../components/header/header";
import { Ionicons } from "@expo/vector-icons";
import PillContainer from "./components/container";
import { AddOrEdit } from "./components/add";
import { useState } from "react";

export function today() {
  const [isActive, setIsActive] = useState(false)
  return (
    <View style={styles.container}>
      <Header
        title="Medicamentos"
        rigthIcon={<Ionicons name="add-sharp" size={28} color="white" />}
        onRigthPress={() => setIsActive(!isActive)}
      />

      <AddOrEdit isVisible={isActive} closeModal={() => setIsActive(!isActive)}/>
      <View style={{ padding: 25 }}>
        <Text style={[styles.textH1, { paddingBottom: 20 }]}>Hoje</Text>
        <PillContainer
          title="Paracetamol"
          label="Próxima dose em 6 horas"
          time="12:00 PM"
        />
        <PillContainer
          title="Paracetamol"
          label="Próxima dose em 6 horas"
          time="12:00 PM"
        />
        <PillContainer
          title="Paracetamol"
          label="Próxima dose em 6 horas"
          time="12:00 PM"
        />
        <PillContainer
          title="Paracetamol"
          label="Próxima dose em 6 horas"
          time="12:00 PM"
        />
      </View>
    </View>
  );
}
