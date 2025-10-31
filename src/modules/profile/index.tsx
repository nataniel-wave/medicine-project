import { Text, TouchableOpacity, View } from "react-native";
import { Header } from "../../components/header/header";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import Notification from "./components/notification";
import Geral from "./components/geral";

export function profile() {
  return (
    <View style={styles.container}>
      <Header
        title="Configurações"
        leftIcon={<Ionicons name="arrow-back" size={18} color="white" />}
      />
      {/* notification */}
      <View style={{ padding: 25 }}>
        <Text style={styles.textH1}>Notificações</Text>
        <Notification
          title="Notificações de medicamentos"
          label="Notificações para lembretes de medicamentos"
        />
        <Notification
          title="Notificações de consultas"
          label="Notificações para lembretes de consultas"
        />
        <Notification
          title="Notificações de exames"
          label="Notificações para lembretes de exames"
        />
      </View>
      <View style={{ padding: 25 }}>
        <Text style={styles.textH1}>Dados</Text>
        <View style={styles.notificationContainer}>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Text style={styles.labelMedium}>Exportar Histórico</Text>
            <Ionicons name="arrow-forward" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ padding: 25 }}>
        <Text style={[styles.textH1, { paddingBottom: 15 }]}>Geral</Text>

        <Geral title="Idioma" label="Portugues" />
        <Geral title="Tema" label="Escuro" />

        <View style={styles.notificationContainer}>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Text style={styles.labelMedium}>Sobre o aplicativo</Text>
            <Ionicons name="arrow-forward" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
