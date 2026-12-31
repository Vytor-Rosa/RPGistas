const { initializeApp } = require("firebase/app");
const {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  query,
  where,
  getDoc,
  deleteDoc,
  getDocs } = require("firebase/firestore/lite");

const firebaseConfig = {
  apiKey: "AIzaSyCVVwqy0-mB2Un-Rl8JEFYYsT5g3p43eSY",
  authDomain: "rpgistas-cacca.firebaseapp.com",
  projectId: "rpgistas-cacca",
  storageBucket: "rpgistas-cacca.firebasestorage.app",
  messagingSenderId: "912576056677",
  appId: "1:912576056677:web:db9accc8898f41a182258c",
  measurementId: "G-KG410727ZB"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function post(nomeTabela, id, dado) {
  if (id) {
    const referenceEntity = await setDoc(doc(db, nomeTabela, id), dado);
    const savedData = {
      ...dado,
      id: id
    }
    return savedData;
  } else {
    const referenceEntity = await addDoc(collection(db, nomeTabela), dado);
    const savedData = {
      ...dado,
      id: referenceEntity.id
    }
    return savedData;
  }
}

async function get(nomeTabela) {
  const tableRef = collection(db, nomeTabela);
  const q = query(tableRef);

  const querySnapshot = await getDocs(q);

  const lista = [];

  querySnapshot.forEach((doc) => {
    const data = {
      ...doc.data(),
      id: doc.id
    }
    lista.push(data);
  });
  return lista;
}

async function deletes(nomeTabela, id){
  const dado = await deleteDoc(doc(db, nomeTabela, id));
    return{
        message: `${id} deletado`
    }
}

module.exports = {
  post,
  get,
  deltes
}