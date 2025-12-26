import React, { useState, useEffect } from 'react';

function BookmarkForm({ onSubmit, onCancel, editingBookmark }) {
    const [url, setUrl] = useState('');
    const [title, setTitle] = useState('');
    const [tags, setTags] = useState('');

    useEffect(() => {
        if (editingBookmark) {
            setUrl(editingBookmark.url);
            setTitle(editingBookmark.title);
            setTags(editingBookmark.tags.join(', '));
        } else {
            setUrl('');
            setTitle('');
            setTags('');
        }
    }, [editingBookmark]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!url || !title) {
            alert('URL and Title are required!');
            return;
        }

        const tagsArray = tags
            .split(',')
            .map((tag) => tag.trim())
            .filter((tag) => tag);

        onSubmit({
            id: editingBookmark?.id,
            url,
            title,
            tags: tagsArray,
        });

        // Reset form
        setUrl('');
        setTitle('');
        setTags('');
    };

    return (
        <div className="form-container">
            <h2>{editingBookmark ? 'Edit Bookmark' : 'Add New Bookmark'}</h2>
            <form className="bookmark-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="url">URL *</label>
                    <input
                        type="url"
                        id="url"
                        placeholder="https://example.com"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input
                        type="text"
                        id="title"
                        placeholder="My Awesome Website"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="tags">Tags (comma-separated)</label>
                    <input
                        type="text"
                        id="tags"
                        placeholder="python, flask, tutorial"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {editingBookmark ? 'Update' : 'Add'} Bookmark
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default BookmarkForm;