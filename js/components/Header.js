export default class Header {

    constructor(containerId) {
        this.container =
            document.getElementById(containerId);
    }

    init() {

        if (!this.container) return;

        const currentPage =
            window.location.pathname.split('/').pop();

        this.container.innerHTML = `
            <header>
                <div class="burger" id="burger">
                    ☰
                </div>

                <nav id="menu">
                    <a href="index.html"
                       class="${currentPage === 'index.html' ? 'active' : ''}">
                       Главная
                    </a>

                    <a href="about.html"
                       class="${currentPage === 'about.html' ? 'active' : ''}">
                       Обо мне
                    </a>

                    <a href="skills.html"
                       class="${currentPage === 'skills.html' ? 'active' : ''}">
                       Навыки
                    </a>

                    <a href="projects.html"
                       class="${currentPage === 'projects.html' ? 'active' : ''}">
                       Проекты
                    </a>

                    <a href="contacts.html"
                       class="${currentPage === 'contacts.html' ? 'active' : ''}">
                       Контакты
                    </a>
                    <a href="interactive.html" class="${currentPage === 'interactive.html' ? 'active' : ''}">
                    Интерактив
                    </a>
                    <a href="games.html"class="${currentPage === 'games.html' ? 'active' : ''}">
                    API
                    </a>
                </nav>
            </header>
        `;

        const burger =
            document.getElementById('burger');

        const menu =
            document.getElementById('menu');

        burger.addEventListener('click', () => {
            menu.classList.toggle('open');
        });
    }
}