const defaultDataBtn = document.getElementById("defaultDataBtn");
const manualForm = document.getElementById("manualForm");
const predictionDiv = document.getElementById("prediction");
const planetCanvas = document.getElementById("planetCanvas");
const planetVisualization = document.getElementById("planet-visualization");

// Función simulada de predicción
function predict(data) {
    // Aquí iría tu modelo de IA, por ahora es aleatorio
    return Math.random() > 0.5 ? "¡Es un exoplaneta!" : "No es un exoplaneta";
}

// Función para dibujar un planeta
function drawPlanet() {
    const ctx = planetCanvas.getContext("2d");
    ctx.clearRect(0, 0, planetCanvas.width, planetCanvas.height);

    const radius = 80;
    const centerX = planetCanvas.width / 2;
    const centerY = planetCanvas.height / 2;

    const gradient = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, radius);
    gradient.addColorStop(0, "#ffd700");
    gradient.addColorStop(1, "#ff8c00");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fill();
}

// Botón de datos predeterminados
defaultDataBtn.addEventListener("click", () => {
    const result = predict({radius: 1, mass: 1, period: 365});
    predictionDiv.textContent = result;
    if(result.includes("exoplaneta")) {
        planetVisualization.classList.remove("hidden");
        drawPlanet();
    } else {
        planetVisualization.classList.add("hidden");
    }
});

// Formulario manual
manualForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
        radius: parseFloat(document.getElementById("radius").value),
        mass: parseFloat(document.getElementById("mass").value),
        period: parseFloat(document.getElementById("period").value)
    };
    const result = predict(data);
    predictionDiv.textContent = result;
    if(result.includes("exoplaneta")) {
        planetVisualization.classList.remove("hidden");
        drawPlanet();
    } else {
        planetVisualization.classList.add("hidden");
    }
});

// CSV upload (simulación)
document.getElementById("csvUpload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if(file) {
        predictionDiv.textContent = "CSV cargado. Procesando predicción...";
        // Aquí podrías leer el CSV y enviar los datos a la IA
        setTimeout(() => {
            const result = predict({});
            predictionDiv.textContent = result;
            if(result.includes("exoplaneta")) {
                planetVisualization.classList.remove("hidden");
                drawPlanet();
            } else {
                planetVisualization.classList.add("hidden");
            }
        }, 1000);
    }
});

document.getElementById("navigateButton").addEventListener("click", function() {
    window.location.href = "subir_CSV.html";
});
