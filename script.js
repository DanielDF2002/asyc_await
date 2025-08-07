//Promesas, async/await y Manejo de Errores en
//EJERCICIO 1: Promesa básica con .then()
function crearSaludo(nombre) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${nombre} Saludo pasado 1 segundo.`);
        }, 1000);
    });
}

crearSaludo("Daniel").then((mensaje) => {
    console.log(mensaje);
});

//Ejercicio 2
function CalcularEdad(nombre) {
    return new Promise((resolve,reject) =>{
        if(nombre === "Desconocido"){
            reject("Error: Nombre no permitido");
        }else{
            const edad= 30;
            resolve(`la edad de ${nombre} es${edad}`);
        }
        
    })
}
CalcularEdad("Daniel")
  .then(resultado => {
    console.log("Resultado:", resultado);
  })
  .catch(error => {
    console.error("Error:", error);
  });

//Ejercicio 3
function buscarUsuario() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("El usuario ha sido encontrado.");
        }, 1500); 
    });
}
async function mostrarUsuario() {
    const mensaje = await buscarUsuario();
    console.log(mensaje);
}
mostrarUsuario();

//Ejercicio 4
function pasoUno() {
    return Promise.resolve("El paso uno esta resuelto");
}
function pasoDos() {
    return Promise.resolve("El paso dos esta resuelto");
}
function pasoTres() {
    return Promise.resolve("El paso tres esta resuelto");
}

pasoUno()
.then((mensaje1)=>{
    console.log(mensaje1);
    return pasoDos();
});
pasoDos()
.then((mensaje2)=>{
    console.log(mensaje2);
    return pasoTres();
});
pasoTres()
.then((mensaje3)=>{
    console.log(mensaje3)
});

//Ejercicio 5
function dividir(a,b) {
    return new Promise((resolve, reject)=>{
        if(b === 0){
            reject(new Error("No se puede dividir entre 0"))
        }else{
            resolve(a/b);
        }
    });
}
async function hacerdivision(params) {
     try {
    const resultado = await dividir(10, 0);  
    console.log("Este es el resultado:", resultado);
  } catch (error) {
    console.error("existe un error:", error.message);
  }
}
hacerdivision();