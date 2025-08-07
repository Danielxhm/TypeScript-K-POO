// --- CLASES DE LOS EJERCICIOS ---
// EJERCICIO 1: CabeceraPagina
class CabeceraPagina {
    constructor(titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
        this.alineacion = 'left'; // Valor por defecto
    }
    establecerAlineacion(alineacion) {
        this.alineacion = alineacion;
    }
    // Aplicar estilos a un elemento HTML
    imprimirPropiedades(elementId) {
        const elemento = document.getElementById(elementId);
        if (elemento) {
            elemento.textContent = this.titulo;
            elemento.style.color = this.color;
            elemento.style.fontFamily = this.fuente;
            elemento.style.textAlign = this.alineacion;
        }
    }
}
// EJERCICIO 2: Calculadora
class Calculadora {
    sumar(a, b) { return a + b; }
    restar(a, b) { return a - b; }
    multiplicar(a, b) { return a * b; }
    dividir(a, b) {
        return b === 0 ? "No se puede dividir por cero" : a / b;
    }
    potencia(base, exp) { return Math.pow(base, exp); }
    factorial(n) {
        if (n < 0)
            return NaN;
        if (n === 0)
            return 1;
        let res = 1;
        for (let i = n; i > 0; i--)
            res *= i;
        return res;
    }
}
// EJERCICIO 3: Cancion
class Cancion {
    constructor(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = "Desconocido";
    }
    setAutor(autor) { this.autor = autor; }
    getAutor() { return this.autor; }
    mostrarDatos() {
        return `<strong>Título:</strong> ${this.titulo}<br>
                <strong>Género:</strong> ${this.genero}<br>
                <strong>Autor:</strong> ${this.getAutor()}`;
    }
}
// EJERCICIO 4: Cuenta
class Cuenta {
    constructor(nombre, cantidad, tipo, numCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoDeCuenta = tipo;
        this.numeroDeCuenta = numCuenta;
    }
    depositar() {
        return this.cantidad < 5.00
            ? `El depósito inicial de $${this.cantidad.toFixed(2)} es menor a $5.00.`
            : `Se ha depositado correctamente la cantidad inicial de $${this.cantidad.toFixed(2)}.`;
    }
    retirar(valor) {
        if (valor < 5.00)
            return "El monto a retirar debe ser mayor a $5.00.";
        if (this.cantidad < valor)
            return `No hay fondos suficientes. Saldo actual: $${this.cantidad.toFixed(2)}.`;
        this.cantidad -= valor;
        return `Retiró $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}.`;
    }
    mostrarDatos() {
        return `<strong>Titular:</strong> ${this.nombre}<br>
                <strong>Tipo de Cuenta:</strong> ${this.tipoDeCuenta}<br>
                <strong>Nº Cuenta:</strong> ${this.numeroDeCuenta}<br>
                <strong>Saldo Actual:</strong> $${this.cantidad.toFixed(2)}`;
    }
}
// EJERCICIO 5: Persona con la clase abstracta
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    esMayorDeEdad() {
        return this.edad >= 18 ? `${this.nombre} es mayor de edad.` : `${this.nombre} es menor de edad.`;
    }
}
class Empleado extends Persona {
    constructor(nombre, edad, sueldo) {
        super(nombre, edad);
        this.sueldo = sueldo;
    }
    cargarSueldo(sueldo) { this.sueldo = sueldo; }
    imprimirSueldo() { return `El sueldo es de $${this.sueldo.toFixed(2)}.`; }
    // Implementación del método abstracto
    mostrarDatosPersonales() {
        return `<strong>Nombre:</strong> ${this.nombre}<br>
                <strong>Edad:</strong> ${this.edad}<br>
                ${this.esMayorDeEdad()}`;
    }
}
// --- RENDERIZADO EN EL HTML ---
function render(containerId, content) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML += `<p>${content}</p>`;
    }
}
// Ejercicio 1
const miCabecera = new CabeceraPagina('Ejercicios de Programación', 'darkblue', 'Arial');
miCabecera.establecerAlineacion('center');
miCabecera.imprimirPropiedades('titulo-dinamico');
//Ejercicio 2
const calc = new Calculadora();
const output2 = document.getElementById('ejercicio2-output');
output2.innerHTML = `
    <p>Suma (15 + 7): ${calc.sumar(15, 7)}</p>
    <p>División (100 / 5): ${calc.dividir(100, 5)}</p>
    <p>Potencia (3^4): ${calc.potencia(3, 4)}</p>
    <p>Factorial (5!): ${calc.factorial(5)}</p>`;
//Ejercicio 3
const miCancion = new Cancion("Yesterday", "Rock/Pop");
miCancion.setAutor("The Beatles");
render('ejercicio3-output', miCancion.mostrarDatos());
//Ejercicio 4
const miCuenta = new Cuenta("Carlos Rivas", 1200, "Corriente", "987654321");
let logCuenta = `<div class="log">${miCuenta.mostrarDatos()}</div>`;
logCuenta += `<div class="log">${miCuenta.depositar()}</div>`;
logCuenta += `<div class="log">${miCuenta.retirar(250)}</div>`;
logCuenta += `<div class="log">${miCuenta.retirar(4)}</div>`; // Retiro inválido
logCuenta += `<div class="log">${miCuenta.retirar(1000)}</div>`; // Fondos insuficientes
render('ejercicio4-output', logCuenta);
//Ejercicio 5
const empleado1 = new Empleado("Lucía Méndez", 30, 1500);
let logEmpleado = `<div class="log">${empleado1.mostrarDatosPersonales()}</div>`;
logEmpleado += `<div class="log">${empleado1.imprimirSueldo()}</div>`;
render('ejercicio5-output', logEmpleado);
export {};
//# sourceMappingURL=index.js.map