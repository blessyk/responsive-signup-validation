//const password = document.getElementById("userPassword")
const strengthBar = document.getElementById("strengthBar")
const togglePassword = document.getElementById("togglePassword")
const userName = document.getElementById("userName")
const phone = document.getElementById("userPhone")
const email = document.getElementById("userEmail")
const city = document.getElementById("userCity")
const password = document.getElementById("userPassword")
const confirmPassword = document.getElementById("userConfirmPassword")
const submit = document.getElementById("submitButton")
const login = document.getElementById("loginButton")
let users = JSON.parse(localStorage.getItem("users")) || [];

let isValidEmail = isValidPhone = isValidName = isValidCity = isValidPassword = false;

if (submit) {
    email.addEventListener("input", () => {
        let val = email.value
        const msg = document.getElementById("msgEmail")
        const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
        if (!regex.test(val)) {
            isValidEmail = false;
            msg.classList.remove("d-none")
        }
        else {
            isValidEmail = true;
            msg.classList.add("d-none")
        }
    })

    phone.addEventListener("input", () => {
        const msg = document.getElementById("msgPhone")
        console.log(phone.value)
        const phoneRegex = /^\d{10}$/
        if (!phoneRegex.test(phone.value)) {
            isValidPhone = false;
            msg.classList.remove("d-none")
        } else {
            isValidPhone = true;
            msg.classList.add("d-none")
        }
    })

    city.addEventListener("input", () => {
        const msg = document.getElementById("msgCity")
        const cityRegex = /^[a-zA-Z\s]+$/
        if (!cityRegex.test(city.value)) {
            isValidCity = false
            msg.classList.remove("d-none")
        }
        else {
            msg.classList.add("d-none")
            isValidCity = true
        }
    })

    password.addEventListener("input", () => {
        let val = password.value
        let msg = document.getElementById("msgPassword")
        strengthBar.classList.add("d-none")
        let strength = 0
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/
        if (!passwordRegex.test(val)) {
            msg.classList.remove("d-none")
            isValidPassword = false
        }

        else {
            msg.classList.add("d-none")
            isValidPassword = true
        }
        if (val.length > 5) strength++;
        if (/[A-Z]/.test(val)) strength++;
        if (/[0-9]/.test(val)) strength++;
        if (/[^A-Za-z0-9]/.test(val)) strength++;

        const colors = ["bg-danger", "bg-warning", "bg-info", "bg-success"];
        strengthBar.className = "strength-bar " + (colors[strength - 1] || "bg-danger");
        strengthBar.style.width = (strength * 25) + "%";

    })

    confirmPassword.addEventListener("input", () => {
        const msg = document.getElementById("msgConfirmPassword")
        if (password.value === confirmPassword.value)
            msg.classList.add("d-none")
        else
            msg.classList.remove("d-none")

    })

    togglePassword.addEventListener("click", function () {
        const type = password.type === "password" ? "text" : "password";
        password.type = type;
        this.classList.toggle("bi-eye");
        this.classList.toggle("bi-eye-slash");
    });

    submit.addEventListener("click", (e) => {
        e.preventDefault()
        if (isValidEmail && isValidPhone) {
            let user = {
                name: userName.value,
                phone: phone.value,
                email: email.value,
                city: city.value,
                password: password.value
            }
            users.push(user)
            localStorage.setItem("users", JSON.stringify(users))
            alert("Registration Successful!");
            window.location.href = "login.html";
        }
    })
}
if (login) {
    const togglePassword = document.getElementById("togglePassword");
    const password = document.getElementById("loginPassword");

    togglePassword.addEventListener("click", function () {
        const type = password.type === "password" ? "text" : "password";
        password.type = type;
        this.classList.toggle("bi-eye");
        this.classList.toggle("bi-eye-slash");
    });

    document.getElementById("loginForm").addEventListener("submit", (e) => {
        e.preventDefault()
        if (!e.target.checkValidity()) {
            return;
        }
        const email = document.getElementById("loginEmail").value
        const password = document.getElementById("loginPassword").value

        let users = JSON.parse(localStorage.getItem("users")) || []
        console.log(users)
        let user = users.find(u => u.email === email && u.password === password)
        console.log(user)
        if (user) {
            localStorage.setItem("loggedUser", JSON.stringify(user))
            //  window.location.href = "https://trip-world.netlify.app/"
            alert("Welcome to our trip world")
            window.open("https://trip-world.netlify.app/", "_blank");
        }
        else {
            alert("Your are not a valid user")
        }
    })
}


