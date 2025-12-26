import React from 'react';

function Navbar({ onAddClick, showForm }) {
    return (
        <nav className="navbar">
            <div className="nav-brand">🔖 Bookmark Manager</div>
            <div className="nav-links">
                <button
                    className={`nav-btn ${showForm ? 'active' : ''}`}
                    onClick={onAddClick}
                >
                    {showForm ? 'Cancel' : '+ Add Bookmark'}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;