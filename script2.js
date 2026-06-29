const display = document.getElementById("display");
function appendValue(value){
    display.value += value;
}

function allClear(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try{
        const expression = display.value;
        const result = eval(expression);
        console.log(`${expression} = ${result}`);
        display.value = result;
    }
    catch{

        display.value = "Error";
    }
}

document.addEventListener("keydown",(e)=>{
    const key = e.key;
    if(
        (key >= "0" && key <= "9") ||
        ["+","-","*","/",".","%"].includes(key)
    ){
        display.value += key;
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }
    if(key === "Escape"){
        allClear();
    }
});