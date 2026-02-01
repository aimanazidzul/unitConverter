/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const lengthEl=document.getElementById("length-el")
const volumeEl=document.getElementById("volume-el")
const massEl=document.getElementById("mass-el")



function convertAll(){
    convertLength()
    convertVolume()
    convertMass()  
}

function convertLength(){
    const inputEl=document.getElementById("input-el")
    const inputValue=inputEl.value
    
    let feet=inputValue*3.281
    let meter=inputValue/3.281
    lengthEl.innerHTML=`${inputValue} meters = ${feet.toFixed(3)} feet | ${inputValue} feet = ${meter.toFixed(3)} meters`
}

function convertVolume(){
    const inputEl=document.getElementById("input-el")
    const inputValue=inputEl.value
    
    let gallon=inputValue*0.264
    let liter=inputValue/0.264
    volumeEl.innerHTML=`${inputValue} liters = ${gallon.toFixed(3)} gallons | ${inputValue} gallons = ${liter.toFixed(3)} liters`
}

function convertMass(){
    const inputEl=document.getElementById("input-el")
    const inputValue=inputEl.value
    
    let pound=inputValue*2.204
    let kilogram=inputValue/2.204
    massEl.innerHTML=`${inputValue} kilograms = ${pound.toFixed(3)} pounds | ${inputValue} pounds= ${kilogram.toFixed(3)} kilograms`
}

const convertBtn=document.getElementById("convert-btn")
convertBtn.addEventListener("click",convertAll)