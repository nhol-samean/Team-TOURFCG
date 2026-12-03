document.addEventListener("DOMContentLoaded", () => {

    const components = document.querySelectorAll("[data-component]");

    components.forEach(async (element) => {

        const name = element.dataset.component;

        try {
            const response = await fetch(`/components/${name}.html`);

            if (!response.ok) {
                throw new Error(`Cannot load ${name}`);
            }

            const html = await response.text();

            element.innerHTML = html;
            const link = document.createElement("link");

            link.rel = "stylesheet";
            link.href = `/css/${name}.css`;

            document.head.appendChild(link);

        } catch (error) {
            console.error(error);
        }

    });

});