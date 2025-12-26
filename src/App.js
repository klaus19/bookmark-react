import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import Navbar from './components/Navbar';
import TagCloud from './components/TagCloud';
import SearchBar from './components/SearchBar';
import BookmarkList from './components/BookmarkList';
import BookmarkForm from './components/BookmarkForm';
import './App.css';

function App() {
    const [bookmarks, setBookmarks] = useState([]);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingBookmark, setEditingBookmark] = useState(null);
    const [selectedTag, setSelectedTag] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch bookmarks and tags on mount
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [bookmarksData, tagsData] = await Promise.all([
                api.getBookmarks(),
                api.getTags(),
            ]);
            setBookmarks(bookmarksData);
            setTags(tagsData.tags || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
        setLoading(false);
    };

    // Filter bookmarks based on search and tag
    const filteredBookmarks = bookmarks.filter((bookmark) => {
        const matchesTag = !selectedTag || bookmark.tags.includes(selectedTag);
        const matchesSearch =
            !searchQuery ||
            bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bookmark.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
            bookmark.tags.some((tag) =>
                tag.toLowerCase().includes(searchQuery.toLowerCase())
            );
        return matchesTag && matchesSearch;
    });

    // Handle add/edit bookmark
    const handleSubmit = async (bookmarkData) => {
        try {
            if (bookmarkData.id) {
                // Update existing
                await api.updateBookmark(bookmarkData.id, bookmarkData);
            } else {
                // Create new
                await api.createBookmark(bookmarkData);
            }
            await fetchData();
            setShowForm(false);
            setEditingBookmark(null);
        } catch (error) {
            console.error('Error saving bookmark:', error);
        }
    };

    // Handle delete
    const handleDelete = async (id) => {
        try {
            await api.deleteBookmark(id);
            await fetchData();
        } catch (error) {
            console.error('Error deleting bookmark:', error);
        }
    };

    // Handle edit click
    const handleEdit = (bookmark) => {
        setEditingBookmark(bookmark);
        setShowForm(true);
    };

    // Handle tag click
    const handleTagClick = (tag) => {
        setSelectedTag(tag);
    };

    // Handle search
    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    // Toggle form
    const handleAddClick = () => {
        if (showForm) {
            setShowForm(false);
            setEditingBookmark(null);
        } else {
            setShowForm(true);
            setEditingBookmark(null);
        }
    };

    return (
        <div className="app">
            <Navbar onAddClick={handleAddClick} showForm={showForm} />

            <main className="main-content">
                <div className="container">
                    {showForm && (
                        <BookmarkForm
                            onSubmit={handleSubmit}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingBookmark(null);
                            }}
                            editingBookmark={editingBookmark}
                        />
                    )}

                    <SearchBar onSearch={handleSearch} />

                    <TagCloud
                        tags={tags}
                        onTagClick={handleTagClick}
                        selectedTag={selectedTag}
                    />

                    <BookmarkList
                        bookmarks={filteredBookmarks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        loading={loading}
                    />
                </div>
            </main>

            <footer className="footer">
                <p>Built with React + Flask 🐍⚛️</p>
            </footer>
        </div>
    );
}

export default App;