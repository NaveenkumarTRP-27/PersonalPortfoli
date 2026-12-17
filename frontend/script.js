const API_URL =
    location.hostname === "localhost" || location.hostname === "127.0.0.1"
        ? "http://localhost:3000/api"
        : "https://YOUR-APP-NAME.onrender.com/api";

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const contactData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    formMessage.textContent = "Sending...";

    try {
        const response = await fetch(`${API_URL}/contact`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to send message.");
        }

        formMessage.textContent = result.message;
        formMessage.style.color = "#38bdf8";
        contactForm.reset();

    } catch (error) {
        formMessage.textContent =
            "Could not send message. Please try again.";
        formMessage.style.color = "#f87171";
    }
});


async function loadProjects() {
    const container = document.getElementById("projectContainer");

    try {
        const response = await fetch(`${API_URL}/projects`);

        if (!response.ok) {
            throw new Error("Unable to load projects");
        }

        const projects = await response.json();

        container.replaceChildren();

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description || "";

            const technologies = document.createElement("p");
            technologies.textContent =
                "Technologies: " + (project.technologies || "");

            card.append(title, description, technologies);

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.textContent = "Unable to load projects.";
    }
}

loadProjects();