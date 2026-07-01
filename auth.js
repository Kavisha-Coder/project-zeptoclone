import {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendEmailVerification,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "./firebase.js";

window.addEventListener("DOMContentLoaded", () => {

    const loginBtn = document.getElementById("loginBtn");
    const signupLink = document.getElementById("showSignup");

    // LOGIN
    loginBtn?.addEventListener("click", async () => {

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (!email || !password) {
            alert("Please enter Email & Password");
            return;
        }

        try {

            await signInWithEmailAndPassword(auth, email, password);

            alert("Login Successful ✅");

        } catch (err) {

            alert(err.message);

        }

    });

    // SIGNUP
    signupLink?.addEventListener("click", async (e) => {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (!email || !password) {
            alert("Please enter Email & Password");
            return;
        }

        try {

            const userCredential =
                await createUserWithEmailAndPassword(auth, email, password);

            await sendEmailVerification(userCredential.user);

            alert("Account Created 🎉\nVerification email sent.");

        } catch (err) {

            alert(err.message);

        }

    });

    // Detect Logged In User
    onAuthStateChanged(auth, (user) => {

        const loginText = document.querySelector(".fa-user")
            ?.parentElement
            ?.querySelector("span");

        if (!loginText) return;

        if (user) {

            loginText.textContent = user.email.split("@")[0];

        } else {

            loginText.textContent = "Login";

        }

    });

});