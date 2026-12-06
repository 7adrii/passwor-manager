const url = new URLSearchParams(window.location.search)
const categoria = url.get('categoryId')

async function ponerTitulo() {
    const res = await fetch(`http://localhost:3000/categories/${categoria}`)
    const datos = await res.json()
    document.querySelector('#title').textContent = `New Site - ${datos.name}`
}

ponerTitulo()

const botonCancelar = document.querySelector('#btn-cancel')
botonCancelar.addEventListener('click', () => {
    window.location.href = 'index.html'
})

const formulario = document.querySelector('#form-site')
formulario.addEventListener('submit', async (e) => {
    e.preventDefault()
    const name = document.querySelector('#site-name').value.trim()
    const url = document.querySelector('#site-url').value.trim()
    const user = document.querySelector('#site-user').value.trim()
    const password = document.querySelector('#site-password').value.trim()

    await fetch(`http://localhost:3000/categories/${categoria}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, url, user, password })
    })

    window.location.href = 'index.html'
})

const botonGenerar = document.querySelector('#btn-generate')
const inputPassword = document.querySelector('#site-password')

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