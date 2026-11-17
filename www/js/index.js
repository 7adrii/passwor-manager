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

// Que salte el pop up del modal
botonAñadirCategoria.addEventListener('click', () => {
    dialogoCategoria.showModal()
})

// Que se cierre el pop up del modal cuando le das a cancelar
botonCancelarCategoria.addEventListener('click', () => {
    formularioCategoria.reset()
    dialogoCategoria.close()
})

// Añadir la nueva categoria a la lista
formularioCategoria.addEventListener('submit', async (e) => {
    e.preventDefault()

    const nuevaCategoria = document.querySelector('#category-name').value.trim()
    if(nuevaCategoria === '') {
        return null
    }

    await fetch('http://localhost:3000/categories', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        }, 
        body: JSON.stringify({name: nuevaCategoria})
    })

    formularioCategoria.reset()
    dialogoCategoria.close()
    await cargarCategorias()
})

// Hacer funcionar el boton de borrar.
listaCategorias.addEventListener('click', async (e) => {

    if(!e.target.classList.contains('btn-delete-category')) {
        return
    }

    const id = e.target.closest('li').dataset.id

    await fetch(`http://localhost:3000/categories/${id}`, {
        method: 'DELETE',
    })

    await cargarCategorias()
})
