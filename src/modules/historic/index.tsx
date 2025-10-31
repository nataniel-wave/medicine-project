import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { styles } from "./styles";
import { Header } from "../../components/header/header";
import { Ionicons } from "@expo/vector-icons";
import { Calendar } from "react-native-calendars";
import { cores } from "../../theme/theme";

export function historic() {
  const [selectedDate, setSelectedDate] = useState("2024-10-30");

  const data = [
    { id: "1", name: "Paracetamol", time: "10:00 AM" },
    { id: "2", name: "Ibuprofeno", time: "10:00 AM" },
    { id: "3", name: "Vitamina D", time: "10:00 AM" },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Histórico"
        leftIcon={<Ionicons name="arrow-back" size={20} color="white" />}
      />

      {/* Botões de filtro */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Última Semana</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Último Mês</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterButton, { width: "60%" }]}>
          <Text style={styles.filterText}>Período Personalizado</Text>
        </TouchableOpacity>
      </View>

      {/* Calendário */}
      <Calendar
        theme={{
          calendarBackground: cores.background,
          textSectionTitleColor: "white",
          dayTextColor: "white",
          monthTextColor: "white",
          selectedDayBackgroundColor: "#0084ff",
          selectedDayTextColor: "white",
          todayTextColor: "#0084ff",
          arrowColor: "white",
        }}
        current={"2024-10-30"}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: "#0084ff" },
          "2024-10-05": { selected: true, selectedColor: "#0084ff" },
        }}
        onDayPress={(day) => setSelectedDate(day.dateString)}
      />

      {/* Lista de medicamentos */}
      <Text style={styles.monthTitle}>Outubro 2024</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.medicineItem}>
            <View style={styles.iconBox}>
              <Ionicons name="medkit-outline" size={20} color="white" />
            </View>
            <View>
              <Text style={styles.medicineName}>{item.name}</Text>
              <Text style={styles.medicineTime}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
