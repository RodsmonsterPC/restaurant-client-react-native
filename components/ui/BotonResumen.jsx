import React, { useContext } from "react";
import { useNavigation } from "@react-navigation/native";
import { Button, Text } from "react-native-paper";
import PedidoContext from "../../context/pedidos/pedidosContext";
import globalStyles from "../../styles/global";

const BotonResumen = () => {

      const navigation = useNavigation();

  const { pedido } = useContext(PedidoContext);

  // Si no hay pedido, no mostrar el botón
  if (!pedido || pedido.length === 0) return null;


  return (
    <Button
      mode="contained"
      onPress={() => navigation.navigate("ResumenPedido")}
      style={globalStyles.boton}
      contentStyle={{ paddingVertical: 4 }} // opcional
    >
      <Text style={globalStyles.botonTexto}>
        Ir a Pedido
      </Text>
    </Button>
  )
}

export default BotonResumen
