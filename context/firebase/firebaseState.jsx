import { useReducer } from 'react';

import firebase from '../../firebase'
import FirebaseReducer from './firebaseReducer';
import FireBaseContext from './firebaseContext';

import { 
  collection, 
  query, 
  where, 
  onSnapshot 
} from 'firebase/firestore';


import {OBTENER_PRODUCTOS_EXITO} from '../../types'

const FirebaseState = props => {


  //Crear state inicial

  const initialState = {
    menu: [],
  };

  // useReducer cond dispatch para ejecutar las funciones
  const [state, dispatch] = useReducer(FirebaseReducer, initialState);


  //Función que se ejecuta para traer los productos

  const manejarSnapshot = (snapshot) => {
    const platillos = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    dispatch({
      type: OBTENER_PRODUCTOS_EXITO,
      payload: platillos
    });
  };

   // Función para obtener productos desde Firestore
  const obtenerProductos = () => {

    const productosRef = collection(firebase.db, "productos");

    const q = query(
      productosRef,
      where("existencia", "==", true)
    );

    // Escucha en tiempo real
    onSnapshot(q, manejarSnapshot);
  };

  return (
    <FireBaseContext.Provider value={{ menu: state.menu, firebase, obtenerProductos }}>
      {props.children}
    </FireBaseContext.Provider>
  );
};

export default FirebaseState;
