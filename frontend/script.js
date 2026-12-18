const API_URL = "https://authify-s4ol.onrender.com/api/auth";

// HTML elements
const registerSection = document.getElementById("registerSection");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

const message = document.getElementById("message");

// Show login
function showLogin() {
    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
    message.textContent = "";
}

// Show register
function showRegister() {
    loginSection.classList.add("hidden");
    registerSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
    message.textContent = "";
}

// Show dashboard
function showDashboard(user) {
    registerSection.classList.add("hidden");
    loginSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");

    document.getElementById("userName").textContent = user.name;
    document.getElementById("userEmail").textContent = user.email;

    message.textContent = "";
}

// Register API
document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.style.color = "green";
            message.textContent = data.message;

            document.getElementById("registerForm").reset();

            showLogin();
            message.style.color = "green";
            message.textContent = "Registration successful. Please login.";

        } else {
            message.style.color = "red";
            message.textContent = data.message;
        }

    } catch (error) {
        message.style.color = "red";
        message.textContent = "Server connection failed.";
    }
});

// Login API
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);

            document.getElementById("loginForm").reset();

            showDashboard(data.user);

        } else {
            message.style.color = "red";
            message.textContent = data.message;
        }

    } catch (error) {
        message.style.color = "red";
        message.textContent = "Server connection failed.";
    }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");

    dashboardSection.classList.add("hidden");
    loginSection.classList.remove("hidden");

    message.style.color = "green";
    message.textContent = "Logged out successfully.";
});

// Check existing login
async function checkLogin() {
    const token = localStorage.getItem("token");

    if (!token) {
        showRegister();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/profile`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            showDashboard(data.user);
        } else {
            localStorage.removeItem("token");
            showLogin();
        }

    } catch (error) {
        message.style.color = "red";
        message.textContent = "Server connection failed.";
    }
}

checkLogin();