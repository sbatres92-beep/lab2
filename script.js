function colorAleatorio() {
    const colores = ["#38bdf8", "#22c55e", "#facc15", "#f87171", "#a855f7", "#fb923c"];
    return colores[Math.floor(Math.random() * colores.length)];
}

// 1️⃣ EVENTO ANIMADO
document.getElementById("caja1").addEventListener("click", function () {
    this.style.backgroundColor = colorAleatorio();
    this.innerText = "¡Evento Animado!";
});

// 2️⃣ DOBLE CLICK
document.getElementById("caja2").addEventListener("dblclick", function () {
    this.style.backgroundColor = colorAleatorio();
    this.innerText = "¡Doble Click!";
});

// 3️⃣ MOUSE OVER
document.getElementById("caja3").addEventListener("mouseover", function () {
    this.style.backgroundColor = colorAleatorio();
    this.innerText = "Mouse encima 😎";
});

// 4️⃣ MOUSE OUT
document.getElementById("caja4").addEventListener("mouseout", function () {
    this.style.backgroundColor = colorAleatorio();
    this.innerText = "Mouse salió";
});

// 5️⃣ KEYDOWN
let contador = 0;
document.addEventListener("keydown", function () {
    contador++;
    document.getElementById("caja5").innerText = "Teclas: " + contador;
});

// 6️⃣ KEYUP
document.addEventListener("keyup", function (e) {
    document.getElementById("caja6").innerText = "Soltaste: " + e.key;
});

// 7️⃣ FOCUS
document.getElementById("caja7").addEventListener("click", function () {
    this.innerHTML = '<input type="text" id="campo" placeholder="Escribe...">';
    document.getElementById("campo").focus();
});

// 8️⃣ CHANGE
document.getElementById("caja8").addEventListener("click", function () {

    if (!document.getElementById("opciones")) {

        this.innerHTML = `
            <select id="opciones">
                <option value="">Selecciona color</option>
                <option value="azul">Azul</option>
                <option value="verde">Verde</option>
            </select>
        `;

        const select = document.getElementById("opciones");

        select.addEventListener("click", function (event) {
            event.stopPropagation();
        });

        select.addEventListener("change", function () {
            if (this.value === "azul") {
                document.body.style.backgroundColor = "#1e3a8a";
            } else if (this.value === "verde") {
                document.body.style.backgroundColor = "#065f46";
            }
        });
    }
});

// BOTÓN MOSTRAR IMAGEN
document.getElementById("btnMostrar").addEventListener("click", function () {
    const contenedor = document.getElementById("resultadoImagen");

    contenedor.innerHTML = `
        <h2>HOLAA</h2>
        <img src="img.png" alt="Samuel sentado">
    `;
});
