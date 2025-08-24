import React from 'react';
import { 
    View,
    Text,
    Button,
    StyleSheet,
    Dimensions,
    Image,
    TouchableOpacity
} from 'react-native';

const windowWidht = Dimensions.get('window').width;

export default function Login({ navigation }) {
  return (    
    <View style={styles.container}>
      <View style={styles.container2}>
        <Image 
          source={require('./Img/casual_dog.png')}
          style={styles.image}
        />
          <Text style={styles.title}>Ótimo dia!</Text>
          <Text style={styles.h1}>Como deseja acessar?</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
              style={styles.button}
              title="Go to Cadastro"
              onPress={() => navigation.navigate('Cadastro')}>
                 <Image 
          source={require('./Img/Google.png')}
          style={styles.iconeG}
        />
            <Text style={styles.buttonText}>Entrar com o Google</Text>
        </TouchableOpacity>
            </View>
            <View style={styles.buttonContainer}>
        <TouchableOpacity 
            style={styles.button2}
            title="Go to Acesso"
            onPress={() => navigation.navigate('Acesso')}>
            <Text style={styles.buttonText2}>Outras Opções</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
    backGroundColor: '#f0f0f0', //cor de fundo com a tela
  },
  title: {
    fontSize: 28,
    mrginButton: 20,
    fontWeight: "bold",
  },
  container2: {
     justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
  },
  iconeG: {
    marginLeft: 10,
    backgroundColor: "#e0dbdbfb",
     width: 35,
    height: 35,
    borderRadius: 8,
  },
  buttonContainer: {
    margin: 5,
    borderRadius: 5,
    padding: 1,
  },
  h1: {
    fontSize: 16,
    marginButton: 20,
    padding: 10,
  },
  button: { 
   
    flexDirection: "row",
    backgroundColor: '#4CAF50',
    color: '#fff',
    alignItems: 'center',
    borderRadius: 5,
     alignItems: 'center',
    justifyContent: 'center',
  },
  button2: {
    backgroundColor: '#fff',
    borderWidth: 1,      
    borderColor: '#000',
    alignItems: 'center',
    borderRadius: 5,
  },
  buttonText: {
    margin: 10,
    borderRadius: 5,
    padding: 5,
    color: '#fff',
  },
  buttonText2: {
    margin: 10,
    fontWeight: "bold",
    borderRadius: 5,
    padding: 5,
    color: '#000',
  },
});