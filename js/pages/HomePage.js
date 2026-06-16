import BasePage from './BasePage.js';

export default class HomePage extends BasePage {

    init() {
        super.init();

        const visits = parseInt(localStorage.getItem('visits') || '0') + 1;
        localStorage.setItem('visits', visits);

        document.getElementById('visit-count').textContent = visits;

        this.startTime = Date.now();

        const totalTime = parseInt(localStorage.getItem('totalTime') || '0');
        const completedVisits = visits - 1;

        document.getElementById('avg-time').textContent =
            completedVisits > 0 ? Math.round(totalTime / completedVisits) : 0;

        setInterval(() => {
            const currentSessionTime = Math.floor((Date.now() - this.startTime) / 1000);

            document.getElementById('avg-time').textContent =
                completedVisits > 0
                    ? Math.round((totalTime + currentSessionTime) / completedVisits)
                    : currentSessionTime;
        }, 1000);

        window.addEventListener('beforeunload', () => {
            const sessionTime = Math.floor((Date.now() - this.startTime) / 1000);
            const savedTotal = parseInt(localStorage.getItem('totalTime') || '0');
            localStorage.setItem('totalTime', savedTotal + sessionTime);
        });

        const closeBtn = document.getElementById('close-stats');
        const statsWindow = document.getElementById('stats-window');

        if (closeBtn && statsWindow) {
            closeBtn.addEventListener('click', () => statsWindow.style.display = 'none');
        }
    }
}