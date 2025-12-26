const API_BASE = 'http://127.0.0.1:8000/api';

export const api = {
    // Get all bookmarks
    async getBookmarks() {
        const response = await fetch(`${API_BASE}/bookmarks`);
        return response.json();
    },

    // Get single bookmark
    async getBookmark(id) {
        const response = await fetch(`${API_BASE}/bookmarks/${id}`);
        return response.json();
    },

    // Create bookmark
    async createBookmark(bookmark) {
        const response = await fetch(`${API_BASE}/bookmarks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookmark),
        });
        return response.json();
    },

    // Update bookmark
    async updateBookmark(id, bookmark) {
        const response = await fetch(`${API_BASE}/bookmarks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookmark),
        });
        return response.json();
    },

    // Delete bookmark
    async deleteBookmark(id) {
        const response = await fetch(`${API_BASE}/bookmarks/${id}`, {
            method: 'DELETE',
        });
        return response.json();
    },

    // Search bookmarks
    async searchBookmarks(params) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${API_BASE}/bookmarks/search?${query}`);
        return response.json();
    },

    // Get all tags
    async getTags() {
        const response = await fetch(`${API_BASE}/tags`);
        return response.json();
    },
};