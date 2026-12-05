let tools = [];

const container = document.getElementById("toolsContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

// Create category filter
const categoryFilter = document.createElement("select");
categoryFilter.id = "categoryFilter";

categoryFilter.innerHTML = `
    <option value="all">All Categories</option>
`;

searchInput.insertAdjacentElement("afterend", categoryFilter);

let selectedPricing = "all";

// LOAD TOOLS FROM DATABASE
async function loadTools() {
    try {
        const response = await fetch("https://ai-tools-hub-backend-tpo6.onrender.com/api/tools");
        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error("Could not load tools");
        }

        tools = data.tools;

        // Automatically create category options
        const categories = [
            ...new Set(tools.map(tool => tool.category))
        ];

        categoryFilter.innerHTML =
            `<option value="all">All Categories</option>`;

        categories.forEach(category => {
            categoryFilter.innerHTML += `
                <option value="${category}">${category}</option>
            `;
        });

        displayTools();

    } catch (error) {
        console.error("Tools Loading Error:", error);
        container.innerHTML = "<p>Unable to load AI tools. Please try again.</p>";
    }
}

// DISPLAY TOOLS
function displayTools() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredTools = tools.filter(tool => {

        const matchesSearch =
            tool.name.toLowerCase().includes(searchText) ||
            tool.description.toLowerCase().includes(searchText);

        const matchesPricing =
            selectedPricing === "all" ||
            tool.pricing.toLowerCase() === selectedPricing;

        const matchesCategory =
            selectedCategory === "all" ||
            tool.category === selectedCategory;

        return matchesSearch && matchesPricing && matchesCategory;
    });

    container.innerHTML = "";

    filteredTools.forEach(tool => {
        container.innerHTML += `
            <div class="tool-card">
                <div class="tool-logo">${tool.logo}</div>
                <h2>${tool.name}</h2>
                <p class="tool-category">${tool.category}</p>
                <p class="tool-description">${tool.description}</p>
                <span class="pricing-badge">${tool.pricing}</span>
                <a href="${tool.website}" target="_blank"
                   rel="noopener noreferrer" class="visit-btn">
                   Visit Website →
                </a>
            </div>
        `;
    });

    if (filteredTools.length === 0) {
        container.innerHTML = "<p>No AI tools found.</p>";
    }
}

searchInput.addEventListener("input", displayTools);
categoryFilter.addEventListener("change", displayTools);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedPricing = button.dataset.filter;

        displayTools();
    });
});

// START
loadTools();