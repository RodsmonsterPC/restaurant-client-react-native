import React, { useContext, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Text, Card, Button, Avatar, Divider } from 'react-native-paper';

import globalStyles from '../styles/global';
import PedidoContext from '../context/pedidos/pedidosContext';
import { useNavigation } from '@react-navigation/native';
import { collection, addDoc } from 'firebase/firestore';
import firebase from '../firebase';

const ResumenPedido = () => {
  const navigation = useNavigation();

  const { pedido, total, mostrarResumen, eliminarProducto, pedidoRealizado } =
    useContext(PedidoContext);

  useEffect(() => {
    calcularTotal();
  }, [pedido]);

  const calcularTotal = () => {
    let nuevoTotal = 0;

    nuevoTotal = pedido.reduce(
      (nuevoTotal, articulo) => nuevoTotal + articulo.total,
      0,
    );

    mostrarResumen(nuevoTotal);
  };

  //Redirecciona a progreso de pedido

  const progresoPedido = () => {
    Alert.alert(
      'Revisa tu pedido',
      'Una vez que realices tu pedidio, no podrás cambiarlo',
      [
        {
          text: 'Confirmar',
          onPress: async () => {
            //crear un objeto

            const pedidoObj = {
              tiempoEntrega: 0,
              completado: false,
              total: Number(total),
              orden: pedido,
              creado: Date.now(),
            };

            //escribir firebase
            try {
              // referencia a la colección
              const ref = collection(firebase.db, 'ordenes');

              // agregar documento
              const pedidoDoc = await addDoc(ref, pedidoObj);

              // guardar id del pedido en tu contexto
              pedidoRealizado(pedidoDoc.id);

              // navegar al progreso
              navigation.navigate('ProgresoPedido');


            } catch (error) {
              console.log('Error creando pedido:', error);
            }

          },
        },
        {
          text: 'Revisar',
          style: 'cancel',
        },
      ],
    );
  };

  //Elimina un producto del arreglo del pedido

  const confirmarEliminacion = id => {
    Alert.alert(
      '¿Deseas eliminar este artiuclo?',
      'Una vez eliminado no se puede recuperar',
      [
        {
          text: 'Confirmar',
          onPress: () => {
            //Eliminar del state
            eliminarProducto(id);
            //calcular
          },
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ],
    );
  };

  return (
    <View style={[globalStyles.contenedor, styles.container]}>
      {/* Header (si ya tienes AppBar en la pantalla, puedes quitar este Text) */}
      <Text variant="titleLarge" style={[globalStyles.titulo, styles.header]}>
        Resumen Pedido
      </Text>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {pedido.length === 0 ? (
          <Text style={styles.empty}>No hay productos en el pedido.</Text>
        ) : (
          pedido.map((platillo, i) => {
            const { id, nombre, imagen, cantidad, precio } = platillo;

            return (
              <Card key={id + i} style={styles.card}>
                <View style={styles.cardRow}>
                  <Avatar.Image
                    size={64}
                    source={{ uri: imagen }}
                    style={styles.avatar}
                  />

                  <View style={styles.cardText}>
                    <Text style={styles.name} numberOfLines={1}>
                      {nombre}
                    </Text>
                    <Text style={styles.meta}>
                      Cantidad: {cantidad} {' | '} Precio: ${precio}
                    </Text>
                  </View>
                </View>

                <Card.Actions style={styles.cardActions}>
                  <Button
                    mode="contained"
                    buttonColor="#d32f2f"
                    style={styles.deleteBtn}
                    onPress={() => confirmarEliminacion(id)}
                    compact
                  >
                    Eliminar
                  </Button>
                </Card.Actions>
              </Card>
            );
          })
        )}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total a Pagar:</Text>
          <Text style={styles.totalValue}>${total}</Text>
        </View>

        <Button
          mode="contained"
          buttonColor="#000"
          onPress={() => navigation.navigate('Menu')}
          style={styles.followBtn}
        >
          Seguir Pidiendo
        </Button>

        {/* espacio al final para que el Scroll no quede oculto por el footer */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Footer fijo */}
      <View style={styles.footer}>
        <Button
          mode="contained"
          style={styles.orderBtn}
          onPress={() => progresoPedido()}
        >
          Ordenar Pedido
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 8,
    marginHorizontal: 12,
    // forzar tamaño razonable aunque globalStyles.titulo sea grande
    fontSize: 18,
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 20,
  },
  card: {
    marginBottom: 12,
    paddingVertical: 8,
    borderRadius: 10,
    overflow: 'hidden', // evita que el avatar sobresalga
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 6,
  },
  avatar: {
    marginRight: 12,
    // borderRadius ya lo aplica Avatar.Image; aquí opcional
  },
  cardText: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: '#444',
  },
  cardActions: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    justifyContent: 'flex-start',
  },
  deleteBtn: {
    borderRadius: 8,
    // ancho controlado por el contenido; si quieres ocupa todo: alignSelf: 'stretch'
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginTop: 6,
  },
  totalLabel: {
    fontSize: 14,
    color: '#333',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  followBtn: {
    marginTop: 18,
    marginHorizontal: 4,
    borderRadius: 8,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 10,
    backgroundColor: '#fff', // si tu appbar tiene color, cámbialo
    borderTopWidth: 0.5,
    borderTopColor: '#ddd',
  },
  orderBtn: {
    borderRadius: 8,
  },
  empty: {
    textAlign: 'center',
    marginTop: 24,
    color: '#666',
  },
});

export default ResumenPedido;
