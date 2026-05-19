document.addEventListener("DOMContentLoaded", function () {

    let botonTema = document.getElementById("btnTema");

    let temaGuardado = localStorage.getItem("tema");

    if (temaGuardado == "oscuro") {
        document.body.classList.add("tema-oscuro");
    }

    botonTema.onclick = function () {
        document.body.classList.toggle("tema-oscuro");

        if (document.body.classList.contains("tema-oscuro")) {
            localStorage.setItem("tema", "oscuro");
        } else {
            localStorage.setItem("tema", "claro");
        }
    };

    let estudios = [
        {
            nombre: "ESO",
            centro: "IES VALDEHIERRO",
            fecha: "2021 - 2023"
        },
        {
            nombre: "Bachillerato",
            centro: "IES CONSABURUM",
            fecha: "2023 - 2025"
        },
        {
            nombre: "DAM",
            centro: "IES JUAN BOSCO",
            fecha: "2025 - presente"
        }
    ];

    let seccionEstudios = document.getElementById("estudios");

    let listaEstudios = document.createElement("div");
    listaEstudios.className = "lista-estudios";
    seccionEstudios.appendChild(listaEstudios);

    function mostrarEstudios() {
        listaEstudios.innerHTML = "";

        for (let i = 0; i < estudios.length; i++) {
            let caja = document.createElement("div");
            caja.className = "estudio-card";

            caja.innerHTML =
                "<h3>" + estudios[i].nombre + "</h3>" +
                "<p>Centro: " + estudios[i].centro + "</p>" +
                "<p>Fecha: " + estudios[i].fecha + "</p>";

            listaEstudios.appendChild(caja);
        }
    }

    mostrarEstudios();

    let botonAgregar = document.getElementById("btnAgregarEstudio");

    botonAgregar.onclick = function () {
        let nombre = document.getElementById("nombreEstudio").value;
        let centro = document.getElementById("centroEstudio").value;
        let fechaEstudio = document.getElementById("fechaEstudio").value;

        if (nombre == "" || centro == "" || fechaEstudio == "") {
            alert("Rellena todos los campos");
        } else {
            let nuevoEstudio = {
                nombre: nombre,
                centro: centro,
                fecha: fechaEstudio
            };

            estudios.push(nuevoEstudio);

            mostrarEstudios();

            document.getElementById("nombreEstudio").value = "";
            document.getElementById("centroEstudio").value = "";
            document.getElementById("fechaEstudio").value = "";
        }
    };
let usuarioGithub = "FatimaZahraYaagoub";
let listaRepositorios = document.getElementById("listaRepositorios");

fetch("https://api.github.com/users/" + usuarioGithub + "/repos")
    .then(function (respuesta) {
        return respuesta.json();
    })
    .then(function (repositorios) {
        listaRepositorios.innerHTML = "";

        for (let i = 0; i < 5; i++) {
            let repo = document.createElement("div");
            repo.className = "repo-card";

            repo.innerHTML =
                "<h3>" + repositorios[i].name + "</h3>" +
                "<p>" + (repositorios[i].description || "Sin descripción") + "</p>" +
                "<a href='" + repositorios[i].html_url + "' target='_blank'>Ver repositorio</a>";

            listaRepositorios.appendChild(repo);
        }
    })
    .catch(function () {
        listaRepositorios.innerHTML = "<p>No se pudieron cargar los repositorios.</p>";
    });

    let fecha = new Date();
    let anio = fecha.getFullYear();

    document.getElementById("copyright").textContent =
        "© Copyright " + anio + " - Portafolio de Fatima Zahra";

});