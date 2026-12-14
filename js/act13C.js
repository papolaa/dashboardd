//Actividad: Semáforo de tráfico

//Función
function comprobarColor() {

    //Variables
    let color = document.getElementById("color").value.toLowerCase().trim();
    let resultado = document.getElementById("resultado");

    //Comprobar lo que el alumno ha enviado
    if (color === "rojo") {
        resultado.textContent = "No puedes pasar 🚫";
    }
    else if (color === "amarillo") {
        resultado.textContent = "Precaución ⚠️";
    }
    else if (color === "verde") {
        resultado.textContent = "Adelante ✅";
    }
    else {
        resultado.textContent = "Error: color no válido ❌";
    }

}