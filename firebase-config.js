// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyBj1vgNkdhktl3FkZN42x9O87RxTS0QQKE",
  authDomain: "youth-agit-2026.firebaseapp.com",
  databaseURL: "https://youth-agit-2026-default-rtdb.firebaseio.com",
  projectId: "youth-agit-2026",
  storageBucket: "youth-agit-2026.firebasestorage.app",
  messagingSenderId: "759404712998",
  appId: "1:759404712998:web:1d01d3ea6c6ac1197d02e7",
  measurementId: "G-67PPJ85980"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();