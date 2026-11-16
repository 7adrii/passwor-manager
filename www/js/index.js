const listaCategorias = document.querySelector('#categories-list')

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

async function cargarCategorias() {
    const respuesta = await fetch('http://localhost:3000/categories')
    const categorias = await respuesta.json()

    pintarCategorias(categorias)
}

cargarCategorias()