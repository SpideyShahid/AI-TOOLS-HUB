javascript
const API_URL = "https://ai-tools-hub-backend-tpo6.onrender.com/api/tools";

const toolsContainer = document.getElementById("toolsContainer");

async function loadTools() {
    const adminToken = localStorage.getItem("adminToken");

    if (!adminToken) {
        alert("Please login first!");
        window.location.href = "admin-login.html";
        return;
    }

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tools");
        }

        const data = await response.json();

        if (!data.success || !data.tools || !data.tools.length) {
            toolsContainer.innerHTML = "<p>No AI tools found.</p>";
            return;
        }

        toolsContainer.innerHTML = data.tools.map(tool => `
            <div class="tool-card">
                <h3>${tool.logo || "🤖"} ${tool.name}</h3>

                <p><strong>Category:</strong> ${tool.category}</p>
                <p><strong>Pricing:</strong> ${tool.pricing}</p>
                <p>${tool.description}</p>

                <a href="${tool.website}" target="_blank"
                   rel="noopener noreferrer">
                   Visit Website
                </a>

                <br><br>

                <button onclick="editTool(${tool.id})">
                    ✏️ Edit Tool
                </button>

                <button onclick="deleteTool(${tool.id})">
                    🗑️ Delete Tool
                </button>
            </div>
        `).join("");

    } catch (error) {
        console.error("Load Tools Error:", error);
        toolsContainer.innerHTML = "<p>Could not load tools.</p>";
    }
}


async function editTool(id) {
    const adminToken = localStorage.getItem("adminToken");

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const tool = data.tools.find(item => item.id === id);

        if (!tool) {
            alert("Tool not found!");
            return;
        }

        const name = prompt("Tool Name:", tool.name);
        if (name === null) return;

        const logo = prompt("Tool Logo:", tool.logo || "🤖");
        if (logo === null) return;

        const category = prompt("Category:", tool.category);
        if (category === null) return;

        const pricing = prompt("Pricing (Free/Paid/Freemium):", tool.pricing);
        if (pricing === null) return;

        const description = prompt("Description:", tool.description);
        if (description === null) return;

        const website = prompt("Website:", tool.website);
        if (website === null) return;

        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${adminToken}`
            },
            body: JSON.stringify({
                name,
                logo,
                category,
                pricing,
                description,
                website
            })
        });

        const result = await updateResponse.json();

        if (updateResponse.ok && result.success) {
            alert("AI Tool Updated Successfully!");
            loadTools();
        } else {
            alert(result.message || "Update failed!");
        }

    } catch (error) {
        console.error("Edit Tool Error:", error);
        alert("Backend connection failed!");
    }
}


async function deleteTool(id) {
    if (!confirm("Are you sure you want to delete this AI Tool?")) {
        return;
    }

    const adminToken = localStorage.getItem("adminToken");

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${adminToken}`
            }
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert("AI Tool Deleted Successfully!");
            loadTools();
        } else {
            alert(data.message || "Delete failed!");
        }

    } catch (error) {
        console.error("Delete Tool Error:", error);
        alert("Backend connection failed!");
    }
}


loadTools();
```