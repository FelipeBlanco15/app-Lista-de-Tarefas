import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function entrar() {

    if (
      email === "felipe@blanco.com" &&
      senha === "123"
    ) {
      navigation.navigate("Sucesso");
    } else {
      setErro("Email ou senha incorretos!");
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Text style={styles.erro}>{erro}</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={entrar}
      >
        <Text style={styles.textoBotao}>Entrar</Text>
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
    textAlign:"center",
    marginBottom:20
  },

  input:{
    borderWidth:1,
    padding:10,
    borderRadius:8,
    marginBottom:10
  },

  erro:{
    color:"red",
    marginBottom:10
  },

  botao:{
    backgroundColor:"blue",
    padding:15,
    borderRadius:8
  },

  textoBotao:{
    color:"#fff",
    textAlign:"center"
  }
});