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
    const [senha, setSenha] = useState("");
    const [isChecked, setIsChecked] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity 
          style={styles.button}
          title="Go to Login"
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.voltar}>←</Text>
      </TouchableOpacity>
                     

      <Text style={styles.title}>Acesse</Text>
      <Text style={styles.subtitle}>Com e-mail e senha para entrar</Text>

     
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.textLabel}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
      />

    
      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.textLabel}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}/>

    
      <View style={styles.opcao}>
        <View style={styles.checkbox}>
             <TouchableOpacity
        style={[
          styles.box,
          { backgroundColor: isChecked ? "green" : "white" }
        ]}
        onPress={() => setIsChecked(!isChecked)}
      />
          <Text style={styles.checkboxtext}>Lembrar minha senha</Text>
        </View>
        <Text style={styles.novaSenha}>Esqueci minha senha</Text>
      </View>

     
      <View style={styles.button}>
        <TouchableOpacity style={styles.buttonA}>
          <Text style={styles.buttonAText}>Acessar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonB}
          title="Go to Cadastro"
          onPress={() => navigation.navigate('Cadastro')}>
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
    marginBottom: 50,
  },
  buttonA: {
    flex: 1,
    backgroundColor: "#00C853",
    padding: 15,
    borderRadius: 6,
    alignItems: "center",
    marginRight: 15,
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
    marginLeft: 15,
  },
  buttonBText: {
    fontWeight: "bold",
    color: "#333",
  },
  lineContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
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