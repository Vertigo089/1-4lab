import BasePage from './BasePage.js';

export default class GamesPage extends BasePage {

    constructor() {
        super();
        this.games = [];
    }

    async init() {
        super.init();

        await this.loadGames();

        this.renderTable(this.games);

        this.setupSearch();
        this.setupSort();
    }

    async loadGames() {
        const response = await fetch('https://www.freetogame.com/api/games');
        this.games = await response.json();
    }

    renderTable(games) {
        const table = document.querySelector('#games-table');

        if (!table) return;

        if (games.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="4" class="not-found">
                        Ничего не найдено
                    </td>
                </tr>
            `;
            return;
        }

        table.innerHTML = games.map(game => `
            <tr>
                <td>${game.title}</td>
                <td>${game.genre}</td>
                <td>${game.platform}</td>
                <td>${game.publisher}</td>
            </tr>
        `).join('');
    }

    setupSearch() {
        const input = document.querySelector('#game-search');
        const select = document.querySelector('#game-sort');

        input.addEventListener('input', () => {
            const text = input.value.toLowerCase().trim();

            const filtered = this.games.filter(game =>
                game[select.value].toLowerCase().startsWith(text)
            );

            this.renderTable(filtered);
        });
    }

    setupSort() {
        const select = document.querySelector('#game-sort');

        select.addEventListener('change', () => {
            const sorted = [...this.games];

            sorted.sort((a, b) =>
                a[select.value].localeCompare(b[select.value])
            );

            this.renderTable(sorted);
        });
    }
}