// Import the functions you need from the SDKs you need
//firebase: yoel.castillo.suazo@gmail.com pass:Compu1991


import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signOut, signInWithEmailAndPassword, updateProfile, 
  onAuthStateChanged, reauthenticateWithCredential, EmailAuthProvider, updateEmail, updatePassword} from "firebase/auth";
import {getStorage, ref, uploadBytes, getDownloadURL} from 'firebase/storage';
import * as fireDataBase from 'firebase/database';
import * as fireStore from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvd-HDvxIXgDbvrPsjhfCKiTTbtbjtkmU",
  authDomain: "gestornomina-fe419.firebaseapp.com",
  projectId: "gestornomina-fe419",
  storageBucket: "gestornomina-fe419.appspot.com",
  messagingSenderId: "140454288295",
  appId: "1:140454288295:web:6a65cce3aa870d8798f482"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const createUserAndPass = async (user, pass) =>{
  await createUserWithEmailAndPassword(auth, user, pass);
}
const signInUserAndPass = async (user, pass) =>{
  await signInWithEmailAndPassword(auth, user, pass);
}

const updateProfileInfo = async (user) =>{
  await updateProfile(auth.currentUser, user);
}


const uploadFile = async (file, nameFile) =>{
  const storage = getStorage(app);
  const storageRef = ref(storage, `${auth.currentUser.uid}/${nameFile}.pdf`);
  await uploadBytes(storageRef, file);
}

const getUrlDownload = async(nameFile)=> {
  const storage = getStorage(app);
  const storageRef = ref(storage, `${auth.currentUser.uid}/${nameFile}.pdf`);
  const url = await getDownloadURL(storageRef);
  return url;
}

const insertData = async(data) =>{
  const store = fireStore.getFirestore(app);
  const col = fireStore.collection(store, `${auth.currentUser.uid}`);
  await fireStore.addDoc(col, data);
  //const newDoc = await fireStore.getDocs(col);// await fireStore.collection(store, `${auth.currentUser.uid}`);
  //await fireStore.setDoc(newDoc, data);
}
//export

const getNominas = async() =>{

  const db = fireStore.getFirestore(app);
  const query = fireStore.query(fireStore.collection(db, `${auth.currentUser.uid}`));
  const qSnap= await fireStore.getDocs(query);
  let data = [];
  qSnap.forEach(doc => {  
    let dt =   doc.data();
    dt.id = doc.id;
    data.push(dt);
  });
  return  data.toSorted((a,b) => a.date - b.fecha);
}

const eliminarNomina = async(id)=>{
  const db = fireStore.getFirestore(app);
  await fireStore.deleteDoc(fireStore.doc(db,`${auth.currentUser.uid}`,`${id}`));
}

export {
        auth, 
        createUserAndPass, 
        signOut, 
        signInUserAndPass, 
        updateProfileInfo, 
        onAuthStateChanged, 
        reauthenticateWithCredential, 
        EmailAuthProvider,
        updateEmail, 
        updatePassword,
        uploadFile,
        getUrlDownload,
        insertData,
        getNominas,
        eliminarNomina
      };