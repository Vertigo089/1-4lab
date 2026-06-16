const rates = {
    usd:0.014,
    kzt:6.52
};
function convert(rub, currency){
    if (!rates[currency]){
        return null;
    }

    return rub*rates[currency];
}