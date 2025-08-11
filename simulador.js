// Función para cargar historial
function cargarHistorial() {
  const datos = localStorage.getItem("testVocacionalHistorial");
  return datos ? JSON.parse(datos) : [];
}

// Función para guardar un resultado
function guardarResultado(resultado) {
  const historial = cargarHistorial();
  historial.push(resultado);
  localStorage.setItem("testVocacionalHistorial", JSON.stringify(historial));
}

// Función para mostrar historial en HTML
function mostrarHistorial() {
  const lista = document.getElementById("historialResultados");
  if (!lista) return; // Si no existe aún, salir
  lista.innerHTML = "";
  const historial = cargarHistorial();

  if (historial.length === 0) {
    lista.innerHTML = "<li>No hay resultados guardados.</li>";
    return;
  }

  historial.forEach((res, i) => {
    const li = document.createElement("li");
    li.textContent = `${res.fecha} - ${res.nombre}: Social(${res.puntos.social}), Técnico(${res.puntos.tecnico}), Creativo(${res.puntos.creativo})`;
    lista.appendChild(li);
  });
}

// Limpiar historial
function limpiarHistorial() {
  localStorage.removeItem("testVocacionalHistorial");
  mostrarHistorial();
  document.getElementById("resultado").textContent = "";
}

document.getElementById("testForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  if (!nombre) {
    alert("Por favor, ingresa tu nombre.");
    return;
  }

  const interesSocial = Number(this.elements["interesSocial"].value);
  const interesTecnico = Number(this.elements["interesTecnico"].value);
  const interesCreativo = Number(this.elements["interesCreativo"].value);

  if ([interesSocial, interesTecnico, interesCreativo].some(val => isNaN(val))) {
    alert("Por favor, responde todas las preguntas.");
    return;
  }

  const carrerasSocial = ["Psicología", "Trabajo Social", "Medicina", "Docencia"];
  const carrerasTecnico = ["Ingeniería", "Programación", "Arquitectura", "Diseño Industrial"];
  const carrerasCreativo = ["Diseño Gráfico", "Comunicación", "Cine", "Publicidad", "Bellas Artes"];

  const puntos = {
    social: interesSocial,
    tecnico: interesTecnico,
    creativo: interesCreativo,
  };

  let recomendadas = [];
  if (puntos.social >= 2) recomendadas = recomendadas.concat(carrerasSocial);
  if (puntos.tecnico >= 2) recomendadas = recomendadas.concat(carrerasTecnico);
  if (puntos.creativo >= 2) recomendadas = recomendadas.concat(carrerasCreativo);

  const maxPuntaje = Math.max(...Object.values(puntos));
  const perfilesDominantes = Object.entries(puntos)
    .filter(([_, val]) => val === maxPuntaje)
    .map(([key]) => key);

  let feedback = "";
  perfilesDominantes.forEach(perfil => {
    if (perfil === "social") {
      feedback +=
        "\n🌟 Perfil Social:\nEres una persona empática y orientada al bienestar de los demás. Te destacás en trabajos colaborativos y te interesa ayudar. Las carreras en salud, educación y servicios sociales son ideales para vos.\n";
    }
    if (perfil === "tecnico") {
      feedback +=
        "\n⚙️ Perfil Técnico:\nDisfrutás de la lógica, la resolución de problemas y el trabajo con tecnología o sistemas. Carreras en ingeniería, programación y arquitectura pueden ser lo tuyo.\n";
    }
    if (perfil === "creativo") {
      feedback +=
        "\n🎨 Perfil Creativo:\nTenés una gran imaginación y disfrutas crear, innovar y expresarte artísticamente. Carreras en diseño, comunicación, cine y publicidad se ajustan a vos.\n";
    }
  });

  let mensajeFinal = "";
  if (recomendadas.length === 0) {
    mensajeFinal = `${nombre}, no seleccionaste preferencias claras. Podrías explorar distintas áreas hasta encontrar lo que te motive.`;
  } else {
    mensajeFinal = `${nombre}, según tus respuestas, te sugerimos estas carreras:\n\n- ${recomendadas.join(
      "\n- "
    )}\n${feedback}`;
  }

  document.getElementById("resultado").textContent = mensajeFinal;

  // Guardar resultado con fecha actual
  guardarResultado({
    nombre,
    puntos,
    fecha: new Date().toLocaleString(),
  });

  mostrarHistorial();
});

// Crear lista para historial en HTML y botón limpiar
window.addEventListener("DOMContentLoaded", () => {
  // Crear contenedor historial
  const historialContainer = document.createElement("section");
  historialContainer.classList.add("historial");
  historialContainer.innerHTML = "<h2>Historial de Resultados</h2><ul id='historialResultados'></ul>";

  // Agregar al contenedor principal
  document.querySelector(".container").appendChild(historialContainer);

  // Crear botón limpiar
  const btnLimpiar = document.createElement("button");
  btnLimpiar.textContent = "Limpiar Historial";
  btnLimpiar.style.marginTop = "15px";
  btnLimpiar.style.padding = "10px 20px";
  btnLimpiar.style.fontSize = "1rem";
  btnLimpiar.style.cursor = "pointer";
  btnLimpiar.style.backgroundColor = "#b33939";
  btnLimpiar.style.color = "white";
  btnLimpiar.style.border = "none";
  btnLimpiar.style.borderRadius = "8px";

  // Agregar botón debajo del historial
  historialContainer.appendChild(btnLimpiar);

  btnLimpiar.addEventListener("click", () => {
    if (confirm("¿Querés borrar todo el historial?")) {
      limpiarHistorial();
    }
  });

  mostrarHistorial();
});
