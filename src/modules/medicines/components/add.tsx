import React from "react";
import { Modal, Text, TextInput, View } from "react-native";
import { cores, fonts } from "../../../theme/theme";
import { Header } from "../../../components/header/header";
import { Ionicons } from "@expo/vector-icons";

export function AddOrEdit({
  isVisible,
  closeModal,
}: {
  readonly isVisible: boolean;
  readonly closeModal: () => void;
}) {
  return (
    <Modal visible={isVisible} transparent={true} animationType="slide">
      <View
        style={{
          flex: 1,
          backgroundColor: cores.background,
        }}
      >
        <Header
          title="Adicionar Medicamento"
          leftIcon={<Ionicons name="close" size={30} color="white" />}
          onLeftPress={closeModal}
        />
        <View style={{ padding: 15, width: "100%" }}>
          <View
            style={{
              backgroundColor: cores.menuBar,
              width: "100%",
              height: 60,
              borderRadius: 10,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: cores.white, fontSize: fonts.size.md }}>
              Nome do Medicamento:
            </Text>
            <TextInput
              style={{ color: cores.white, fontSize: fonts.size.md }}
            />
          </View>
        </View>
        <View style={{ padding: 15, width: "100%" }}>
          <View
            style={{
              backgroundColor: cores.menuBar,
              width: "100%",
              height: 60,
              borderRadius: 10,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: cores.white, fontSize: fonts.size.md }}>
              Dosagem:
            </Text>
            <TextInput
              style={{ color: cores.white, fontSize: fonts.size.md }}
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
