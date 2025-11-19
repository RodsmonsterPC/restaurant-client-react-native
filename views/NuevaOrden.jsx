import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';

const NuevaOrden = () => {


  const navigation = useNavigation()
  return (
    <View style={globalStyles.contenedor}>
      <View style={[globalStyles.contenido, styles.contenido]}>
        <Button style={globalStyles.boton} buttonColor="blue" mode="contained" onPress={() => navigation.navigate('Menu')} >
          <Text variant="bodyLarge" style={globalStyles.botonTexto}>
            Nueva Orden
          </Text>
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contenido: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
});

export default NuevaOrden;
