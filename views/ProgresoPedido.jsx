import React, { useContext, useEffect, useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, ActivityIndicator } from 'react-native-paper';
import globalStyles from '../styles/global';
import { useNavigation } from '@react-navigation/native';
import PedidoContext from '../context/pedidos/pedidosContext';
import { doc, onSnapshot } from 'firebase/firestore';
import firebase from '../firebase';

const ProgresoPedido = () => {
 

  const {idpedido} = useContext(PedidoContext)

  const navigation = useNavigation()


  const [tiempoEntregaFirebase, setTiempoEntregaFirebase] = useState(0);

 const [segundosRestantes, setSegundosRestantes] = useState(0);
  const [completado, setCompletado] = useState(false);

  const intervalRef = useRef(null);

  // ⭐ Escuchar tiempoEntrega en Firebase
  useEffect(() => {
    if (!idpedido) return;

    const ref = doc(firebase.db, 'ordenes', idpedido);

    const unsubscribe = onSnapshot(ref, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        const tiempo = data.tiempoEntrega || 0;
        const estado = data.completado || false;

        setTiempoEntregaFirebase(tiempo);
        setCompletado(estado);

        // Convertir minutos a segundos
        if (tiempo > 0) {
          setSegundosRestantes(tiempo * 60);
        }
      }
    });

    return () => unsubscribe();
  }, [idpedido]);

  // ⭐ Contador manual
  useEffect(() => {
    if (tiempoEntregaFirebase === 0 || completado) return;

    // Evitar múltiples intervalos
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setSegundosRestantes((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [tiempoEntregaFirebase, completado]);

  // ⭐ Convertir segundos → minutos y segundos
  const minutos = Math.floor(segundosRestantes / 60);
  const segundos = segundosRestantes % 60;

  return (
    <View style={[globalStyles.contenedor, { paddingHorizontal: 20 }]}>
      <View style={[globalStyles.contenido, { marginTop: 50 }]}>
        {tiempoEntregaFirebase === 0 && !completado && (
          <>
            <ActivityIndicator animating size="large" />
            <Text style={styles.textoCentrado}>Hemos recibido tu orden…</Text>
            <Text style={styles.textoCentrado}>
              Estamos calculando el tiempo de entrega
            </Text>
          </>
        )}

        {!completado && tiempoEntregaFirebase > 0 && (
          <>
            <Text style={styles.textoCentrado}>Tu orden estará lista en:</Text>

            <Text style={styles.tiempo}>
              {minutos}:{segundos < 10 ? `0${segundos}` : segundos}
            </Text>
          </>
        )}

        {completado && (
          <>
            <Text style={[styles.textoCompletado, { fontSize: 32 }]}>
              Orden lista
            </Text>

            <Text style={styles.textoCompletado}>Por favor, pase a recoger su pedido</Text>

            <Button
              mode="contained"
              style={[globalStyles.boton, { marginTop: 100 }]}
              onPress={() => navigation.navigate('NuevaOrden')}
            >
              <Text style={globalStyles.botonTexto}>
                Comenzar Una Orden Nueva
              </Text>
            </Button>
          </>
        )}
      </View>
     
    </View>
  );
};

const styles = StyleSheet.create({
  tiempo: {
    marginBottom: 20,
    fontSize: 60,
    textAlign: 'center',
    marginTop: 40,
  },
  textoCentrado: {
    textAlign: 'center',
    marginBottom: 10,
  },
  textoCompletado: {
    textAlign: 'center',
    textTransform: 'uppercase',
    marginBottom: 20,
  },
});

export default ProgresoPedido;
