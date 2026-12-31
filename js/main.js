const nombre = "santiago munoz"
let rol = "coder"
let ciudad = "medellin"
let aniosPractica = 2
let disponible = false
let correo = "santiagomunoz735@gmail.com"
let gitHub = "santttiagomunoz"
let frase = "diciplina, consistencia y constancia = la clave del exito"

let sitioWeb = null

console.log(typeof (nombre))
console.log(typeof (rol))
console.log(typeof (ciudad))
console.log(typeof (aniosPractica))
console.log(typeof (diponible))
console.log(typeof (correo))
console.log(typeof (gitHub))
console.log(typeof (frase))
console.log(typeof (sitioWeb))

console.log(`soy ${nombre}, ${rol} en desarrollo de la empresa riwi y futuro ingeniero de software. cuento con ${aniosPractica} anios de practica. Mi correo es ${correo}, mi github es ${gitHub} y la frase con la que me identifico es "${frase}"`)

// variable global
let disponibilidad = disponible ? "disponible" : "no disponible"
console.log(disponibilidad)


function obtenerSaludo(hora) {
    // variable de funcion
    let saludo = ""
    if (hora < 12) {
        saludo = "Buenos dias"
    }
    else if (hora >= 12 && hora <= 17) {
        saludo = "Buenas tardes"
    }
    else if (hora >= 18 && hora <= 23) {
        saludo = "Buenas noches"
    }
    return saludo
}

function validarContacto(nombre, correo, mensaje) {
    // variable de funcion
    let errores = ""
    if (nombre.trim() === "") {
        errores += "El nombre esta vacio \n"
    }
    // variables de funcion
    let contarArroba = 0
    let contarPunto = 0
    let i = 0
    while (i < correo.length) {
        if (correo[i] === "@") contarArroba++

        if (correo[i] === ".") contarPunto++

        i++
    }

    if (contarArroba !== 1 || contarPunto < 1) {
        errores += "El correo debe tener un '@' y un '.' \n"
    }

    if (mensaje.length < 20) {
        errores += "El mensaje debe tener al menos 20 caracteres. \n"
    }

    return errores
}

const capitalizar =(texto)=>  {
    if(!texto) return ""

    // variable de funcion
    let resultado = ""
    for (let i = 1; i < texto.length; i++) {        
        resultado += texto[i]
    }          
    return texto[0].toUpperCase() + resultado
}

function crearContadorDeVisitas() {
    // variable de funcion
    let contador = 0

    return {
        incrementar() { 
            contador++
            return contador
        }
    }
}

const mensaje =(texto)=> texto

if(true){
    //varible de bloque
    let variableBloque = true
}

const contador = crearContadorDeVisitas()

console.assert(obtenerSaludo(6) === "Buenos dias", "fallo obtener saludo con hora 6")
console.assert(obtenerSaludo(13) === "Buenas tardes", "fallo")

console.assert(validarContacto("santiago", "santiagomunoz735@gmail.com", "hola, mi nombre es santiago, un placer.") === "", "fallo validar contacto")
console.assert(validarContacto("", "", "") !== "", "fallo validar contacto")
console.assert(capitalizar("santiago") === "Santiago", 'fallo capitalizar texto')
console.assert(capitalizar("hola") === "Hola", "fallo capitalizar texto")
console.assert(contador.incrementar() === 1)
console.assert(contador.incrementar() === 2)
console.assert(contador.incrementar() === 3)







