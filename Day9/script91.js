function createElement(config) {
    return function (str) {
        let div = document.createElement("div");
        div.textContent = str;
        return div;
        
    };
}

let toaster = createToaster({
    positionX: "right",
    positionY: "top",
    theme: "dark",
    duration: 3000,
});
toaster("Hello, this is a toast message!");