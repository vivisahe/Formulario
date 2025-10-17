const btnGuardar = document.querySelector(".btnGuardar");
const nombre = document.querySelector("#nombre");
const email = document.querySelector("#email");
const edad = document.querySelector("#edad");
const pais = document.querySelector("#pais");
const usuario = document.querySelector(".usuario");

const nomguardado = localStorage.getItem("nomg");
const emailGuardado = localStorage.getItem("emailg");
const edadGuardado = localStorage.getItem("edadg");
const paisGuardado = localStorage.getItem("paisg");

if(nomguardado!="" && emailGuardado!="" && edadGuardado!="" && paisGuardado!=""){
    usuario.textContent=`Registro anterio: ${nomguardado} ${emailGuardado} ${edadGuardado} ${paisGuardado}`
}
btnGuardar.addEventListener("click",()=>{
    const nomg = nombre.value
    const emailg = email.value
    const edadg = edad.value
    const paisg = pais.value

    if(nomg!=""&&emailg!=""&&edadg!=""&&paisg!=""){

        localStorage.setItem('nomg', nomg)
        localStorage.setItem('emailg',emailg)
        localStorage.setItem('edadg',edadg)
        localStorage.setItem('paisg',paisg)

        usuario.textContent=`Usuario: ${nomg} ${emailg} ${edadg} ${paisg}`
    }
})