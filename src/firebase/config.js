
    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";
    import { getFirestore } from "firebase/firestore";

    const firebaseConfig = {
      apiKey: "AIzaSyBZ7QW5m3niCTiI7i1PjBI2nVWzLUmiuhg",
      authDomain: "secret-santa-ada27.firebaseapp.com",
      projectId: "secret-santa-ada27",
      storageBucket: "secret-santa-ada27.firebasestorage.app",
      messagingSenderId: "427864941896",
      appId: "1:427864941896:web:4d4dd99fc36d7625817f7d",
      measurementId: "G-7EKLY04W7G"
    };
    

    const app = initializeApp(firebaseConfig);
    export const auth = getAuth(app);
    export const db = getFirestore(app);
    