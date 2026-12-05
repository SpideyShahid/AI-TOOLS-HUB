document.addEventListener("DOMContentLoaded", async function () {

    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {
        window.location.href = "admin-login.html";
        return;
    }

    // LOGOUT SYSTEM
    document.getElementById("logoutBtn").addEventListener("click", function () {
        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            localStorage.removeItem("adminToken");
            alert("Admin Logged Out Successfully!");
            window.location.href = "admin-login.html";
        }
    });

    // DASHBOARD STATISTICS
    try {
        const response = await fetch("https://ai-tools-hub-backend-tpo6.onrender.com/api/tools");
        const data = await response.json();

        if (response.ok && data.success) {

            document.getElementById("totalTools").textContent =
                data.tools.length;

            const categories = [
                ...new Set(data.tools.map(tool => tool.category))
            ];

            document.getElementById("totalCategories").textContent =
                categories.length;
        }

    } catch (error) {
        console.error("Dashboard Error:", error);
    }

});