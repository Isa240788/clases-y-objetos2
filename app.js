'use strict';

// ===============================
// Array para guardar perritos
// ===============================
const catalogoPerritos = [];

// ===============================
// Clase Perro
// ===============================
class Perro {
  constructor(nombre, raza, edad, color, tamaño) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
    this.color = color;
    this.tamaño = tamaño;
  }

  mostrarAtributos() {
    Swal.fire({
      title: `<strong>Información de ${this.nombre}</strong>`,
      html: `
        <p><strong>Raza:</strong> ${this.raza}</p>
        <p><strong>Edad:</strong> ${this.edad} años</p>
        <p><strong>Color:</strong> ${this.color}</p>
        <p><strong>Tamaño:</strong> ${this.tamaño}</p>
      `,
      confirmButtonText: '¡Guau!'
    }).then(() => this.ladrar());
  }

  ladrar() {
    Swal.fire({
      title: '🐕 ¡Ladrido!',
      text: `${this.nombre} dice: ¡Guau guau!`,
      icon: 'success',
      confirmButtonText: 'Aceptar'
    });
  }
}

// ===============================
// Eventos
// ===============================
document.getElementById("btnCrear")
  .addEventListener("click", pedirDatosPerrito);

// ===============================
// Funciones SweetAlert reutilizables
// ===============================
async function pedirTexto(titulo, errorMsg) {
  const { value } = await Swal.fire({
    title: titulo,
    input: 'text',
    inputValidator: (v) => {
      if (!v || !v.trim() || !isNaN(v)) return errorMsg;
    }
  });
  return value;
}

async function pedirNumero(titulo, errorMsg) {
  const { value } = await Swal.fire({
    title: titulo,
    input: 'number',
    inputAttributes: { min: 1 },
    inputValidator: (v) => {
      if (!v || isNaN(v) || v <= 0) return errorMsg;
    }
  });
  return parseInt(value);
}

// ===============================
// Flujo principal
// ===============================
async function pedirDatosPerrito() {
  await Swal.fire({
    title: "Bienvenid@ 👋",
    html: `
      Vamos a registrar un perrito 🐶<br><br>
      Necesitarás ingresar:<br>
      • Nombre<br>
      • Raza<br>
      • Edad<br>
      • Color<br>
      • Tamaño
    `,
    icon: "info",
    confirmButtonText: "Continuar"
  });

  const nombre = await pedirTexto("Nombre del perrito", "Nombre inválido");
  const raza = await pedirTexto("Raza del perrito", "Raza inválida");
  const edad = await pedirNumero("Edad del perrito", "Edad inválida");
  const color = await pedirTexto("Color del perrito", "Color inválido");

  const { value: tamaño } = await Swal.fire({
    title: 'Tamaño del perrito',
    input: 'text',
    inputValidator: v => {
      if (!v || !v.trim()) return 'Debes ingresar el tamaño';
    }
  });

  const nuevoPerrito = new Perro(nombre, raza, edad, color, tamaño);
  catalogoPerritos.push(nuevoPerrito);
  nuevoPerrito.mostrarAtributos();
}
