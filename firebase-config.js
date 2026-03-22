// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCBd0uFnmJmri77B3n3xfQGj850eKtCMuw",
  authDomain: "ak-itachi.firebaseapp.com",
  databaseURL: "https://ak-itachi-default-rtdb.firebaseio.com",
  projectId: "ak-itachi",
  storageBucket: "ak-itachi.firebasestorage.app",
  messagingSenderId: "90367364278",
  appId: "1:90367364278:web:1f0495a05744fb3454ea17",
  measurementId: "G-Z1Z9CYEQMP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };