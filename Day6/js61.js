// document.querySelector("#nav").addEventListener("click", function (e) {
//     alert("clicked");
// });

let ul = document.querySelector("ul");

ul.addEventListener("click", function (dets){
    dets.target.classList.toggle("lt");
})