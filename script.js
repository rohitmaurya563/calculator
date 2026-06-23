const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");

let history = [];

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{

const expression = display.value;
const result = Function('"use strict";return (' + expression + ')')();

history.unshift(`${expression} = ${result}`);

renderHistory();

display.value = result;

}
catch{
display.value = "Error";
}

}

function scientific(type){

try{

let value = Number(display.value);

switch(type){

case "sin":
display.value = Math.sin(value * Math.PI/180).toFixed(6);
break;

case "cos":
display.value = Math.cos(value * Math.PI/180).toFixed(6);
break;

case "tan":
display.value = Math.tan(value * Math.PI/180).toFixed(6);
break;

case "sqrt":
display.value = Math.sqrt(value).toFixed(6);
break;

case "square":
display.value = Math.pow(value,2);
break;

case "log":
display.value = Math.log10(value).toFixed(6);
break;

}

}
catch{
display.value = "Error";
}

}

function renderHistory(){

historyList.innerHTML = "";

history.slice(0,10).forEach(item=>{

const li = document.createElement("li");
li.textContent = item;
historyList.appendChild(li);

});

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){
themeBtn.textContent="☀️";
}else{
themeBtn.textContent="🌙";
}

});

document.addEventListener("keydown",(e)=>{

if(/[0-9+\-*/.%]/.test(e.key)){
display.value += e.key;
}

if(e.key==="Enter"){
calculate();
}

if(e.key==="Backspace"){
deleteLast();
}

if(e.key==="Escape"){
clearDisplay();
}

});