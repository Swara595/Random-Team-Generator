let arr = [{ Team: "CSK", Primary: "Yellow", Secondary: "Blue" },
{ Team: "MI", Primary: "Blue", Secondary: "Gold" },
{ Team: "RCB", Primary: "Red", Secondary: "Black" },
{ Team: "KKR", Primary: "Purple", Secondary: "Gold" },
{ Team: "SRH", Primary: "Orange", Secondary: "Black" },
{ Team: "PBKS", Primary: "Pink", Secondary: "Red" },
{ Team: "DC", Primary: "Blue", Secondary: "Red" },
{ Team: "GT", Primary: "Blue", Secondary: "Silver" }
];

let main = document.querySelector("main");
let head = document.querySelector("h1");
let btn = document.querySelector("button");

btn.addEventListener("click", function () {
    let a = Math.floor(Math.random() * arr.length);
    head.innerHTML = arr[a].Team;
    head.style.backgroundColor = arr[a].Secondary;
    main.style.backgroundColor = arr[a].Primary;
});