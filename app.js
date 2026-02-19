const input = document.querySelector("input");
const button = document.querySelector("button");
const toSelect = document.querySelector("#toSelect");
const fromSelect = document.querySelector("#fromSelect");
let toFlag = document.querySelector("#toFlag");
let fromFlag = document.querySelector("#fromFlag");
let msg = document.querySelector(".msg")

const API_KEY = "be347b5d45b8a47ac2373223"
let request_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

const setOptions = () => {
fromSelect.innerHTML = "<option value='' selected disabled>Select a country</option>";
toSelect.innerHTML = "<option value='' selected disabled>Select a country</option>";
for(let object of countries){
    fromSelect.innerHTML+= `<option value='${object.currency}:${object.code}'>${object.name}</option>`;
    toSelect.innerHTML+= `<option value='${object.currency}:${object.code}'>${object.name}</option>`;
}
}
setOptions()

const changeFlag = (flagType) => {
try{
let code = flagType == "to"?toSelect.value.split(":")[1]:fromSelect.value.split(":")[1];
let flagLink = `https://flagsapi.com/${code}/flat/64.png`;
if(flagType == "to") { 
    toFlag.style.display = "inline"
    toFlag.src = flagLink
}
else {
    fromFlag.style.display = "inline"
    fromFlag.src = flagLink
}
}
catch(err){
    console.log(err)
}
}
toSelect.addEventListener("change",()=>{
changeFlag("to")
});
fromSelect.addEventListener("change",()=>{
changeFlag("from")
});

const showInUI = (rate) => {
msg.innerText = `${input.value}${fromSelect.value.split(":")[0]} = ${(rate*(parseFloat(input.value))).toFixed(2)}${toSelect.value.split(":")[0]}`
}

const getResponse = async () => {
if(!input.value || !fromSelect.value || !toSelect.value){
    msg.innerText = "Please fill all fields!";
    return;
}
try{
    const requestOptions = {
  method: "GET",
  redirect: "follow"
};
let response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromSelect.value.split(":")[0]}`, requestOptions)
 response = await response.json();
 let toValue = toSelect.value.split(":")[0]
 showInUI(response.conversion_rates[`${toValue}`])
}
catch(err){
    msg.innerText = "Server Error! API fetch failed!"
}
}
button.addEventListener("click",getResponse)