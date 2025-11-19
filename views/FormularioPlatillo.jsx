import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  Alert
} from 'react-native';
import { Text, Button, TextInput, Card, IconButton } from 'react-native-paper';

import PedidoContext from '../context/pedidos/pedidosContext';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';

const FormularioPlatillo = () => {
  //state para cantidades

  const [cantidad, setCantidad] = useState(1);
  const [total, setTotal] = useState(0);

  //redireccionar
  const navigation = useNavigation();

  //En cuanto el componente carga, calcular la cantidad a pagar
  useEffect(() => {
    calcularTotal();
  }, [cantidad]);

  //Context
  const { platillo, guardarPedido } = useContext(PedidoContext);
  const { precio } = platillo;

  //Calcular el total del platillo por su cantidad

  const calcularTotal = () => {
    const totalPagar = precio * cantidad;

    setTotal(totalPagar);
  };

  const decrementarUno = () => {
    if (cantidad > 1) {
      const nuevaCantidad = parseInt(cantidad) - 1;

      setCantidad(nuevaCantidad);
    }
  };

  const incrementarUno = () => {
    const nuevaCantidad = parseInt(cantidad) + 1;

    setCantidad(nuevaCantidad);
  };

  const confirmarOrden = () => {
    Alert.alert(
      '¿Deseas confirmar tu pedido?',
      'Un pedido confirmado ya no se podrá modificar',
      [{
        text: 'Confirmar',
        onPress: () => {
          //Almacenar al pedido principal

          const pedido = {...platillo, cantidad, total}

          guardarPedido(pedido)
          

          //Navegar hacia el resumen
          navigation.navigate("ResumenPedido")
        },
      },
      {
        text: 'Cancelar',
        style: 'cancel'
      }
    ]
    )
  };

  return (
    <>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={[globalStyles.contenedor, { padding: 16 }]}>
          <Text variant="headlineSmall" style={styles.titulo}>
            Cantidad
          </Text>

          <Card style={styles.card}>
            <Card.Content>
              {/* Contenedor de botones y input */}
              <View style={styles.row}>
                {/* Botón - */}
                <Button
                  mode="contained"
                  style={styles.btnCantidad}
                  labelStyle={styles.btnLabel}
                  onPress={() => decrementarUno()}
                >
                  −
                </Button>

                {/* Input de cantidad */}
                <TextInput
                  mode="flat"
                  underlineColor="transparent"
                  keyboardType="numeric"
                  style={styles.input}
                  value={cantidad.toString()}
                  onChangeText={cantidad => setCantidad(cantidad)}
                />

                {/* Botón + */}
                <Button
                  mode="contained"
                  style={styles.btnCantidad}
                  labelStyle={styles.btnLabel}
                  onPress={() => incrementarUno()}
                >
                  +
                </Button>
              </View>

              <Text variant="titleMedium" style={styles.subtotal}>
                Subtotal: ${total}
              </Text>
            </Card.Content>
          </Card>

          <Button
            onPress={() => confirmarOrden()}
            textColor="black"
            mode="contained"
            style={globalStyles.boton}
          >
            Agregar al Pedido
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </>
  );
};

const styles = StyleSheet.create({
  titulo: {
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  btnCantidad: {
    height: 80,
    width: 80,
    justifyContent: 'center',
    fontSize: 40,
  },

  btnLabel: {
    fontSize: 40,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    textAlign: 'center',
    backgroundColor: '#f5f5f5',
    fontSize: 20,
  },
  subtotal: {
    marginTop: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default FormularioPlatillo;
