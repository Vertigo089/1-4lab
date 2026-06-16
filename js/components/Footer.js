export default class Footer {

    constructor(containerId) {
        this.container =
            document.getElementById(containerId);
    }

    init() {

        if (!this.container) return;

        this.container.innerHTML = `
            <footer>
                <p>© Азарова2026 </p>
            </footer>
        `;
    }
}