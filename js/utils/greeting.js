const greetingNode = document.querySelector('.js-greeting');
const hour = new Date().getHours();

let greeting = '';
if(hour<12){
    greeting = 'Доброе утро!!!';
}
else if(hour<18){
    greeting = 'Добрый день!!'
}
else{
    greeting = 'Добрый вечер!';
}
greetingNode.innerText = greeting;