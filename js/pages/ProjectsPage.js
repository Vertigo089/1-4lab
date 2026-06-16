import BasePage from './BasePage.js';
import { projects } from '../data/projects.js';

export default class ProjectsPage extends BasePage {

    constructor() {
        super();
        this.projects = projects;
    }

    init() {
        super.init();

        this.container = document.querySelector('.grid');

        this.renderProjects(this.projects);

        this.setupSearch();
    }

    renderProjects(projectsList) {

        if (!this.container) return;

        this.container.innerHTML = projectsList.map(project => `
            <article class="project-card">
                <img src="${project.image}" alt="${project.title}">
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <p>${project.technologies.join(', ')}</p>
            </article>
        `).join('');
    }

    setupSearch() {

        const searchInput = document.querySelector('#project-search');
        const message = document.querySelector('#search-message');

        if (!searchInput) return;

        searchInput.addEventListener('input', event => {

            const searchText = event.target.value.toLowerCase().trim();

            if (searchText === '') {

                if (message) message.textContent = '';

                this.renderProjects(this.projects);

                return;
            }

            const filteredProjects = this.projects.filter(project =>
                project.title.toLowerCase().includes(searchText)
            );

            if (message) {
                message.textContent =
                    filteredProjects.length === 0
                        ? 'Проект с таким названием не найден'
                        : '';
            }

            this.renderProjects(filteredProjects);
        });
    }
}