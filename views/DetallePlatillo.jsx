import React, { useContext } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

import PedidoContext from '../context/pedidos/pedidosContext';
import globalStyles from '../styles/global';

const DetallePlatillo = () => {
  
  
 
  //Pedido context

  const { platillo } = useContext(PedidoContext);
  const { nombre, imagen, descripcion, precio } = platillo;

   const navigation = useNavigation();

  return (
    <>
      <View style={[globalStyles.contenedor, { padding: 16 }]}>
        <Text variant="headlineMedium" style={styles.titulo}>
          {nombre}
        </Text>

        <Card style={styles.card}>
          <Card.Content>
            <Image source={{ uri: imagen }} style={styles.imagen} />

            <Text variant="bodyMedium" style={styles.descripcion}>
              {descripcion}
            </Text>

            <Text variant="titleMedium" style={styles.precio}>
              Precio: ${precio}
            </Text>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          style={styles.boton}
          onPress={() => navigation.navigate('FormularioPlatillo')}
        >
          Ordenar Platillo
        </Button>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  titulo: {
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    marginBottom: 25,
  },
  imagen: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  descripcion: {
    marginTop: 20,
  },
  precio: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  boton: {
    paddingVertical: 5,
  },
});

export default DetallePlatillo;
