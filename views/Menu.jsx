import React, { useContext, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { View, FlatList, StyleSheet } from 'react-native'
import {List, Text, Avatar, Divider} from 'react-native-paper'
import globalStyles from '../styles/global'

import FireBaseContext from '../context/firebase/firebaseContext'
import PedidoContext from '../context/pedidos/pedidosContext'

const Menu = () => {



  //Context de Firebase

  const { menu, obtenerProductos } = useContext(FireBaseContext)

  //Context pedido
  const { seleccionarPlatillo } = useContext(PedidoContext)

  //Hook para redireccionar

  const navigation = useNavigation();

  useEffect(() => {
    obtenerProductos()

  },[])


   // Mostrar encabezado de categoría (adaptado del curso) checar clase 306, si falla la agrupación
  const mostrarHeading = (categoria, index) => {
    if (index > 0 && menu[index - 1].categoria === categoria) {
      return null;
    }

    return (
      <List.Subheader style={styles.heading}>
        {categoria.toUpperCase()}
      </List.Subheader>
    );
  };

  const renderItem = ({ item, index }) => {
    const { imagen, nombre, descripcion, categoria, precio, id } = item;

    return (
      <View>
        {mostrarHeading(categoria, index)}

        <List.Item
          title={nombre}
          description={() => (
            <Text variant="bodySmall" numberOfLines={2}>
              {descripcion}
            </Text>
          )}
          left={() => (
            <Avatar.Image 
              size={64} 
              style={{marginLeft:10}}
              source={{ uri: imagen }} 
            />
          )}
          right={() => (
            <Text style={styles.precio}>${precio}</Text>
          )}
          onPress={() => {
            // Remover propiedad "existencia"
            const { existencia, ...platillo2 } = item;

            seleccionarPlatillo(platillo2)

            // Pasar al detalle
            navigation.navigate("DetallePlatillo");
          }}
          style={styles.item}
          
        />
        <Divider />
      </View>
    );
  };

  return (
    <View style={globalStyles.contenedor}>

      <FlatList
        data={menu}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={{ backgroundColor: '#fff' }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    paddingVertical: 10,
  },
  heading: {
    backgroundColor: '#f4f4f4',
    fontWeight: 'bold',
  },
  precio: {
    fontWeight: 'bold',
    alignSelf: 'center',
    marginRight: 10,
  }
});

export default Menu