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

    const brandSlotWidth = isCompact ? '108px' : '260px';

    return (
        <header
            className="na-header d-flex align-items-center justify-content-between pe-3 pe-lg-4"
            style={{ minHeight: '72px' }}
        >
            {/* Kiri: Slot brand selebar sidebar + Hamburger tepat setelah sidebar */}
            <div className="d-flex align-items-center min-w-0">
                <div
                    className="d-flex align-items-center justify-content-center px-3 flex-shrink-0"
                    style={{
                        width: brandSlotWidth,
                        transition: 'width 0.25s ease',
                        overflow: 'visible',
                    }}
                >
                    <a
                        href="#dashboard"
                        className="na-logo d-inline-flex align-items-center text-decoration-none flex-shrink-0"
                        onClick={(e) => {
                            e.preventDefault();
                            onSelectMenu?.('Dashboard');
                        }}
                    >
                        <img
                            src={logoUrl}
                            alt="Logo"
                            className="na-logo-img"
                            style={{
                                height: '48px',
                                width: 'auto',
                                maxWidth: 'none',
                                objectFit: 'contain',
                                flexShrink: 0,
                            }}
                        />
                    </a>
                </div>

                {/* Hamburger tepat setelah sidebar (di atas area konten / Dashboard) */}
                <button
                    type="button"
                    className={`na-hamburger-box ms-2 ms-lg-3 flex-shrink-0 ${isCompact ? 'is-compact' : ''}`}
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
            </div>

            {/* Kanan: Profil + Dropdown */}
            <div className="dropdown flex-shrink-0">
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