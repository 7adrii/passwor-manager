const listaCategorias = document.querySelector('#categories-list')

// Crear las categorias
function pintarCategorias(categorias) {
    const items = categorias.map(categoria => {
        
        const li = document.createElement('li')
        li.dataset.id = categoria.id
        
        const span = document.createElement('span')
        span.textContent = categoria.name

        const botonBorrar = document.createElement('button')
        botonBorrar.type = "button"
        botonBorrar.className = "btn-delete-category"
        botonBorrar.textContent = 'X'

        li.append(span, botonBorrar)

        return li
    })

    listaCategorias.replaceChildren(...items)
}

// Mostrar las categorias
async function cargarCategorias() {
    const respuesta = await fetch('http://localhost:3000/categories')
    const categorias = await respuesta.json()

    pintarCategorias(categorias)
}

cargarCategorias()

// Añadir modal
const botonAñadirCategoria = document.querySelector('#btn-add-category')
const dialogoCategoria = document.querySelector('#dialog-category')
const botonCancelarCategoria = document.querySelector('#btn-cancel-category')
const formularioCategoria = document.querySelector('#form-category')

botonAñadirCategoria.addEventListener('click', () => {
    dialogoCategoria.showModal()
})

botonCancelarCategoria.addEventListener('click', () => {
    formularioCategoria.reset()
    dialogoCategoria.close()
})