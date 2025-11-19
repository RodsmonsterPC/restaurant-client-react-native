import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';



import NuevaOrden from './views/NuevaOrden';
import FormularioPlatillo from './views/FormularioPlatillo';
import Menu from './views/Menu';
import ProgresoPedido from './views/ProgresoPedido';
import ResumenPedido from './views/ResumenPedido';
import DetallePlatillo from './views/DetallePlatillo';

//components

import BotonResumen from './components/ui/BotonResumen'

//importar state de context

import FirebaseState from './context/firebase/firebaseState'
import PedidoState from './context/pedidos/pedidosState'

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const Stack = createNativeStackNavigator();

  return (
    <>

    <FirebaseState>
      <View style={styles.container}>
        <PedidoState>
          
        <NavigationContainer initialRouteName="NuevaOrden">
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#FFDA00' },
              headerTitleStyle: { fontWeight: 'bold' },
              headerTintColor: '#000'
            }}
          >
            <Stack.Screen
              name="NuevaOrden"
              component={NuevaOrden}
              options={{ title: 'Nueva Orden' }}
            />
            <Stack.Screen
              name="Menu"
              component={Menu}
              options={{ title: 'Nuestro Menú', headerRight: props => <BotonResumen/> }}
            />
            <Stack.Screen
              name="DetallePlatillo"
              component={DetallePlatillo}
              options={{ title: 'Detalle Platillo' }}
            />
            <Stack.Screen
              name="FormularioPlatillo"
              component={FormularioPlatillo}
              options={{ title: 'Ordenar Platillo' }}
            />
            <Stack.Screen
              name="ResumenPedido"
              component={ResumenPedido}
              options={{ title: 'Resumen Pedido' }}
            />
            <Stack.Screen
              name="ProgresoPedido"
              component={ProgresoPedido}
              options={{ title: 'Progreso de Pedido' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
       
        </PedidoState>
      </View>
      </FirebaseState>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
