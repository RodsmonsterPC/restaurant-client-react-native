import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';


import firebaseConfig from './config'

class Firebase {
    constructor(){
        // Inicializa Firebase solo una vez
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

    // Instancia de Firestore
    this.db = getFirestore(app);
    }
}


const firebase = new Firebase()

export default firebase;