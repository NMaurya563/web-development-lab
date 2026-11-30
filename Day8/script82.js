let count = 0;
let seconds = 5;
let progressBar = document.querySelector(".progress-fill");
let downloadButton = document.querySelector("#downloadBtn");
let percent = document.querySelector(".percent");

let interval = setInterval(
    function () {
        if (count <= 99) {
            count++;
            progressBar.style.width = `${count}%`;
            percent.textContent = `${count}%`;
        } else{
            downloadButton.textContent = "Download Complete";
            clearInterval(interval);
        }
    }, (seconds * 1000) / 100);