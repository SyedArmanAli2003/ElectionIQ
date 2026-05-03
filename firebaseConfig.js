const firebaseConfig = {
  apiKey: "AIzaSyDUKbdmfWIqR6mU0ZXN5hsCthAFS7cixxM",
  authDomain: "promptwars-proj1.firebaseapp.com",
  databaseURL: "https://promptwars-proj1-default-rtdb.firebaseio.com",
  projectId: "promptwars-proj1",
  storageBucket: "promptwars-proj1.firebasestorage.app",
  messagingSenderId: "494725153723",
  appId: "1:494725153723:web:9923b21570f16a4bc8fa9e",
  measurementId: "G-Z194D9YL62"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const analytics = firebase.analytics();
