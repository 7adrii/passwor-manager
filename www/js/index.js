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
        botonBorrar.textContent = 'Delete'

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
    inputCategoria.classList.remove('error')
    dialogoCategoria.close()
})

// Añadir la nueva categoria a la lista
formularioCategoria.addEventListener('submit', async (e) => {
    e.preventDefault()

    const nuevaCategoria = document.querySelector('#category-name').value.trim()

    if(nuevaCategoria.length < 3) {
        return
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

    if(e.target.tagName === 'SPAN') {
        document.querySelector('.active')?.classList.remove('active')
        e.target.closest('li').classList.add('active')

        categoriaSeleccionadaId = e.target.closest('li').dataset.id
        await cargarPaginas(categoriaSeleccionadaId)
        return
    }

    if(!e.target.classList.contains('btn-delete-category')) {
        return
    }

    const id = e.target.closest('li').dataset.id

    await fetch(`http://localhost:3000/categories/${id}`, {
        method: 'DELETE',
    })

    await cargarCategorias()
    window.location.reload()
})

// Cargar y dar las paginas
const tablaPaginas = document.querySelector('#sites-tbody')
let categoriaSeleccionadaId

// Dar las paginas
function pintarSites(paginas) {
    if(paginas.length === 0) {
        const tr = document.createElement('tr')
        const td = document.createElement('td')

        td.colSpan = 4
        td.textContent = 'There are no sites in this category'

        tr.append(td)
        
        tablaPaginas.replaceChildren(tr)

        return
    }

    // Crear la tabla de los datos de las paginas
    const filas = paginas.map(pagina => {
        const tr = document.createElement('tr')
        tr.dataset.id = pagina.id
        tr.dataset.password = pagina.password

        // Columna del enlace a la pagina.
        const td1 = document.createElement('td')
        const a = document.createElement('a')

        a.href = pagina.url
        a.target = '_blank'
        a.textContent = pagina.name

        td1.append(a)

        // Columna del usuario
        const td2 = document.createElement('td')
        td2.textContent = pagina.user

        // Columna de fecha de creacion
        const td3 = document.createElement('td')
        td3.textContent = new Date(pagina.createdAt).toLocaleDateString()

        // Columna botones
        const td4 = document.createElement('td')

        const botonVer = document.createElement('button')
        botonVer.className = 'btn-show-password'
        botonVer.textContent = 'See'

        const botonEliminar = document.createElement('button')
        botonEliminar.className = 'btn-delete-site'
        botonEliminar.textContent = 'Delete'

        td4.append(botonVer, botonEliminar)

        tr.append(td1, td2, td3, td4)

        return tr
    })

    tablaPaginas.replaceChildren(...filas)
}

// Cargar las los datos dentro de las categorias
async function cargarPaginas(categoriaId) {
    const respuesta = await fetch(`http://localhost:3000/categories/${categoriaId}`)
    const categoria = await respuesta.json()

    pintarSites(categoria.sites)
}

// Hacer que funcione el boton de Ver
tablaPaginas.addEventListener('click', (e) => {
    const tr = e.target.closest('tr')

    if(e.target.classList.contains('btn-show-password')) {
        if(e.target.textContent === 'See') {
            e.target.textContent = tr.dataset.password
        } else {
            e.target.textContent = 'See'
        }
        return
    }
})

// Hacer que funcione el boton de Eliminar
tablaPaginas.addEventListener('click', async (e) => {

    if(!e.target.classList.contains('btn-delete-site')) {
        return
    }

    const tr = e.target.closest('tr')
    const siteId = tr.dataset.id
    
    await fetch(`http://localhost:3000/sites/${siteId}` , {
        method: 'DELETE'
    })

    await cargarPaginas(categoriaSeleccionadaId)
})

// Boton de añadir nueva pagina
const botonAñadirSite = document.querySelector('#btn-add-site')

botonAñadirSite.addEventListener('click', () => {
    if(!categoriaSeleccionadaId) {
        return
    }
    window.location.href = `form.html?categoryId=${categoriaSeleccionadaId}`
})

const inputCategoria = document.querySelector('#category-name')

inputCategoria.addEventListener('blur', () => {
    if(inputCategoria.value.trim().length < 3) {
        inputCategoria.classList.add('error')
    } else {
        inputCategoria.classList.remove('error')
    }
})