const usuarios = [
  { nombre: "Juan", dineroDisponible: 1000 },
  { nombre: "Maria", dineroDisponible: 500 },
  { nombre: "Pedro", dineroDisponible: 200 }
];

while(confirm("Bienvenido al cajero automático ¿desea operar?")){

    let nombreIngresado = prompt("Por favor, ingrese su nombre:");
    let usuarioEncontrado = null;
    
    for (let i = 0; i < usuarios.length; i++) {
      if (usuarios[i].nombre === nombreIngresado) {
        usuarioEncontrado = usuarios[i];
        break;
      }
    }
    
    if (usuarioEncontrado === null) {
      alert("El usuario ingresado no existe, se creará con dinero disponible en 0.");
      usuarioEncontrado = { nombre: nombreIngresado, dineroDisponible: 0 };
      usuarios.push(usuarioEncontrado);
    }
    
    let banderaOperaciones = true;
    
    while (banderaOperaciones) {
      let operacion = prompt(usuarioEncontrado.nombre + ": ¿Desea depositar o extraer dinero? (escriba 'depositar' o 'extraer')");
      
      if (operacion === "depositar") {
        depositar(usuarioEncontrado);
      } else if (operacion === "extraer") {
        extraer(usuarioEncontrado);
      } else {
        alert("Operación no válida.");
      }
      
      let respuesta = prompt("¿Desea seguir operando? (si/no)");
      if (respuesta !== "si") {
        banderaOperaciones = false;
        alert("Gracias " + usuarioEncontrado.nombre + " por ser nuestro cliente. Dinero disponible final: " + usuarioEncontrado.dineroDisponible);
      }
    }
}

console.log(usuarios);


//FUNCIONES

function depositar(usuario) {
  let monto = parseInt(prompt(usuario.nombre + ": Ingrese el monto a depositar:"));
  usuario.dineroDisponible += monto;
  alert("Depósito realizado. Nuevo monto disponible: " + usuario.dineroDisponible);
}

function extraer(usuario) {
  let monto = parseInt(prompt("Ingrese el monto a extraer:"));
  if (monto <= usuario.dineroDisponible) {
    usuario.dineroDisponible -= monto;
    alert("Extracción realizada. Nuevo monto disponible: " + usuario.dineroDisponible);
  } else {
    alert("Fondos insuficientes. Monto disponible: " + usuario.dineroDisponible);
  }
}