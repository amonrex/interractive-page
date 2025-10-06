
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Switch to Light Mode";
    } else {
        themeToggle.textContent = "🌙 Switch to Dark Mode";
    }
});


let count = 0; 
const counterDisplay = document.getElementById("counter");
const incrementBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");


incrementBtn.addEventListener("click", () => {
    count++; 
    counterDisplay.textContent = count; 
});


resetBtn.addEventListener("click", () => {
    count = 0;
    counterDisplay.textContent = count;
});


const form = document.getElementById("signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const formMessage = document.getElementById("form-message");


form.addEventListener("submit", (event) => {
    event.preventDefault(); 
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();


    if (nameValue === "" || emailValue === "" || passwordValue === "") {
        formMessage.textContent = "⚠️ Please fill in all fields!";
        formMessage.style.color = "red";
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(emailValue)) {
        formMessage.textContent = "❌ Please enter a valid email!";
        formMessage.style.color = "red";
        return;
    }


    if (passwordValue.length < 6) {
        formMessage.textContent = "🔒 Password must be at least 6 characters!";
        formMessage.style.color = "red";
        return;
    }


    formMessage.textContent = "✅ Successfully signed up!";
    formMessage.style.color = "green";


    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";
});
