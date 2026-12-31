const nombre = "santiago munoz"
let rol = "coder"
let ciudad = "medellin"
let aniosPractica = 2
let disponible = false
let correo = "santiagomunoz735@gmail.com"
let gitHub = "santttiagomunoz"
let frase = "diciplina, consistencia y constancia = la clave del exito"

let sitioWeb = null

console.log(typeof(nombre))
console.log(typeof(rol))
console.log(typeof(ciudad))
console.log(typeof(aniosPractica))
console.log(typeof(diponible))
console.log(typeof(correo))
console.log(typeof(gitHub))
console.log(typeof(frase))
console.log(typeof(sitioWeb))

console.log(`soy ${nombre}, ${rol} en desarrollo de la empresa riwi y futuro ingeniero de software. cuento con ${aniosPractica} anios de practica. Mi correo es ${correo}, mi github es ${gitHub} y la frase con la que me identifico es "${frase}"`)


let errores = ""
let hora = 6
let saludo = ""
if( hora < 12){
    saludo = "Buenos dias"
    console.log(saludo)
}
else if(hora >= 12 && hora <= 17){
    saludo= "Buenas tardes"
    console.log(saludo)
}
else if(hora >= 18 && hora <= 23){
    saludo= "Buenas noches"
    console.log(saludo)
}

let disponibilidad = disponible ? "disponible" : "no disponible"
console.log(disponibilidad)

if(nombre.trim() === ""){
    errores += "El nombre esta vacio \n"
}

let contarArroba = 0
let contarPunto = 0
let i = 0
while(i < correo.length){
    if(correo[i] === "@")contarArroba++

    if(correo[i] === ".")contarPunto++

    i++
}

if(contarArroba !== 1 || contarPunto !== 1){
    errores += "El correo debe tener un '@' y un '.' \n"
}

let mensaje = "Hola"
if(mensaje.length < 20){
    errores += "El mensaje debe tener al menos 20 caracteres. \n"
}

if(errores === ""){
    console.info("No hay errores")
}
else{
    console.error(errores)
}