import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Lista de Tarefas
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.texto}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Lista")}
      >
        <Text style={styles.texto}>Lista de Tarefas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("Sobre")}
      >
        <Text style={styles.texto}>Sobre</Text>
      </TouchableOpacity>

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
    fontSize:30,
    fontWeight:"bold",
    textAlign:"center",
    marginBottom:30
  },

  botao:{
    backgroundColor:"blue",
    padding:15,
    borderRadius:10,
    marginBottom:10
  },

  texto:{
    color:"#fff",
    textAlign:"center"
  }
});