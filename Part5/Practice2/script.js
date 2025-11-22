// 1.
let btn = document.createElement("button");
btn.innerHTML = "<i>ClickMe!</i>";
btn.style.background = "red";
btn.style.color = "white"

let bdy = document.querySelector("body");
bdy.prepend(btn);


// 2.
let para = document.querySelector("p");
para.classList.add("newClass")
