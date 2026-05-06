let Nombre=document.getElementById("N")
let dpi=document.getElementById("D")
let Correo=document.getElementById("C")
let Caja=document.getElementById("caja") 
let boton=document.getElementById("B")
let arreglo=[]
boton.addEventListener("click",a)

function a (){

const datos={

    NOMBRE:Nombre.value,
    DPI:dpi.value,
    CORREO:Correo.value
}
arreglo.push(datos)
console.log(arreglo)

Caja.innerHTML=Caja.innerHTML+
`<div>
 <p> ${datos.NOMBRE}</p>
 <p> ${datos.DPI}</p>
 <p> ${datos.CORREO}</p>
</div>`

}