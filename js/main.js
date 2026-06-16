import HomePage from './pages/HomePage.js';
import AboutPage from './pages/AboutPage.js';
import SkillsPage from './pages/SkillsPage.js';
import ProjectsPage from './pages/ProjectsPage.js';
import ContactsPage from './pages/ContactsPage.js';
import InteractivePage from './pages/InteractivePage.js';
import GamesPage from './pages/GamesPage.js';

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();

    switch (currentPage) {
        case 'index.html':
            new HomePage().init();
            break;

        case 'about.html':
            new AboutPage().init();
            break;

        case 'skills.html':
            new SkillsPage().init();
            break;

        case 'projects.html':
            new ProjectsPage().init();
            break;

        case 'contacts.html':
            new ContactsPage().init();
            break;

        case 'interactive.html':
            new InteractivePage().init();
            break;

        case 'games.html':
            new GamesPage().init();
            break;
    }
});