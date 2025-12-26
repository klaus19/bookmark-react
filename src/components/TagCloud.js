import React from 'react';

function TagCloud({ tags, onTagClick, selectedTag }) {
    if (!tags || tags.length === 0) {
        return null;
    }

    return (
        <div className="tags-section">
            <h3>Tags</h3>
            <div className="tags-cloud">
                <button
                    className={`tag ${!selectedTag ? 'active' : ''}`}
                    onClick={() => onTagClick(null)}
                >
                    All
                </button>
                {tags.map((tag) => (
                    <button
                        key={tag.name}
                        className={`tag ${selectedTag === tag.name ? 'active' : ''}`}
                        onClick={() => onTagClick(tag.name)}
                    >
                        {tag.name} ({tag.count})
                    </button>
                ))}
            </div>
        </div>
    );
}

export default TagCloud;