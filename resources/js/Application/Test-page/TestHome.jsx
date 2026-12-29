import React, { useEffect, useState } from 'react';

function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'OP';
    return parts
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('');
}

function FieldAlert({ message, onClose }) {
    if (!message) return null;

    return (
        <div
            className="alert alert-warning d-inline-flex align-items-center gap-2 py-0 px-2 small mb-0"
            role="alert"
            style={{ fontSize: '0.78rem', lineHeight: 1.4 }}
        >
            <span className="fw-semibold">{message}</span>
            <button
                type="button"
                className="btn-close position-static p-0 flex-shrink-0"
                style={{ width: '0.6rem', height: '0.6rem' }}
                aria-label="Close"
                onClick={onClose}
            />
        </div>
    );
}

function OperatorIdCardVisual({
    name,
    nik,
    avatarUrl,
    onChangeName,
    onChangeNik,
    nikAlertMsg,
    nameAlertMsg,
    onCloseNikAlert,
    onCloseNameAlert,
}) {
    const [logoMissing, setLogoMissing] = useState(false);

    return (
        <div
            className="w-100 rounded-3 bg-white p-4 d-flex flex-column justify-content-between"
            style={{
                border: '1px solid #dbe2ef',
                borderTop: '3px solid #012970',
                boxShadow: '0 4px 14px rgba(1, 41, 112, 0.05)',
            }}
        >
            {/* Header tanpa garis bawah */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center min-w-0">
                    {!logoMissing ? (
                        <img
                            src="/image/logo.png"
                            alt="Logo PT"
                            onError={() => setLogoMissing(true)}
                            className="object-fit-contain flex-shrink-0"
                            style={{ height: '38px', width: 'auto' }}
                        />
                    ) : (
                        <span
                            className="badge text-bg-light border font-monospace fs-6"
                            style={{ color: '#012970' }}
                        >
                            PT
                        </span>
                    )}
                </div>

                <span
                    className="fw-bold text-uppercase"
                    style={{ color: '#012970', letterSpacing: '0.08em', fontSize: '0.9rem' }}
                >
                    Profile
                </span>
            </div>

            {/* Isi: Profil mepet kiri, NIK & Nama sejajar bagian atas profile */}
            <div className="d-flex align-items-start gap-3 w-100">
                {avatarUrl ? (
                    <img
                        src={avatarUrl}
                        alt={name || 'Profil'}
                        className="rounded-3 object-fit-cover flex-shrink-0"
                        style={{
                            width: '144px',
                            height: '162px',
                            border: '1px solid #cbd5e1',
                            backgroundColor: '#f8fafc',
                        }}
                    />
                ) : (
                    <div
                        className="rounded-3 d-flex flex-column align-items-center justify-content-center flex-shrink-0"
                        style={{
                            width: '144px',
                            height: '162px',
                            border: '1px solid #cbd5e1',
                            backgroundColor: '#f1f5f9',
                            color: '#012970',
                        }}
                    >
                        <i className="bi bi-person-fill" style={{ fontSize: '4.2rem', lineHeight: 0.95 }} />
                        <span className="fw-bold font-monospace mt-1 text-secondary">
                            {getInitials(name)}
                        </span>
                    </div>
                )}

                <div className="flex-grow-1 min-w-0 d-flex flex-column gap-2">
                    <div>
                        <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                            <label
                                htmlFor="operatorNikInput"
                                className="form-label fw-semibold mb-0"
                                style={{ color: '#012970', fontSize: '0.92rem' }}
                            >
                                NIK
                            </label>
                            <FieldAlert message={nikAlertMsg} onClose={onCloseNikAlert} />
                        </div>

                        <input
                            id="operatorNikInput"
                            type="text"
                            className={`form-control font-monospace fw-semibold w-100 ${nikAlertMsg ? 'is-invalid' : ''}`}
                            value={nik}
                            onChange={(e) => onChangeNik?.(e.target.value)}
                            placeholder="........"
                            aria-label="NIK"
                        />
                    </div>

                    <div>
                        <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                            <label
                                htmlFor="operatorNameInput"
                                className="form-label fw-semibold mb-0"
                                style={{ color: '#012970', fontSize: '0.92rem' }}
                            >
                                Nama
                            </label>
                            <FieldAlert message={nameAlertMsg} onClose={onCloseNameAlert} />
                        </div>

                        <input
                            id="operatorNameInput"
                            type="text"
                            className={`form-control fw-semibold w-100 ${nameAlertMsg ? 'is-invalid' : ''}`}
                            value={name}
                            onChange={(e) => onChangeName?.(e.target.value)}
                            placeholder="........"
                            aria-label="Nama"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function TestHome({
    questionsCount = 0,
    totalPoints = 0,
    usingSample = false,
    user = null,
    participant,
    onStart,
    onNavigate,
    onIdentityChange,
}) {
    const propName = (user?.name || participant?.name || '').trim();
    const propNik = (user?.nik || user?.code || participant?.code || '').trim();
    const avatarUrl = user?.avatar_url || null;

    const [manualName, setManualName] = useState(propName);
    const [manualNik, setManualNik] = useState(propNik);
    const [nikAlertMsg, setNikAlertMsg] = useState('');
    const [nameAlertMsg, setNameAlertMsg] = useState('');
    const [showSampleAlert, setShowSampleAlert] = useState(usingSample);

    useEffect(() => {
        if (propName) setManualName(propName);
    }, [propName]);

    useEffect(() => {
        if (propNik) setManualNik(propNik);
    }, [propNik]);

    useEffect(() => {
        setShowSampleAlert(usingSample);
    }, [usingSample]);

    const displayName = manualName.trim();
    const displayNik = manualNik.trim();

    const ruleItems = [
        {
            icon: 'bi-zoom-in',
            bg: '#e0f2fe',
            color: '#0369a1',
            title: 'Cek Foto 2D & 3D',
            desc: `Ada ${questionsCount} soal (${totalPoints} poin). Perbesar foto 2D, lihat tanda defect, lalu putar atau reset 3D kalau perlu.`,
        },
        {
            icon: 'bi-check2-square',
            bg: '#dcfce7',
            color: '#15803d',
            title: 'Pilih OK, NG, atau PASS',
            desc: 'Samakan pilihan kamu dengan kondisi barang di layar supaya hasil cek tetap akurat.',
        },
        {
            icon: 'bi-grid-3x3-gap',
            bg: '#fef3c7',
            color: '#b45309',
            title: 'Isi Semua Nomor',
            desc: 'Pastikan semua nomor di grid sudah dijawab sebelum kirim tes.',
        },
        {
            icon: 'bi-shield-check',
            bg: '#ede9fe',
            color: '#6d28d9',
            title: 'Data Latihan Tersimpan',
            desc: 'Data yang diinput dipakai untuk keperluan sesi latihan ini.',
        },
    ];

    const handleNikChange = (value) => {
        setManualNik(value);
        if (nikAlertMsg) setNikAlertMsg('');
        onIdentityChange?.({ nik: value.trim(), name: manualName.trim() });
    };

    const handleNameChange = (value) => {
        setManualName(value);
        if (nameAlertMsg) setNameAlertMsg('');
        onIdentityChange?.({ nik: manualNik.trim(), name: value.trim() });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const nextNikAlert = !displayNik ? 'Please input NIK' : '';
        const nextNameAlert = !displayName ? 'Please input NAMA' : '';

        setNikAlertMsg(nextNikAlert);
        setNameAlertMsg(nextNameAlert);

        if (nextNikAlert || nextNameAlert) {
            return;
        }

        onStart?.({ name: displayName, nik: displayNik });
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {usingSample && showSampleAlert && (
                <div
                    className="alert alert-info d-flex justify-content-between align-items-center gap-2 py-2 px-3 small mb-2"
                    role="alert"
                >
                    <span>
                        Mode contoh aktif — <code>GET /api/questions</code> belum nyambung.
                    </span>
                    <button
                        type="button"
                        className="btn-close position-static p-0 flex-shrink-0"
                        style={{ width: '0.75rem', height: '0.75rem' }}
                        aria-label="Close"
                        onClick={() => setShowSampleAlert(false)}
                    />
                </div>
            )}

            <div className="row g-2 align-items-start">
                {/* Grid 1 (Kiri): Memanjang ke bawah sesuai isi + Back & Mulai Test di pojok kiri/kanan bawah */}
                <div className="col-12 col-lg-6">
                    <div
                        className="w-100 rounded-3 bg-white p-4 p-lg-5 d-flex flex-column justify-content-between"
                        style={{
                            minHeight: '420px',
                            border: '1px solid #dbe2ef',
                            borderTop: '3px solid #012970',
                            boxShadow: '0 4px 14px rgba(1, 41, 112, 0.05)',
                        }}
                    >
                        <div>
                            <h4 className="fw-bold mb-3" style={{ color: '#0f172a', lineHeight: 1.25 }}>
                                Surat Aturan Tes
                            </h4>

                            <p className="mb-4" style={{ color: '#0f172a', fontSize: '1rem', lineHeight: 1.7 }}>
                                Silakan periksa setiap soal dengan teliti sebelum memulai tes dan
                                pastikan seluruh penilaian sudah sesuai sebelum dikirim.
                            </p>

                            <div className="row g-4 mb-4">
                                {ruleItems.map((item) => (
                                    <div key={item.title} className="col-12 col-sm-6">
                                        <div className="d-flex align-items-start gap-3">
                                            <div
                                                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                style={{
                                                    width: '48px',
                                                    height: '48px',
                                                    backgroundColor: item.bg,
                                                    color: item.color,
                                                }}
                                            >
                                                <i className={`bi ${item.icon} fs-4`} />
                                            </div>
                                            <div className="min-w-0">
                                                <div
                                                    className="fw-bold mb-1"
                                                    style={{ color: '#0f172a', fontSize: '1rem' }}
                                                >
                                                    {item.title}
                                                </div>
                                                <div
                                                    style={{
                                                        color: '#0f172a',
                                                        fontSize: '0.93rem',
                                                        lineHeight: 1.55,
                                                    }}
                                                >
                                                    {item.desc}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="d-flex justify-content-between align-items-end gap-2 mt-auto pt-3">
                            {onNavigate ? (
                                <button
                                    type="button"
                                    className="btn btn-secondary px-3"
                                    onClick={() => onNavigate('Dashboard')}
                                >
                                    <i className="bi bi-arrow-left me-1" />
                                    Back
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-secondary px-3"
                                    onClick={() => window.history.back()}
                                >
                                    <i className="bi bi-arrow-left me-1" />
                                    Back
                                </button>
                            )}

                            <button type="submit" className="btn btn-primary px-4 fw-semibold">
                                Mulai Test
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid 2 (Kanan): Card Profile */}
                <div className="col-12 col-lg-6">
                    <OperatorIdCardVisual
                        name={manualName}
                        nik={manualNik}
                        avatarUrl={avatarUrl}
                        onChangeName={handleNameChange}
                        onChangeNik={handleNikChange}
                        nikAlertMsg={nikAlertMsg}
                        nameAlertMsg={nameAlertMsg}
                        onCloseNikAlert={() => setNikAlertMsg('')}
                        onCloseNameAlert={() => setNameAlertMsg('')}
                    />
                </div>
            </div>
        </form>
    );
}