import React, { useState } from "react";
import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    StyleSheet, 
    Image 
} from "react-native";

  export default function Acesso({ navigation }) {
    const [email, setEmail] = useState("");
    const [emailRep, setEmailRep] = useState("");
    const [senha, setSenha] = useState("");
    const [senhaRep, setSenhaRep] = useState("");
   

  return (
    <View style={styles.container}>
      <TouchableOpacity 
          style={styles.button}
          title="Go to Acesso"
          onPress={() => navigation.navigate('Acesso')}>
          <Text style={styles.voltar}>←</Text>
      </TouchableOpacity>
                     
      <Text style={styles.title}>Cadastre-se</Text>
      <Text style={styles.subtitle}>Infoeme seu e-mail e crie uma senha</Text>
      <Text style={styles.label}>E-mail</Text>
       <TextInput
          style={styles.textLabel}
          placeholder="Digite seu e-mail"
         value={email}
         onChangeText={setEmail}
       />
       <Text style={styles.label}>Repita o e-mail</Text>
       <TextInput
         style={styles.textLabel}
         placeholder="Repite seu e-mail"
          value={emailRep}
          onChangeText={setEmailRep}
        />
      <Text style={styles.label}>Crie uma Senha</Text>
      <TextInput
        style={styles.textLabel}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}/>

      <Text style={styles.label}>Repita sua Senha</Text>
      <TextInput
        style={styles.textLabel}
        placeholder="Repita sua senha"
        secureTextEntry
        value={senhaRep}
        onChangeText={setSenhaRep}/>

      <View style={styles.button}>
        <TouchableOpacity style={styles.buttonA}>
          <Text style={styles.buttonAText}>Acessar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonB}>
          <Text style={styles.buttonBText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>

  
      <View style={styles.lineContainer}>
        <View style={styles.line} />
        <Text style={styles.lineText}>ou continue com</Text>
        <View style={styles.line} />
      </View>

 
      <View style={styles.iconeContainer}>
        <TouchableOpacity style={styles.iconeButton}>
          <Image
            source={require('./Img/Google.png')}
            style={styles.icone}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconeButton}>
          <Image
            source={require('./Img/Facebook.png')}
            style={styles.icone}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 10,
  },
  voltar: {
    fontSize: 40,
    marginBottom: 10,
    color: '#00C853'
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },
  textLabel: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  opcao: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  box: {
    flexDirection: "row",
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 6
    },
  checkbox: {
    flexDirection: "row",
    marginLeft: 5,
  },
  checkboxtext: {
    marginLeft: 5,
  },
  novaSenha: {
    color: "#555",
    fontSize: 13,
  },
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  buttonA: {
    flex: 1,
    backgroundColor: "#00C853",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginRight: 10,
  },
  buttonAText: {
    color: "#fff",
    fontWeight: "bold",
  },
  buttonB: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonBText: {
    fontWeight: "bold",
    color: "#333",
  },
  lineContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  lineText: {
    marginHorizontal: 10,
    color: "#777",
  },
  iconeContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  iconeButton: {
    marginHorizontal: 10,
    padding: 10,
    backgroundColor: "#e0dbdbfb",
    borderRadius: 6,
  },
  icone: {
    width: 45,
    height: 45,
  },
});