import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/niceadmin.css';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Test from './Application/Test-page/Test';

function PlaceholderSection({ title, description }) {
    return (
        <div className="na-card p-4">
            <h5 className="fw-bold mb-2" style={{ color: '#012970' }}>
                {title}
            </h5>
            <p className="text-secondary mb-0">{description}</p>
        </div>
    );
}

function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isCompact, setIsCompact] = useState(false);
    const [isHoverPeek, setIsHoverPeek] = useState(false);
    const [activeMenu, setActiveMenu] = useState('Dashboard');

    const handleLogout = () => {
        // Ganti dengan request POST /logout ke Laravel bila autentikasi sudah aktif
        alert('Logout diklik');
    };

    const handleToggleSidebar = () => {
        if (window.innerWidth < 992) {
            setMobileOpen((prev) => !prev);
        } else {
            setIsCompact((prev) => !prev);
            setIsHoverPeek(false);
        }
    };

    const handleSelectMenu = (menu) => {
        setActiveMenu(menu);
        setIsHoverPeek(false);
        if (window.innerWidth < 992) {
            setMobileOpen(false);
        }
    };

    const renderContent = () => {
        switch (activeMenu) {
            case 'Kerjakan Test':
            case 'Kerjakan Tes':
                return <Test onNavigate={handleSelectMenu} />;
            case 'Bank Soal':
                return (
                    <PlaceholderSection
                        title="Bank Soal"
                        description="Kelola daftar soal, pilihan jawaban, kunci jawaban, dan bobot poin."
                    />
                );
            case 'Hasil Test':
            case 'Hasil Tes':
                return (
                    <PlaceholderSection
                        title="Hasil Test"
                        description="Rekap nilai peserta yang tersimpan di tabel attempts."
                    />
                );
            case 'History Test':
                return (
                    <PlaceholderSection
                        title="History Test"
                        description="Riwayat pengerjaan test, waktu submit, dan detail inspeksi sebelumnya."
                    />
                );
            case 'My Profile':
                return (
                    <PlaceholderSection
                        title="My Profile"
                        description="Informasi akun admin/peserta dan pengaturan sesi lokal."
                    />
                );
            case 'Pengaturan':
                return (
                    <PlaceholderSection
                        title="Pengaturan"
                        description="Konfigurasi sistem AOI, preferensi tampilan, dan parameter evaluasi."
                    />
                );
            case 'Dashboard':
            default:
                return (
                    <div className="row g-3">
                        <div className="col-12 col-md-4">
                            <div className="na-card p-3">
                                <div className="small text-muted">Total Soal</div>
                                <div className="fs-4 fw-bold" style={{ color: '#012970' }}>
                                    0
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="na-card p-3">
                                <div className="small text-muted">Percobaan Tes</div>
                                <div className="fs-4 fw-bold" style={{ color: '#012970' }}>
                                    0
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-4">
                            <div className="na-card p-3">
                                <div className="small text-muted">Rata-rata Skor</div>
                                <div className="fs-4 fw-bold" style={{ color: '#012970' }}>
                                    -
                                </div>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    const isHoverExpanded = isCompact && isHoverPeek;

    const mainClasses = [
        'na-main',
        isCompact ? 'is-compact' : '',
        isHoverExpanded ? 'is-hover-expanded' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <>
            <Navbar
                isCompact={isCompact}
                onToggleSidebar={handleToggleSidebar}
                onHoverSidebar={setIsHoverPeek}
                onSelectMenu={handleSelectMenu}
                onLogout={handleLogout}
            />

            <Sidebar
                isOpen={mobileOpen}
                isCompact={isCompact}
                isHoverExpanded={isHoverExpanded}
                onHoverChange={setIsHoverPeek}
                activeMenu={activeMenu}
                onSelectMenu={handleSelectMenu}
                onClose={() => setMobileOpen(false)}
            />

            <div className={mainClasses}>
                <main className="na-content">
                    <div className="na-page-title mb-3">
                        <h1>{activeMenu}</h1>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb small mb-0">
                                <li className="breadcrumb-item">Home</li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    {activeMenu}
                                </li>
                            </ol>
                        </nav>
                    </div>

                    {renderContent()}
                </main>

                <Footer />
            </div>
        </>
    );
}

const rootEl = document.getElementById('app');
if (rootEl) {
    createRoot(rootEl).render(<App />);
}