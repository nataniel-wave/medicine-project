import React from "react";
import { View, Text, FlatList } from "react-native";
import { styles } from "./styles";
import { Header } from "../../components/header/header";
import { Ionicons } from "@expo/vector-icons";
import { VictoryBar, VictoryChart, VictoryAxis, VictoryTheme } from "victory";


export function medicine() {
  const schedule = [
    { id: "1", time: "08:00", dose: "1 tablet" },
    { id: "2", time: "12:00", dose: "1 tablet" },
    { id: "3", time: "18:00", dose: "1 tablet" },
  ];

  const history = [
    { id: "1", date: "Today, 08:00", status: "Taken" },
    { id: "2", date: "Yesterday, 08:00", status: "Taken" },
    { id: "3", date: "July 12, 08:00", status: "Taken" },
  ];

  const adherenceData = [
    { month: "Jan", value: 80 },
    { month: "Feb", value: 78 },
    { month: "Mar", value: 75 },
    { month: "Apr", value: 20 },
    { month: "May", value: 82 },
    { month: "Jun", value: 77 },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Medication"
        leftIcon={<Ionicons name="arrow-back" size={22} color="white" />}
      />

      <View style={styles.content}>
        <Text style={styles.medicineName}>Aspirin</Text>
        <Text style={styles.medicineDose}>100mg</Text>

        <Text style={styles.sectionTitle}>Schedule</Text>
        {schedule.map((item) => (
          <View key={item.id} style={styles.scheduleItem}>
            <View style={styles.iconBox}>
              <Ionicons name="time-outline" size={20} color="white" />
            </View>
            <View>
              <Text style={styles.scheduleTime}>{item.time}</Text>
              <Text style={styles.scheduleDose}>{item.dose}</Text>
            </View>
          </View>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 25 }]}>
          Adherence History
        </Text>

        {/* Card de Adesão */}
        <View style={styles.adherenceCard}>
          <Text style={styles.adherenceTitle}>Medication Adherence</Text>
          <Text style={styles.adherencePercent}>85%</Text>
          <Text style={styles.adherenceSub}>
            Last 30 Days <Text style={{ color: "#00C853" }}>+5%</Text>
          </Text>

          <VictoryChart
            theme={VictoryTheme.material}
            height={180}
            domainPadding={{ x: 30, y: 20 }}
          >
            <VictoryAxis
              tickValues={adherenceData.map((d) => d.month)}
              style={{
                tickLabels: { fill: "#B0B0B0", fontSize: 12 },
                axis: { stroke: "transparent" },
              }}
            />
            <VictoryAxis
              dependentAxis
              tickFormat={() => ""}
              style={{
                grid: { stroke: "rgba(255,255,255,0.1)" },
                axis: { stroke: "transparent" },
              }}
            />
            <VictoryBar
              data={adherenceData}
              x="month"
              y="value"
              style={{ data: { fill: "#2E343C", borderRadius: 6 } }}
              barWidth={24}
            />
          </VictoryChart>
        </View>

        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <View style={styles.iconBox}>
                <Ionicons name="checkmark-done-outline" size={20} color="white" />
              </View>
              <View>
                <Text style={styles.historyDate}>{item.date}</Text>
                <Text style={styles.historyStatus}>{item.status}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
}
