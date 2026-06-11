let inp = document.querySelector(".inp");
let addBtn = document.querySelector(".add");
let ul = document.querySelector("ul");
let undo = document.querySelector(".undo");

addBtn.addEventListener("click",()=>{
    let item = document.createElement("li");
    item.innerText = inp.value;
    item.classList.add("list")
    ul.appendChild(item);

    let delBtn = document.createElement("button");
    delBtn.innerText = "Remove";
    delBtn.classList.add("del")
    item.appendChild(delBtn);

    inp.value = " ";
});


ul.addEventListener("click",(event)=>{
    if(event.target.nodeName == "BUTTON"){
        event.target.parentElement.remove();
    }

});

undo.addEventListener("click",()=>{
    
});