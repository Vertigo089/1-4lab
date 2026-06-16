import Header from '../components/Header.js';
import Footer from '../components/Footer.js';

export default class BasePage {
    constructor() {
        this.header = new Header('header-container');
        this.footer = new Footer('footer-container');
    }

    init() {
        this.header.init();
        this.footer.init();
    }
}