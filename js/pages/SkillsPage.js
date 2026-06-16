import BasePage from './BasePage.js';

export default class SkillsPage extends BasePage {

    constructor() {
        super();
        this.skills = [];
    }

    async init() {
        super.init();

        await this.loadSkills();

        this.renderTable(this.skills);
    }

    async loadSkills() {
        const response = await fetch('./js/data/skills.json');
        this.skills = await response.json();
    }

    renderTable(skills) {
        const tableBody = document.querySelector('#skills-table');

        if (!tableBody) return;

        tableBody.innerHTML = skills.map(skill => `
            <tr>
                <td>${skill.name}</td>
                <td>${skill.level}</td>
                <td>${skill.years}</td>
            </tr>
        `).join('');
    }
}