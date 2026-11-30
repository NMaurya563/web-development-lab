let abcd = document.querySelector("#abcd");


window.addEventListener("mousemove", function (e) {
    abcd.style.left = e.clientX + "px";
    abcd.style.top = e.clientY + "px";
});