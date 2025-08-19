let hero = document.querySelector("form")
let input = document.querySelectorAll("input")
let container = document.querySelector(".container")
hero.addEventListener("submit" , function(val){
    val.preventDefault();
    let card = document.createElement("div");
    card.classList.add("card");
    let main = document.createElement("div");
    main.classList.add("main");
    let image = document.createElement("img");
    image.setAttribute("src" , input[0].value)
    let h1 = document.createElement("h1");
    h1.textContent = input[1].value ;
    let h2 = document.createElement("h2");
    h2.textContent = input[2].value ;
    let h3 = document.createElement("h3");
    h3.textContent = input[3].value ;
    let p = document.createElement("p");
    p.textContent = input[4].value ;

    main.appendChild(image);
    card.appendChild(main);
    card.appendChild(h1);
    card.appendChild(h2);
    card.appendChild(h3);
    card.appendChild(p);

    container.appendChild(card);

    input.forEach(function(val){
        if(val.type !== "submit")
        {
            val.value == "";
        }
    })
})

 