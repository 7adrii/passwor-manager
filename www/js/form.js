const api = new ApiService()
// Lee el ID del index 
const url = new URLSearchParams(window.location.search)
const categoria = url.get('categoryId')

// Pone el nombre de la categoria en el titulo
async function ponerTitulo() {
    const datos = await api.getCategoryById(categoria)
    document.querySelector('#title').textContent = `New Site - ${datos.name}`
}

ponerTitulo()

// Boton para cancelar y volver al index sin guardar 
const botonCancelar = document.querySelector('#btn-cancel')
botonCancelar.addEventListener('click', () => {
    window.location.href = 'index.html'
})

const formulario = document.querySelector('#form-site')

// Comprueba la largura, crea el site si esta bien y vuelve al index
formulario.addEventListener('submit', async (e) => {
    e.preventDefault()

    const name = document.querySelector('#site-name').value.trim()
    const url = document.querySelector('#site-url').value.trim()
    const user = document.querySelector('#site-user').value.trim()
    const password = document.querySelector('#site-password').value.trim()

    if(name.length < 3 || user.length < 3 || url.length < 5 || password.length < 8) {
        return
    }

    await api.createSite(categoria, { name, url, user, password })

    window.location.href = 'index.html'
})

const botonGenerar = document.querySelector('#btn-generate')
const inputPassword = document.querySelector('#site-password')

// Contraseña aleatoria
botonGenerar.addEventListener('click', () => {
    const letras = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ123456789@#$%&'
    let password = ''

    for(let i = 0; i < 8; i++) {
        const random = Math.floor(Math.random() * letras.length)
        password += letras[random]
    }

    inputPassword.value = password
    inputPassword.type = 'text'
})

const inputNombre = document.querySelector('#site-name')
const inputUser = document.querySelector('#site-user')
const inputUrl = document.querySelector('#site-url')

// Funcion del blur 
function validarLongitud(input, minimo) {
    input.addEventListener('blur', () => {
        if(input.value.trim().length < minimo) {
            input.classList.add('error')
        } else {
            input.classList.remove('error')
        }
    })
}

// Lo que necesita cada uno para que vaya.
validarLongitud(inputNombre, 3)
validarLongitud(inputUser, 3)
validarLongitud(inputUrl, 5)
validarLongitud(inputPassword, 8)