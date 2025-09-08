//1. Напиши функцию, которая создает локальную переменную и выводит её значение.
// Попробуй получить доступ к этой переменной вне функции и объясни, что произошло;
function myFunction() {
    const result = 5*2;
    //console.log(result);
    return result;
}
myFunction();
//console.log(result); - ошибка result is not defined потому что локальная переменная живет только внутри функции

//2. Создай блок с условием и объяви переменную внутри него.
// Попробуй получить доступ к этой переменной вне блока и объясни результат;

if (true) {
    const isOnline = 'I am online';
}
//console.log(isOnline); ошибка так же как и в локальной области видимости блочные функции не видны вне {}

//3. Изучи, что такое hoisting в JavaScript и расскажи своими словами,
// что это такое и какие проблемы с ним связаны.
// Приведи примеры :)
// hoisting - когда пытаешься вызвать функцию или вывести переменную до ее объявления
//с функциями если это объявление функции то это работает начинка функции поднмается с expression или стрелочными функциями
//это работать не будет
//проблема была с var потому что при вызове что то поднималось но в итоге что внутри нельзя было посмотреть

//var
console.log(variableVar);//undefined что то всплыло но не то что надо
var variableVar = 'I am var';
console.log(variableVar);

//let
//console.log(variableLet);//error - Cannot access 'variableLet' before initialization
let variableLet = 'I am let';
console.log(variableLet);

//const
//console.log(variableConst); Cannot access 'variableConst' before initialization
const variableConst = 'I am const';
console.log(variableConst);

//functions

sayHello(); // всплывает
function sayHello() {
    console.log('Hello user');
}

//sayHi(); Cannot access 'sayHi' before initialization - не всплывает
const sayHi = function () {
    console.log('Hi');
}
sayHi();