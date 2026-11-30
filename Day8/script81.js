let count = 10;

let intervalId = setInterval(function () {
    console.log(count);
    count--;
    if (count <= 0) {
        clearInterval(intervalId);
    }
}, 1000);