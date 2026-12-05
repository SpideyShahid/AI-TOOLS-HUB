document.addEventListener("DOMContentLoaded", async function () {

    try {
        const response = await fetch("https://ai-tools-hub-backend-tpo6.onrender.com/api/tools");
        const data = await response.json();

        if (response.ok && data.success) {

            // Total AI Tools
            document.getElementById("totalTools").textContent =
                data.tools.length + "+";

            // Total Categories
            const categories = [
                ...new Set(data.tools.map(tool => tool.category))
            ];

            document.getElementById("totalCategories").textContent =
                categories.length + "+";
        }

    } catch (error) {
        console.error("Homepage Statistics Error:", error);
    }

});