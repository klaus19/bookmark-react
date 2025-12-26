import React from 'react';

function BookmarkCard({ bookmark, onEdit, onDelete }) {
    return (
        <div className="bookmark-card">
            <div className="bookmark-title">
                <a href={bookmark.url} target="_blank" rel="noopener noreferrer">
                    {bookmark.title}
                </a>
            </div>
            <div className="bookmark-url">{bookmark.url}</div>
            <div className="bookmark-tags">
                {bookmark.tags.map((tag, index) => (
                    <span key={index} className="tag-small">{tag}</span>
                ))}
            </div>
            <div className="bookmark-actions">
                <button className="btn btn-edit" onClick={() => onEdit(bookmark)}>
                    Edit
                </button>
                <button
                    className="btn btn-delete"
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this bookmark?')) {
                            onDelete(bookmark.id);
                        }
                    }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default BookmarkCard;