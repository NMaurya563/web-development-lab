let p  = document.querySelector("p");
p.addEventListener("click", function() {
    p.style.color = "green";}
)
p.addEventListener("dblclick", function(){
    p.style.color = "red";
}) 

let input = document.querySelector("input");
// function logInput(){
//     console.log("typed");
// }
// input.addEventListener("input", logInput);

// input.addEventListener("input", function() {
//     console.log("typed");
// })

function inp (dets) {
    if (dets.data !== null ){
        console.log(dets.data);

    }
}
input.addEventListener("input", inp);

let sel = document.querySelector("select");
let device = document.querySelector("#device");

sel.addEventListener("change", function(dets){
    device.textContent = dets.target.value + " Device selected ";
});
