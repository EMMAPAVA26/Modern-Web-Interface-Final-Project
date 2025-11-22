const servicios = document.getElementById("serviciosLink")
//Aqui vamos utilizar el elemento mouseover que se activa cuando el cursor  entra al elemento 

servicios.addEventListener("mouseover", () => {
    servicios.classList.add("animarLink");
});

servicios.addEventListener("mouseout", () => {
    servicios.classList.remove("animarLink");
});
