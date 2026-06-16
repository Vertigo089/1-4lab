const valueNode = document.querySelector('.js-value-input');
const currencySelectorNode = document.querySelector('.js-currency-selector');
const output2Node = document.querySelector('.js-output2');
const btn2ResultNode = document.querySelector('.js-btn2-result');

btn2ResultNode.addEventListener('click', function() {
    const rub = Number(valueNode.value);
    const currency = currencySelectorNode.value;
    const result = convert(rub, currency);

    output2Node.innerText = result;
})