import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createStackNavigator} from '@react-navigation/stack';
import Login from './src/screens/Login';
import Cadastro from './src/screens/Cadastro';
import Acesso from './src/screens/Acesso';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator intialRouteName = "Login">
                <Stack.Screen name="Login" component ={Login} />
                <Stack.Screen name="Cadastro" component ={Cadastro} />
                 <Stack.Screen name="Acesso" component ={Acesso} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}