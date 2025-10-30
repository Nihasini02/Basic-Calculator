
let calci=()=>{
    let result=document.getElementById("res")
    // let form=document.querySelector("form")
    let num1value=Number(document.getElementById("num1").value)
    let num2value=Number(document.getElementById("num2").value)
    let operation=document.querySelector("select").value
    let res=0
    if(operation == "Add(+)"){
          res = num1value+num2value
    }
    else  if(operation == "Minus(-)"){
          res = num1value-num2value
    }
    else  if(operation == "Multiply(*)"){
          res = num1value*num2value
    }
    else{
           res = num1value/num2value
    }
    result.innerText="Result:" + res  
    
}
let reset1=()=>{
    let result=document.getElementById("res")
    result.innerText="Result:"
}