import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SobreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sobre o Aplicativo</Text>

      <Text style={styles.texto}>
        Criador: Felipe Souza Silva Blanco
      </Text>

      <Text style={styles.texto}>
        Aplicativo desenvolvido para auxiliar na organização de tarefas diárias.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    padding:20
  },

  titulo:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:20
  },

  texto:{
    fontSize:18,
    marginBottom:10
  }
});