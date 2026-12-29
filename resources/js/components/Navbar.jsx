import React from 'react';

export default function Navbar({
    onToggleSidebar,
    onHoverSidebar,
    isCompact = false,
    onSelectMenu,
    onLogout,
    userName = 'John Doe',
    userRole = 'PRODUCT ADMIN',
    avatarUrl = 'https://ui-avatars.com/api/?name=John+Doe&background=4154f1&color=fff',
    logoUrl = '/image/logo.png',
}) {
    const handleHover = (state) => {
        if (window.innerWidth >= 992) {
            onHoverSidebar?.(state);
        }
    };

    return (
        <header className="na-header">
            {/* Kiri: Hamburger 3-garis animasi + hover peek + Logo Gambar */}
            <div className="d-flex align-items-center gap-3">
                <button
                    type="button"
                    className={`na-hamburger-box ${isCompact ? 'is-compact' : ''}`}
                    onClick={onToggleSidebar}
                    onMouseEnter={() => handleHover(true)}
                    onMouseLeave={() => handleHover(false)}
                    aria-label={isCompact ? 'Expand sidebar' : 'Compact sidebar to icons'}
                    aria-pressed={isCompact}
                >
                    <span className="na-burger-lines" aria-hidden="true">
                        <span className="na-burger-line" />
                        <span className="na-burger-line" />
                        <span className="na-burger-line" />
                    </span>
                </button>

                <a
                    href="#dashboard"
                    className="na-logo"
                    onClick={(e) => {
                        e.preventDefault();
                        onSelectMenu?.('Dashboard');
                    }}
                >
                    <img
                        src={logoUrl}
                        alt="Logo"
                        className="na-logo-img"
                    />
                </a>
            </div>

            {/* Kanan: Hanya Profil + Dropdown (My Profile & Logout) */}
            <div className="dropdown">
                <button
                    type="button"
                    className="na-profile-trigger dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <img
                        src={avatarUrl}
                        alt={userName}
                        className="na-avatar"
                    />
                    <span className="na-profile-meta text-start d-none d-sm-flex flex-column">
                        <span className="na-profile-name">{userName}</span>
                        <span className="na-profile-role">{userRole}</span>
                    </span>
                </button>

                <ul className="dropdown-menu dropdown-menu-end na-dropdown mt-2">
                    <li>
                        <button
                            type="button"
                            className="dropdown-item d-flex align-items-center gap-2 py-2"
                            onClick={() => onSelectMenu?.('My Profile')}
                        >
                            <i className="bi bi-person" />
                            <span>My Profile</span>
                        </button>
                    </li>
                    <li>
                        <hr className="dropdown-divider my-1" />
                    </li>
                    <li>
                        <button
                            type="button"
                            className="dropdown-item d-flex align-items-center gap-2 py-2 text-danger"
                            onClick={() => onLogout?.()}
                        >
                            <i className="bi bi-box-arrow-right" />
                            <span>Logout</span>
                        </button>
                    </li>
                </ul>
            </div>
        </header>
    );
}