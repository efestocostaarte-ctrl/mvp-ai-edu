// Configuración de Firebase y servicios de autenticación
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";
import { apiService } from '../services/api';

// Configuración de Firebase desde variables de entorno
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Configurar Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

// Funciones de autenticación mejoradas
export const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();
    apiService.setAuthToken(token);
    return userCredential;
  } catch (error) {
    throw new Error(`Error al iniciar sesión: ${error.message}`);
  }
};

export const register = async (email, password, displayName = null) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Actualizar perfil si se proporciona nombre
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }
    
    const token = await userCredential.user.getIdToken();
    apiService.setAuthToken(token);
    
    return userCredential;
  } catch (error) {
    throw new Error(`Error al registrar usuario: ${error.message}`);
  }
};

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const token = await result.user.getIdToken();
    apiService.setAuthToken(token);
    return result;
  } catch (error) {
    throw new Error(`Error al iniciar sesión con Google: ${error.message}`);
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
    apiService.removeAuthToken();
  } catch (error) {
    throw new Error(`Error al cerrar sesión: ${error.message}`);
  }
};

// Función para guardar resultados de test y nivel de usuario en Firestore
export const saveUserTestResult = async (uid, testResult, level) => {
  try {
    await setDoc(doc(db, "users", uid), {
      testResult,
      level,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error("Error guardando test:", error);
    return false;
  }
};

// Función para subir entregables de laboratorio
export const submitLabDeliverable = async (uid, labId, deliverableUrl, feedback = "") => {
  try {
    await setDoc(doc(db, "labs", `${uid}_${labId}`), {
      uid,
      labId,
      deliverableUrl,
      feedback,
      submittedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error("Error subiendo entregable:", error);
    return false;
  }
};

// Función para guardar feedback de peer-review
export const savePeerReview = async (projectId, reviewerUid, feedback) => {
  try {
    await setDoc(doc(db, "peer_reviews", `${projectId}_${reviewerUid}`), {
      projectId,
      reviewerUid,
      feedback,
      reviewedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error("Error guardando peer-review:", error);
    return false;
  }
};

// Función para actualizar y consultar perfil completo del usuario
export const updateUserProfile = async (uid, profileData) => {
  try {
    await setDoc(doc(db, "users", uid), {
      ...profileData,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error("Error actualizando perfil:", error);
    return false;
  }
};

// Función para consultar perfil de usuario
export const getUserProfile = async (uid) => {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    return userDoc.exists() ? userDoc.data() : null;
  } catch (error) {
    console.error("Error consultando perfil:", error);
    return null;
  }
};

// Función para consultar entregables de laboratorio por usuario
export const getUserLabDeliverables = async (uid) => {
  try {
    const q = query(collection(db, "labs"), where("uid", "==", uid));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error("Error consultando labs:", error);
    return [];
  }
};

// Función para consultar feedback de peer-review por proyecto
export const getPeerReviewsForProject = async (projectId) => {
  try {
    const q = query(collection(db, "peer_reviews"), where("projectId", "==", projectId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data());
  } catch (error) {
    console.error("Error consultando peer-reviews:", error);
    return [];
  }
};
