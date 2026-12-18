<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAdorMQHqdn6fSaRTCzXZGgjWRGlY8eCSE",
    authDomain: "maryam-stor.firebaseapp.com",
    projectId: "maryam-stor",
    storageBucket: "maryam-stor.firebasestorage.app",
    messagingSenderId: "797851669961",
    appId: "1:797851669961:web:efddcbbfa78568234c8418",
    measurementId: "G-RFK5P8Z5DR"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
