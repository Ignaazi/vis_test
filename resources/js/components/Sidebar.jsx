import React, { useEffect, useState } from 'react';

const MENU_ITEMS = [
    { id: 'Dashboard', label: 'Dashboard', iconSrc: '/image/dashboard.svg' },
    { id: 'Kerjakan Test', label: 'Kerjakan Test', iconSrc: '/image/test.svg' },
    { id: 'Bank Soal', label: 'Bank Soal', iconSrc: '/image/banksoal.svg' },
    { id: 'Hasil Test', label: 'Hasil Test', iconSrc: '/image/hasiltest.svg' },
    { id: 'History Test', label: 'History Test', iconSrc: '/image/history.svg' },
    { id: 'My Profile', label: 'My Profile', iconSrc: '/image/myprofile.svg' },
    { id: 'Pengaturan', label: 'Pengaturan', iconSrc: '/image/pengaturan.svg' },
];

function ProfileFallbackIcon({ isActive }) {
    const stroke = isActive ? '#1d4ed8' : '#475569';
    const fill = isActive ? '#93c5fd' : '#cbd5e1';
    const accent = isActive ? '#2563eb' : '#64748b';

    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            shapeRendering="geometricPrecision"
            className="aoi-sidebar-icon flex-shrink-0"
            aria-hidden="true"
        >
            <rect x="4" y="6" width="20" height="16" rx="2.5" fill={fill} fillOpacity="0.55" />
            <rect x="4" y="6" width="20" height="16" rx="2.5" stroke={stroke} strokeWidth="2.2" />
            <circle cx="10.2" cy="12.2" r="2.2" fill={accent} />
            <path
                d="M7.2 18.2c.6-1.7 1.8-2.5 3-2.5s2.4.8 3 2.5M15.5 11.5h5M15.5 15.5h3.5"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

function SidebarIcon({ item, isActive }) {
    const [imgError, setImgError] = useState(false);

    if (!item.iconSrc || imgError) {
        return <ProfileFallbackIcon isActive={isActive} />;
    }

    return (
        <img
            src={item.iconSrc}
            alt=""
            width={28}
            height={28}
            onError={() => setImgError(true)}
            className="aoi-sidebar-icon aoi-sidebar-img flex-shrink-0"
            aria-hidden="true"
        />
    );
}

export default function Sidebar({
    isOpen,
    isCompact = false,
    isHoverExpanded = false,
    onHoverChange,
    activeMenu,
    onSelectMenu,
    onClose,
}) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen && window.innerWidth < 992) {
                onClose?.();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleSelect = (menuId) => {
        onSelectMenu?.(menuId);
        onHoverChange?.(false);
        if (window.innerWidth < 992) {
            onClose?.();
        }
    };

    const sidebarClasses = [
        'na-sidebar',
        isCompact ? 'is-compact' : '',
        isHoverExpanded ? 'is-hover-expanded' : '',
        isOpen ? 'is-open-mobile' : 'is-closed',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <>
            {isOpen && (
                <div
                    className="na-sidebar-backdrop d-lg-none"
                    onClick={() => onClose?.()}
                    aria-hidden="true"
                />
            )}

            <aside
                className={sidebarClasses}
                onMouseEnter={() => onHoverChange?.(true)}
                onMouseLeave={() => onHoverChange?.(false)}
                aria-label="Sidebar navigasi"
            >
                <nav className="d-flex flex-column">
                    {MENU_ITEMS.map((item) => {
                        const isActive = activeMenu === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelect(item.id)}
                                title={item.label}
                                className={`na-nav-link ${isActive ? 'active' : ''}`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <SidebarIcon item={item} isActive={isActive} />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
}