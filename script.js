const URL_SUPABASE = "https://jsclbmmjrsmysmnooqby.supabase.co"
const KEY_SUPABASE = "sb_publishable_rmxFM1ev0b8a73KTWryo0w_FhKA8PTN"

const supabaseClient = window.supabase.createClient(URL_SUPABASE, KEY_SUPABASE)

const formulario = document.getElementById("formulario")
const nombre = document.getElementById("nombre")
const correo = document.getElementById("correo")
const telefono = document.getElementById("telefono")
const inputCurso = document.getElementById("curso")


formulario.addEventListener("submit", async (event) =>{
    event.preventDefault()

    const { status,error } = await supabaseClient.from('inscripciones')
    .insert({
        nombre: nombre.value,
        correo: correo.value,
        telefono: telefono.value,
        curso: inputCurso.value       
    })
    console.log(status)
})
