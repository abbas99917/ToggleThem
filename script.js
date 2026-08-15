const inputEl  = document.querySelector(".input");
let body= document.querySelector("body")


inputEl.checked = false;

updateBody();

function updateBody(){
if(inputEl.checked){
    body.style.backgroundColor = "black";
}else{
    body.style.backgroundColor = "white"
}
};
inputEl.addEventListener("input",()=>{
    updateBody();
    updatLocalStorage();
})

function updatLocalStorage(){
    localStorage.setItem("mode",JSON.stringify(inputEl.checked))
}