let form = document.querySelector("form");
let input = document.querySelectorAll("input");
let cards = document.querySelector("#cards");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let card =  document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img");
    img.setAttribute("src", input[0].value || "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=300&q=80");
    img.setAttribute("alt", input[1].value || "Profile photo");

    let h3 = document.createElement("h3");
    h3.textContent = input[1].value;
    let h5 = document.createElement("h5");
    h5.textContent = input[2].value;
    let p = document.createElement("p");
    p.textContent = input[3].value;

    profile.appendChild(img);
    card.appendChild(profile);

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    cards.appendChild(card);

    input.forEach(function (inp) {
        if (inp.type !== "submit") {
            inp.value = "";
        }
    });
});