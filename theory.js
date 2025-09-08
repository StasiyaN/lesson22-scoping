// глобальная область видимости
const globalVariable = 'I am global';

const showGlobal = () => {
    const globalVariable = 'I\'ve changed';
    console.log(globalVariable);
}
showGlobal();

//локальная область видимости = функция
function showLocalVar() {
    const localVar = 'I am local';
    console.log(localVar);
}
showLocalVar();
//console.log(localVar); - ReferenceError: localVariable is not defined - localVariable не определена

//блочная область видимости
if (true) {
// объявялем переменную ВНУТРИ блока, то есть в блочной области видимости
    const blockVariable = "I'm inside a block";
    console.log(blockVariable); // "I'm inside a block"
}

// переменная не доступна ВНЕ блока
//console.log(blockVariable); // ReferenceError: blockVariable is not defined - blockVar не определена

//Вложенные области видимости
const globalVariable = "I'm global";

function outerFunction() {
    const outerVariable = "I'm outer";
    function innerFunction() {
        const innerVariable = "I'm inner";
        console.log(globalVariable);
        console.log(outerVariable);
        console.log(innerVariable);
    }
// innerFunction имеет доступ к переменным, объявленным в outerFunction
    innerFunction();
}

outerFunction();
// "I'm global"
// "I'm outer"
// "I'm inner"