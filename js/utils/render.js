export function renderProjects(container, projects) {
    container.innerHTML = projects
        .map(project => `
            <article class="project-card">
                <img src="${project.image}" alt="${project.title}">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
            </article>
        `)
        .join('');
}