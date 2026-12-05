document.addEventListener("DOMContentLoaded", () => {
    fetch("data.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load data.json");
            }
            return response.json();
        })
        .then(data => {
            if (document.getElementById("resourcesGrid")) {
                initResourcesPage(data.resources);
            }
            if (document.getElementById("groupsGrid")) {
                initGroupsPage(data.groups);
            }
        })
        .catch(error => {
            console.error("Error:", error);
            const grid = document.getElementById("resourcesGrid") || document.getElementById("groupsGrid");
            if (grid) {
                grid.innerHTML = `<p class="empty-msg">Unable to load data. Make sure you are running the site on a local PHP server (e.g., XAMPP/Laragon or <code>php -S localhost:8000</code>).</p>`;
            }
        });
});

function initResourcesPage(resources) {
    const grid = document.getElementById("resourcesGrid");
    const searchInput = document.getElementById("searchInput");
    const subjectFilter = document.getElementById("subjectFilter");
    const resetBtn = document.getElementById("resetBtn");
    const resultsCount = document.getElementById("resultsCount");

    function renderResources(list) {
        resultsCount.textContent = `Showing ${list.length} of ${resources.length} study resources`;

        if (list.length === 0) {
            grid.innerHTML = `<p class="empty-msg">No matching study resources found. Try clearing your filters.</p>`;
            return;
        }

        grid.innerHTML = list.map(item => `
            <article class="item-card">
                <div class="card-badges">
                    <span class="badge">${item.subject}</span>
                    <span class="badge badge-secondary">${item.type}</span>
                </div>
                <h3>${item.title}</h3>
                <p class="card-desc">${item.description}</p>
                <div class="card-meta">
                    <span><strong>Level:</strong> ${item.level}</span>
                    <span><strong>Shared by:</strong> ${item.sharedBy}</span>
                </div>
            </article>
        `).join("");
    }

    function filterResources() {
        const keyword = searchInput.value.trim().toLowerCase();
        const selectedSubject = subjectFilter.value;

        const filtered = resources.filter(item => {
            const matchesSubject = selectedSubject === "all" || item.subject === selectedSubject;
            const matchesKeyword =
                item.title.toLowerCase().includes(keyword) ||
                item.description.toLowerCase().includes(keyword) ||
                item.type.toLowerCase().includes(keyword) ||
                item.sharedBy.toLowerCase().includes(keyword);

            return matchesSubject && matchesKeyword;
        });

        renderResources(filtered);
    }

    searchInput.addEventListener("input", filterResources);
    subjectFilter.addEventListener("change", filterResources);

    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        subjectFilter.value = "all";
        renderResources(resources);
    });

    renderResources(resources);
}

function initGroupsPage(groups) {
    const grid = document.getElementById("groupsGrid");
    const searchInput = document.getElementById("groupSearchInput");
    const subjectFilter = document.getElementById("groupSubjectFilter");
    const resetBtn = document.getElementById("groupResetBtn");
    const groupsCount = document.getElementById("groupsCount");

    function renderGroups(list) {
        groupsCount.textContent = `Showing ${list.length} of ${groups.length} study groups`;

        if (list.length === 0) {
            grid.innerHTML = `<p class="empty-msg">No matching study groups found. Try clearing your filters.</p>`;
            return;
        }

        grid.innerHTML = list.map(group => `
            <article class="item-card">
                <div class="card-badges">
                    <span class="badge">${group.subject}</span>
                    <span class="badge badge-secondary">${group.seatsAvailable} seats open</span>
                </div>
                <h3>${group.name}</h3>
                <p class="card-desc">${group.focus}</p>
                <div class="card-meta">
                    <span><strong>Schedule:</strong> ${group.schedule}</span>
                    <span><strong>Location:</strong> ${group.location}</span>
                </div>
                <a href="join.php?group=${encodeURIComponent(group.name)}" class="card-link">Request to Join →</a>
            </article>
        `).join("");
    }

    function filterGroups() {
        const keyword = searchInput.value.trim().toLowerCase();
        const selectedSubject = subjectFilter.value;

        const filtered = groups.filter(group => {
            const matchesSubject = selectedSubject === "all" || group.subject === selectedSubject;
            const matchesKeyword =
                group.name.toLowerCase().includes(keyword) ||
                group.focus.toLowerCase().includes(keyword) ||
                group.location.toLowerCase().includes(keyword);

            return matchesSubject && matchesKeyword;
        });

        renderGroups(filtered);
    }

    searchInput.addEventListener("input", filterGroups);
    subjectFilter.addEventListener("change", filterGroups);

    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        subjectFilter.value = "all";
        renderGroups(groups);
    });

    renderGroups(groups);
}