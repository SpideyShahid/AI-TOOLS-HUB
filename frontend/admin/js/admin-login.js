const loginForm = document.getElementById("adminLoginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            const response = await fetch("https://ai-tools-hub-backend-tpo6.onrender.com/api/auth/admin-login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                localStorage.setItem("adminToken", data.token);

                alert("Admin Login Successful!");

                window.location.href = "dashboard.html";
            } else {
                alert(data.message || "Login failed!");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Backend connection failed!");
        }
    });
}

