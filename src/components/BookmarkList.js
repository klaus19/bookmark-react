import React from 'react';
import BookmarkCard from './BookmarkCard';

function BookmarkList({ bookmarks, onEdit, onDelete, loading }) {
    if (loading) {
        return <div className="loading">Loading bookmarks...</div>;
    }

    if (!bookmarks || bookmarks.length === 0) {
        return (
            <div className="empty-message">
                No bookmarks found. Add your first bookmark!
            </div>
        );
    }

    return (
        <div className="bookmarks-section">
            <h3>Bookmarks ({bookmarks.length})</h3>
            <div className="bookmarks-grid">
                {bookmarks.map((bookmark) => (
                    <BookmarkCard
                        key={bookmark.id}
                        bookmark={bookmark}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
}

export default BookmarkList;