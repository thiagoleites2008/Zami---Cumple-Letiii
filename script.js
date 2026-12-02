const cartas = {
    1: {
        texto: "",
        foto: "foto1.jpg"
    },
    2: {
        texto: `Para: Letii
De: Lore

Muy feliz cumpleaños Leti amiga, sos una gran persona, gracias por compartir este año conmigo, espero que el próximo año sigamos todos unidos 🫶🏻 te quiero mucho, que tengas una larga vida, llena de felicidad, abundancia y salud.

Con mucho cariño tu amiga lore 🤗✨`,
        foto: ""
    },
    3: {
        texto: `De: Agus
Para: Leti

Letii primero que nada te deseo que pases un re cumpleaños, que te goces como vos sabes y lo disfrutes porque lo tenés merecido. Vos sabes que al firme contigo porque sos una re persona, se te aprecia un viaje hermanita gracias por estar siempre.💪❤️`,
        foto: ""
    },
    4: {
        texto: "",
        foto: "foto2.jpg"
    },
    5: {
        texto: "",
        foto: "foto3.jpg"
    },
    6: {
        texto: `Para: Leti
De: Alis

Bueno cómo empezar esto sinceramente no soy de expresarme mucho así pero hoy es un día especial un 3 de diciembre el día de tu cumpleaños, una vuelta más al sol y otros 365 días que no todos fueron de felicidad pero siempre supiste superar los malos días y ponerte positiva cerrar etapas y seguir adelante.

Muchas gracias por dejarme ser parte de tu vida y de darme la oportunidad de ser tu amiga por darte el tiempo de escucharme, aconsejarme y estar siempre para mí en todo momento. Gracias por ser la amiga y compañera q sos nunca cambies esa hermosa personalidad q tanto q caracteriza (extrovertida, divertida, positiva, compresiva y más) te amo demasiado espero q pases hermoso en tu día y disfrútalo a lo grande como te lo mereces❤️.`,
        foto: ""
    },
    7: {
        texto: `De: Romi
Para: Leti

Leti: sabes que te quiero y aprecio mucho aun que no lo diga tanto, aprovecho a decírtelo ahora: empezando por lo buena compañera y amiga que sos que si a alguna nos pasa algo, vos con todos tus mambos que tenes  te haces el rato o la tarde para que podamos hablar y eso te hace una muy bonita persona

Te mereces todas las cosas buenas que te pasen y mas, por eso hoy te deseo un muy feliz cumpleaños y deseo que podamos seguir creando esos bellos momentos  que al recordarlos me hacen sonreír.

Te quiero mucho yo Romi`,
        foto: "foto8.jpeg"
    },
    8: {
        texto: `De: Zami
Para: Leti

Feliz cumple letii, primero que nada aclaro que no soy buena con las palabras, pero te quiero agradecer por todo lo que haz hecho por mi y por todas, sos una persona increíble, humilde, compañera y generosa, y teniendo en cuenta que haz tenido una vida difícil, es un logro enorme que seas una persona así.

Yo sé perfectamente que nada te cayó de arriba, todo lo que sos y lo que tenes te lo ganaste, te esforzaste e hiciste todo lo que pudiste hasta conseguirlo, así que sentiste orgullosa y merecedora.

Me alegra que nuestros caminos hayan coincidido, y espero que podamos seguir transitandolos juntas.

Estoy para lo que necesites, siempre vas a poder contar conmigo.

Deseo de corazón que seas feliz.

Att: Zami ♡.`,
        foto: ""
    },
    9: {
        texto: "",
        foto: "foto4.jpg"
    },
    10: {
        texto: "",
        foto: "foto5.jpg"
    },
    11: {
        texto: "",
        foto: "foto9.png"
    },
    12: {
        texto: "",
        foto: "foto6.jpg"
    },
    13: {
        texto: "",
        foto: "foto7.jpg"
    }
};

const cartaVacia = {
    texto: "Esta carta todavía está vacía 💌",
    foto: null
};

/* ============================================
   2) FORMA DEL CORAZÓN (1 = carta, 0 = vacío)
   ============================================ */
const forma = [
    [1, 1, 0, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0]
];

const corazon = document.getElementById("corazon");
const modal = document.getElementById("modal");
const modalTexto = document.getElementById("modal-texto");
const modalFoto = document.getElementById("modal-foto");
const lluvia = document.getElementById("lluvia");

/* Construir el corazón */
let numero = 0;
forma.forEach(fila => {
    fila.forEach(celda => {
        if (celda === 0) {
            const hueco = document.createElement("div");
            hueco.className = "celda-vacia";
            corazon.appendChild(hueco);
        } else {
            numero++;
            const id = numero;
            const boton = document.createElement("button");
            boton.className = "carta";
            boton.textContent = "♥";
            boton.setAttribute("aria-label", "Abrir carta " + id);
            boton.addEventListener("click", () => abrirCarta(id));
            corazon.appendChild(boton);
        }
    });
});

/* Abrir / cerrar */
function abrirCarta(id) {
    const datos = cartas[id] || cartaVacia;

    modalTexto.textContent = datos.texto;

    if (datos.foto) {
        modalFoto.src = datos.foto;
        modalFoto.hidden = false;
    } else {
        modalFoto.hidden = true;
        modalFoto.removeAttribute("src");
    }

    modal.classList.add("abierto");
    modal.setAttribute("aria-hidden", "false");
    lloverCorazones();
}

function cerrarCarta() {
    modal.classList.remove("abierto");
    modal.setAttribute("aria-hidden", "true");
}

document.getElementById("cerrar").addEventListener("click", cerrarCarta);
modal.addEventListener("click", e => {
    if (e.target === modal) cerrarCarta();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") cerrarCarta();
});

/* Lluvia de corazones */
function lloverCorazones() {
    const cantidad = 40;
    const simbolos = ["♥", "💗", "💖", "🤍", "💕"];

    for (let i = 0; i < cantidad; i++) {
        const gota = document.createElement("span");
        gota.className = "gota";
        gota.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        gota.style.left = Math.random() * 100 + "vw";
        gota.style.fontSize = 14 + Math.random() * 26 + "px";
        gota.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
        gota.style.animationDelay = Math.random() * 1.2 + "s";
        lluvia.appendChild(gota);

        gota.addEventListener("animationend", () => gota.remove());
    }
}