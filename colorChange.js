let buttons = document.querySelectorAll(".button");
let text1 = document.querySelector("h1");
let text2 = document.querySelector("h2");
let body = document.querySelector("body");

buttons.forEach(function(button){
    button.addEventListener("click", function(e){
        if(e.target.id === "grey"){
            body.style.backgroundColor = "grey";
            text1.style.color = "red";
            text2.style.color = "red";
        } else if(e.target.id === "red"){
            body.style.backgroundColor = "red";
             text1.style.color = "blue";
            text2.style.color = "blue";
        } else if(e.target.id === "blue"){
            body.style.backgroundColor = "blue";
             text1.style.color = "yellow";
            text2.style.color = "yellow";
        } else if(e.target.id === "yellow"){
            body.style.backgroundColor = "yellow";
             text1.style.color = "grey";
            text2.style.color = "grey";
        }
    })
});