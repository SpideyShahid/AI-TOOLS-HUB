const addToolForm = document.getElementById("addToolForm");

if (addToolForm) {
    addToolForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const adminToken = localStorage.getItem("adminToken");

        if (!adminToken) {
            alert("Please login as admin first!");
            window.location.href = "admin-login.html";
            return;
        }

        const toolData = {
            name: document.getElementById("toolName").value.trim(),
            logo: document.getElementById("toolLogo").value.trim() || "🤖",
            category: document.getElementById("toolCategory").value,
            pricing: document.getElementById("toolPricing").value,
            description: document.getElementById("toolDescription").value.trim(),
            website: document.getElementById("toolWebsite").value.trim()
        };

        if (!toolData.name || !toolData.category ||
            !toolData.pricing || !toolData.description ||
            !toolData.website) {
            alert("Please fill all required fields!");
            return;
        }

        try {
            const response = await fetch("https://ai-tools-hub-backend-tpo6.onrender.com/api/tools", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken}`
                },
                body: JSON.stringify(toolData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                alert("AI Tool Added Successfully!");
                addToolForm.reset();
            } else {
                alert(data.message || "Failed to add AI Tool!");
            }

        } catch (error) {
            console.error("Error:", error);
            alert("Backend connection failed!");
        }
    });
}