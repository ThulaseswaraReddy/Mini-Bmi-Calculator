
const cal=document.getElementById('btn')
const result=document.getElementById('result')
const reset=document.getElementById('reset')
cal.addEventListener("click",function(){
const name=document.getElementById('name').value
const height=document.getElementById('height').value
const weight=document.getElementById('weight').value
let heightValue=height/100
let bmi=weight/(heightValue*heightValue)
    if (bmi>25){
        result.textContent=`${name.toUpperCase()}, you are overweight`
    }
    else if(bmi<19){
        result.textContent=`${name.toUpperCase()}, you are thin`
    }
    else{
        result.textContent=`${name.toUpperCase()}, you are normal`
        }
    })
    reset.addEventListener('click',function(){
    document.getElementById('name').value=""
    document.getElementById('height').value=" "
    document.getElementById('weight').value=" "
    result.textContent=" "
})