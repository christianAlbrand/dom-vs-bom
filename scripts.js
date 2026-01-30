const ciudades = ["Tijuana", "Culiacan", "Madrid", "Guaymas", "Paris", "Italia", "China", "Japon"]
const lista = document.getElementById("listaCiudades");

function mostrarListas(){
    lista.innerHTML = ""
    
    ciudades.forEach(element => {
        console.log(element)

        const li = document.createElement("li")
        li.textContent = element
        lista.appendChild(li)
        
    });
    
}

function esconderListas(){
    lista.innerHTML = ""
}