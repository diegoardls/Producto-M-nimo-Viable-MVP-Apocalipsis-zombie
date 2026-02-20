let estado = 0-1; 
// 0 = verde
// 1 = amarillo
// 2 = rojo

document.getElementById("btnSupervivientes").addEventListener("click", function(){
  document.getElementById("modal").style.display = "flex";
});

function cerrarModal(){
  document.getElementById("modal").style.display = "none";
}

function cambiarSemaforo(){

    estado++;

    if(estado > 2){
        estado = 0;
    }

    // apagar todos
    document.getElementById("verde").classList.remove("activo");
    document.getElementById("amarillo").classList.remove("activo");
    document.getElementById("rojo").classList.remove("activo");

    // activar según estado
    if(estado === 0){
        document.getElementById("verde").classList.add("activo");
    }

    if(estado === 1){
        document.getElementById("amarillo").classList.add("activo");
    }

    if(estado === 2){
        document.getElementById("rojo").classList.add("activo");
        alert("PELIGRO: Puerta comprometida, Ve aver que pasa. Presiona ACEPTAR para continuar");
        
    }
}
// iniciar en verde
cambiarSemaforo();

let supervivientes = [ 
    {nombre: "Gerardo", edad: 27, ocupacion: "Ingeniero", estado: "Vivo"}, 
    {nombre: "Diego", edad: 19, ocupacion: "Ingeniero", estado: "Vivo"}, 
    {nombre: "Jesus", edad: 40, ocupacion: "Lider", estado: "Vivo"} ,
    {nombre: "Elliot", edad: 19, ocupacion: "Ingeniero", estado: "Vivo"},
    {nombre: "Alejandro", edad: 27, ocupacion: "Ingeniero", estado: "Vivo"}
    ];
renderizar();
function renderizar(){
    const lista = document.getElementById("listaSupervivientes");
    lista.innerHTML = "";

    supervivientes.forEach((s, index) => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("perfil");

        if(s.estado === "Infectado") tarjeta.classList.add("infectado");
        if(s.estado === "Muerto") tarjeta.classList.add("muerto");

        tarjeta.innerHTML = `
            <div class="datos">
                <p>Nombre: ${s.nombre}</p>
                <p>Edad: ${s.edad}</p>
                <p>Ocupación: ${s.ocupacion}</p>
                <p class="estado"><strong>Estado: ${s.estado}</strong></p>
            </div>

             <div class="botones">
                <button class="btnEditar" onclick="editarEstado(${index})">
                    <img src="Img/Editar.png" alt="Editar">
                </button>

                <button class="btnEliminar" onclick="eliminar(${index})">
                    <img src="Img/Eliminar.png" alt="Eliminar">
                </button>
            </div>
        `;

        lista.appendChild(tarjeta);
    });
}

function agregarSuperviviente(){
    const nombre = prompt("Nombre:");
    if(!nombre){
        alert("El nombre es obligatorio");
        return;
    }

    const edadInput = prompt("Edad:");
    
    // Validaciones de edad
    if(!edadInput){
        alert("La edad es obligatoria");
        return;
    }

    const edad = Number(edadInput);

    if(isNaN(edad) || !Number.isInteger(edad)){
        alert("La edad debe ser un número entero");
        return;
    }

    if(edad <= 0 || edad > 90){
        alert("La edad debe estar entre 1 y 90");
        return;
    }

    const ocupacion = prompt("Ocupación:");
    if(!ocupacion){
        alert("La ocupación es obligatoria");
        return;
    }

    supervivientes.push({
        nombre,
        edad,
        ocupacion,
        estado: "Vivo"
    });

    renderizar();
}

function editarEstado(index){
    const nuevoEstado = prompt("Nuevo estado (Vivo, Infectado, Muerto):");

    if(["Vivo","Infectado","Muerto"].includes(nuevoEstado)){
        supervivientes[index].estado = nuevoEstado;
        renderizar();
    }else{
        alert("Estado inválido");
    }
}

function eliminar(index){
    if(confirm("¿Seguro que deseas eliminar este superviviente?")){
        supervivientes.splice(index,1);
        renderizar();
    }
}   

const capacidadMaximaA = 500;
const perilla = document.getElementById("perilla");

perilla.addEventListener("input", function(){
    let litrosActuales = this.value;
    let porcentaje = (litrosActuales / capacidadMaximaA) * 100;

    document.getElementById("barraAgua").style.height = porcentaje + "%";
    document.getElementById("litros").innerText = litrosActuales + "Lts";
    document.getElementById("porcentajeA").innerText = Math.round(porcentaje) + "%";
    if (porcentaje <= 20){
        barraAgua.style.background = "#8B0000";
    } else {
        barraAgua.style.background = "#40B4FB";
    }
});

const capacidadMaximaC = 500;
const perillaC = document.getElementById("perillaC");

perillaC.addEventListener("input", function(){
    let comidaActual = this.value;
    let porcentajeC = (comidaActual / capacidadMaximaC) * 100;

    document.getElementById("barraComida").style.height = porcentajeC + "%";
    document.getElementById("kilos").innerText = comidaActual + "Kg";
    document.getElementById("porcentajeK").innerText = Math.round(porcentajeC) + "%";
    if (porcentajeC <= 20){
        barraComida.style.background = "#8B0000";
    } else {
        barraComida.style.background = "#F5C629";
    }
});