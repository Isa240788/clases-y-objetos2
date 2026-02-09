# 🌟 Flujo de datos del proyecto Perritos a la Orden 🐶

## 📌 Descripción

Este proyecto permite registrar perritos, mostrando su información y haciendo que ladren al presionar un botón. Está desarrollado en **HTML**, **CSS** y **JavaScript** usando la librería **SweetAlert2** para las ventanas emergentes.

---

## 🔁 Flujo de datos

1️⃣ **Inicio**

- El usuario accede a la página.
- Se muestra el título "Perritos a la Orden" y el botón "Crear perrito 🐶".
- El botón tiene asociado un `addEventListener` que ejecuta la función `pedirDatosPerrito()`.

2️⃣ **Interacción inicial**

- Al hacer clic en el botón, se ejecuta `pedirDatosPerrito()`.

- Aparece una ventana **SweetAlert** de bienvenida con las instrucciones del proceso.

- Al confirmar, comienza la recolección de datos.

3️⃣ **Ingreso y validación de datos**
Los datos se solicitan uno por uno, utilizando funciones asincrónicas con `async / await`:

   I. Nombre

      Tipo: texto

      Validación: no vacío y solo letras

   II. Raza

      Tipo: texto

      Validación: no vacío y solo letras

   III. Edad

      Tipo: número

      Validación: número entero positivo

      Conversión: `parseInt()`

   IV. Color

      Tipo: texto

      Validación: no vacío y solo letras

   V. Tamaño

      Tipo: texto

      Validación: no vacío

⚠️ Si algún dato es inválido, SweetAlert impide continuar hasta que se corrija.

4️⃣ **Creación del objeto**

- Con los datos validados, se instancia un objeto de la clase `Perro`.

````javascript
const nuevoPerrito = new Perro(nombre, raza, edad, color, tamaño);
````

- El objeto se almacena en el array `catalogoPerritos`, que actúa como catálogo general

5️⃣ **Mostrar información**

- Se llama al método `mostrarAtributos()` del objeto.
- Se despliega una ventana SweetAlert mostrando todos los atributos del perrito:
   Nombre
   Raza
   Edad
   Color
   Tamaño

- El botón de confirmación se llama **"¡Guau!"**.

6️⃣ **Ladrido🐕**

- Al presionar **“¡Guau!”**, se ejecuta el método `ladrar()`.

- Se muestra una nueva alerta con el mensaje:

````csharp
[NOMBRE] dice: ¡Guau guau!
````

---

## 🛠 Tecnologías utilizadas

- HTML5
- CSS3 (con gradiente y diseño centrado)
- JavaScript ES6
- SweetAlert2 para ventanas emergentes

---

## 🧠 Conceptos aplicados

- Programación orientada a objetos (clases y métodos)

- Uso de async / await para mejorar la legibilidad del flujo

- Validaciones de datos en entradas de usuario

- Manejo de eventos con addEventListener

- Uso de librerías externas para mejorar la experiencia de usuario

---

💖 Proyecto con fines educativos
