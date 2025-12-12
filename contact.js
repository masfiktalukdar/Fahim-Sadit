// Import the necessary Firebase functions from the CDN
// This allows us to use Firebase without installing Node.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// --- PASTE YOUR FIREBASE CONFIGURATION BELOW ---
// 1. Go to Firebase Console -> Project Settings -> General
// 2. Scroll down to "Your apps"
// 3. Copy the 'const firebaseConfig = { ... }' block
// 4. Paste it here to replace the example below:

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAh-szIXmdOFv_1u2F0fbvgYaC-jFSI4nk",
  authDomain: "fahim-sadit.firebaseapp.com",
  projectId: "fahim-sadit",
  storageBucket: "fahim-sadit.firebasestorage.app",
  messagingSenderId: "891959428",
  appId: "1:891959428:web:08d9cbf0df150273656ad1",
  measurementId: "G-1H0JB8YH5L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// --- FORM HANDLING LOGIC ---
function initContactForm() {
  console.log("Initializing contact form logic...");

  const submitBtn = document.getElementById("submit-btn");
  const btnText = document.getElementById("btn-text");
  const statusMsg = document.getElementById("status-message");

  // Inputs
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");

  if (!submitBtn) {
    console.error("Submit button not found! Check your HTML IDs.");
    return;
  }

  // Helper to show messages
  function showMessage(msg, type) {
    statusMsg.textContent = msg;
    statusMsg.classList.remove(
      "hidden",
      "bg-green-500/10",
      "text-green-400",
      "bg-red-500/10",
      "text-red-400"
    );

    if (type === "success") {
      statusMsg.classList.add("bg-green-500/10", "text-green-400");
    } else {
      statusMsg.classList.add("bg-red-500/10", "text-red-400");
    }

    // Hide after 5 seconds
    setTimeout(() => {
      statusMsg.classList.add("hidden");
    }, 5000);
  }

  submitBtn.addEventListener("click", async () => {
    console.log("Submit button clicked");

    // 1. Get Values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value;
    const message = messageInput.value.trim();

    // 2. Validation: Check for empty fields
    if (!name || !email || !message) {
      showMessage("Please fill in all required fields.", "error");
      return;
    }

    // 3. UI Loading State
    const originalText = btnText.innerText;
    btnText.innerText = "Sending...";
    submitBtn.disabled = true;
    submitBtn.classList.add("opacity-50", "cursor-not-allowed");

    try {
      // 4. Send to Firebase Firestore
      // We create a collection called 'messages'
      await addDoc(collection(db, "messages"), {
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: new Date(), // Store the time it was sent
      });

      // 5. Success Handling
      showMessage(
        "Message sent successfully! We'll get back to you soon.",
        "success"
      );

      // Clear form
      nameInput.value = "";
      emailInput.value = "";
      messageInput.value = "";
    } catch (error) {
      // 6. Error Handling
      console.error("Error adding document: ", error);
      if (error.code === "permission-denied") {
        showMessage("Error: Database permissions denied. Check Firestore Rules.", "error");
      } else {
        showMessage("Something went wrong. Please try again later.", "error");
      }
    } finally {
      // 7. Reset Button State
      btnText.innerText = originalText;
      submitBtn.disabled = false;
      submitBtn.classList.remove("opacity-50", "cursor-not-allowed");
    }
  });
}

// Ensure script runs even if DOMContentLoaded already fired
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initContactForm);
} else {
  initContactForm();
}
