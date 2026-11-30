function isLegalAge(age){
    if(age >=18){
        console.log("You are allowed")

    } else {
        console.log("You are not allowed")
    }
}

isLegalAge(17)
isLegalAge(19)

// let abcd = document.getElementById("abcd");
// let abcd = document.getElementsByClassName("abcd");
// let abcd =  document.querySelector("h1");
// let abcd =  document.querySelector("h1");

let h1 =  document.querySelector("h1");
// h1.textContent = "Hello World";
// h1.innerHTML = "<i>Hello World</i>";
let a = document.querySelector("a");
// a.href = "https://www.google.com";

a.setAttribute("href", "https://www.google.com");
console.dir(a)

console.dir(h1)

let img = document.querySelector("img");
img.setAttribute("src","https://plus.unsplash.com/premium_photo-1719297388945-76b5b5a42d43?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

a.removeAttribute("href");
console.log(a.getAttribute("href"));


let h2 = document.createElement("h1");
h2.textContent = "Hello World";
document.querySelector("div").appendChild(h2);


// JS se CSS Badalana  

// h1.style.color = "red";
// h1.style.backgroundColor = "yellow";
// h1.style.fontFamily = "italic";

h1.classList.add("hulu");
