class ApiService {
    constructor() {
        this.baseUrl = 'http://localhost:3000'
    }

    // CATEGORIAS

    // GetAll
    async getCategories() {
        const res = await  fetch(`${this.baseUrl}/categories`)
        return await res.json()
    }

    // GetById
    async getCategoryById(id) {
        const res = await fetch(`${this.baseUrl}/categories/${id}`)
        return await res.json()
    }

    // POST
    async createCategory(name) {
        await fetch(`${this.baseUrl}/categories`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ name })
        })
    }

    // DELETE
    async deleteCategory(id) {
        await fetch(`${this.baseUrl}/categories/${id}`, {
            method: 'DELETE'
        })
    }

    // SITES

    // Post
    async createSite(categoryId, site) {
        await fetch(`${this.baseUrl}/categories/${categoryId}`, {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(site)
        })
    } 

    // Delete
    async deleteSite(siteId) {
        await fetch(`${this.baseUrl}/sites/${siteId}`, {
            method: 'DELETE'
        })
    }
}