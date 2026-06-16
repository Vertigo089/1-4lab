import BasePage from './BasePage.js';

export default class InteractivePage extends BasePage {

    constructor() {
        super();
    }

    init() {
        super.init();

        this.initCalculator();
        this.initConverter();
    }

    initCalculator() {
        console.log('Calculator initialized');
    }

    initConverter() {
        console.log('Converter initialized');
    }

}