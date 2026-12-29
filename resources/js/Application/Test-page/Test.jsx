import React, { useEffect, useMemo, useState } from 'react';
import Aoi3DCanvas from '../Aoi3DCanvas';
import TestHome from './TestHome';

const JUDGEMENT_OPTIONS = [
    {
        key: 'OK',
        label: 'OK',
        sub: 'PASS IPC',
        desc: 'Solder fillet & posisi normal',
        color: '#16a34a',
        softBg: 'rgba(22, 163, 74, 0.14)',
    },
    {
        key: 'NG',
        label: 'NG',
        sub: 'REJECT / REWORK',
        desc: 'Defect terdeteksi, perlu tindakan',
        color: '#dc2626',
        softBg: 'rgba(220, 38, 38, 0.14)',
    },
    {
        key: 'PASS',
        label: 'PASS',
        sub: 'WAIVED / VERIFIED',
        desc: 'Lolos cross-check & verifikasi',
        color: '#2563eb',
        softBg: 'rgba(37, 99, 235, 0.14)',
    },
];

const SAMPLE_QUESTIONS = [
    {
        id: 1,
        code: 'AOI-01',
        component: 'R104 (0402)',
        defect_type: 'tombstone',
        defect_hint: 'Cek posisi pad & solder fillet',
        question_text: 'Berdasarkan foto dan tampilan 3D area R104, apa judgement SMT AOI yang tepat?',
        image_url: null,
        defect_marker: { x: 56, y: 48, label: 'Tombstone Check' },
        points: 10,
    },
    {
        id: 2,
        code: 'AOI-02',
        component: 'U12 (QFP-64)',
        defect_type: 'bridge',
        defect_hint: 'Periksa solder bridge antar kaki IC',
        question_text: 'Hasil verifikasi visual + 3D pada pin 14-18 U12 menunjukkan kondisi apa?',
        image_url: null,
        defect_marker: { x: 42, y: 60, label: 'Bridge Candidate' },
        points: 10,
    },
    {
        id: 3,
        code: 'AOI-03',
        component: 'C208 (0603)',
        defect_type: 'none',
        defect_hint: 'Cek polaritas & tinggi komponen',
        question_text: 'Tentukan judgement akhir untuk inspeksi C208 berikut.',
        image_url: null,
        defect_marker: { x: 50, y: 50, label: 'Normal Fillet' },
        points: 10,
    },
];

const SAMPLE_KEY = { 1: 'NG', 2: 'NG', 3: 'OK' };

const getQuestionBadgeClass = (answer, isCurrent) => {
    if (isCurrent) return 'btn-dark';
    if (answer === 'OK') return 'btn-success';
    if (answer === 'NG') return 'btn-danger';
    if (answer === 'PASS') return 'btn-primary';
    return 'btn-outline-secondary';
};

function AoiPhotoGraphic({ question }) {
    const isIC = /qfp|ic|u\d+/i.test(question.component || '');
    const defect = question.defect_type || 'none';

    return (
        <svg
            viewBox="0 0 640 420"
            className="w-100 h-100 d-block"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={`Foto AOI ${question.component}`}
        >
            <defs>
                <pattern id="aoiGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
                </pattern>
                <linearGradient id="pcbGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0f5132" />
                    <stop offset="100%" stopColor="#06351f" />
                </linearGradient>
            </defs>

            <rect width="640" height="420" fill="#090d16" />
            <rect x="36" y="32" width="568" height="356" rx="14" fill="url(#pcbGrad)" stroke="#1f7a52" strokeWidth="2" />
            <rect x="36" y="32" width="568" height="356" rx="14" fill="url(#aoiGrid)" />

            <path d="M 36 140 H 180 V 195 H 235" fill="none" stroke="#c2822d" strokeWidth="8" opacity="0.65" />
            <path d="M 604 275 H 460 V 225 H 405" fill="none" stroke="#c2822d" strokeWidth="8" opacity="0.65" />

            {isIC ? (
                <g transform="translate(320, 210)">
                    {[-78, -52, -26, 0, 26, 52, 78].map((pos) => (
                        <React.Fragment key={pos}>
                            <rect x={pos - 5} y="-118" width="10" height="34" rx="2" fill="#e2e8f0" />
                            <rect x={pos - 5} y="84" width="10" height="34" rx="2" fill="#e2e8f0" />
                            <rect x="-118" y={pos - 5} width="34" height="10" rx="2" fill="#e2e8f0" />
                            <rect x="84" y={pos - 5} width="34" height="10" rx="2" fill="#e2e8f0" />
                        </React.Fragment>
                    ))}
                    {defect === 'bridge' && (
                        <rect x="-6" y="86" width="38" height="24" rx="6" fill="#ef4444" opacity="0.92" />
                    )}
                    <rect x="-86" y="-86" width="172" height="172" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="3" />
                    <circle cx="-58" cy="-58" r="9" fill="#94a3b8" />
                </g>
            ) : (
                <g transform="translate(320, 210)">
                    <rect x="-155" y="-56" width="84" height="112" rx="8" fill="#d97706" />
                    <rect x="71" y="-56" width="84" height="112" rx="8" fill="#d97706" />
                    <rect x="-126" y="-44" width="46" height="88" rx="10" fill="#e2e8f0" opacity="0.9" />
                    <rect x="80" y="-44" width="46" height="88" rx="10" fill="#e2e8f0" opacity="0.9" />
                    <g transform={defect === 'tombstone' ? 'rotate(-24) translate(0, -14)' : ''}>
                        <rect x="-92" y="-48" width="184" height="96" rx="8" fill="#334155" stroke="#64748b" strokeWidth="3" />
                        <rect x="-92" y="-48" width="28" height="96" rx="4" fill="#cbd5e1" />
                        <rect x="64" y="-48" width="28" height="96" rx="4" fill="#cbd5e1" />
                    </g>
                </g>
            )}

            <line x1="320" y1="32" x2="320" y2="388" stroke="rgba(56,189,248,0.35)" strokeDasharray="6 6" />
            <line x1="36" y1="210" x2="604" y2="210" stroke="rgba(56,189,248,0.35)" strokeDasharray="6 6" />
        </svg>
    );
}

function PhotoViewer({ question, zoom, showMarker, onZoomIn, onZoomOut, onToggleMarker }) {
    return (
        <div className="d-flex flex-column h-100">
            <div
                className="position-relative rounded-3 overflow-hidden border bg-dark flex-grow-1"
                style={{ minHeight: '420px' }}
            >
                <div
                    className="w-100 h-100"
                    style={{
                        transform: `scale(${zoom})`,
                        transformOrigin: 'center center',
                        transition: 'transform 0.15s ease',
                    }}
                >
                    {question.image_url ? (
                        <img
                            src={question.image_url}
                            alt={`Foto AOI ${question.component}`}
                            className="w-100 h-100 object-fit-cover d-block"
                        />
                    ) : (
                        <AoiPhotoGraphic question={question} />
                    )}
                </div>

                {showMarker && question.defect_marker && (
                    <div
                        style={{
                            position: 'absolute',
                            left: `${question.defect_marker.x}%`,
                            top: `${question.defect_marker.y}%`,
                            transform: 'translate(-50%, -50%)',
                            pointerEvents: 'none',
                        }}
                    >
                        <span
                            className="d-inline-block rounded-circle border border-2 border-warning"
                            style={{ width: '38px', height: '38px', backgroundColor: 'rgba(239, 68, 68, 0.25)' }}
                        />
                        <span className="badge text-bg-dark border border-warning mt-1 d-block">
                            {question.defect_marker.label}
                        </span>
                    </div>
                )}

                <span className="position-absolute top-0 start-0 m-2 badge text-bg-dark bg-opacity-75">
                    FOTO AOI • {question.component}
                </span>
                <span className="position-absolute bottom-0 end-0 m-2 badge text-bg-dark bg-opacity-75">
                    Zoom {Math.round(zoom * 100)}%
                </span>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-2">
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onZoomIn} title="Zoom in">
                    <i className="bi bi-zoom-in" />
                </button>
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onZoomOut} title="Zoom out">
                    <i className="bi bi-zoom-out" />
                </button>
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onToggleMarker}>
                    {showMarker ? 'Sembunyikan Marker' : 'Tampilkan Marker'}
                </button>
            </div>
        </div>
    );
}

function JudgementConsole({ value, onChange }) {
    return (
        <div className="p-3 rounded-3 border bg-light mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small fw-bold text-uppercase" style={{ color: '#012970', letterSpacing: '0.05em' }}>
                    <i className="bi bi-cpu me-1" />
                    AOI Judgement Console
                </span>
                <span className="small text-muted">Pilih salah satu status</span>
            </div>

            <div className="row g-2">
                {JUDGEMENT_OPTIONS.map((opt) => {
                    const active = value === opt.key;
                    return (
                        <div className="col-12 col-sm-4" key={opt.key}>
                            <button
                                type="button"
                                onClick={() => onChange(opt.key)}
                                className="w-100 text-start p-3 rounded-3"
                                style={{
                                    border: `2px solid ${active ? opt.color : '#cbd5e1'}`,
                                    backgroundColor: active ? opt.color : '#ffffff',
                                    color: active ? '#ffffff' : '#0f172a',
                                    boxShadow: active ? `0 8px 20px ${opt.softBg}` : 'none',
                                    transition: 'all 0.14s ease',
                                    cursor: 'pointer',
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center mb-1">
                                    <span className="fw-bold fs-5">{opt.label}</span>
                                    <span
                                        className="badge"
                                        style={{
                                            backgroundColor: active ? 'rgba(255,255,255,0.22)' : '#f1f5f9',
                                            color: active ? '#ffffff' : '#475569',
                                        }}
                                    >
                                        {opt.sub}
                                    </span>
                                </div>
                                <div className="small" style={{ opacity: active ? 0.92 : 0.7 }}>
                                    {opt.desc}
                                </div>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function QuestionGridBottom({ questions, answers, currentIndex, onSelectIndex }) {
    const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
    const progress = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;

    return (
        <div className="p-3 rounded-3 border bg-light mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span className="small fw-bold text-uppercase" style={{ color: '#012970', letterSpacing: '0.05em' }}>
                    <i className="bi bi-grid-3x3-gap me-1" />
                    Grid Nomor Inspeksi
                </span>
                <span className="small text-muted">
                    Terjudge {answeredCount} dari {questions.length} item ({progress}%)
                </span>
            </div>

            <div className="progress mb-3" style={{ height: '8px' }}>
                <div className="progress-bar" role="progressbar" style={{ width: `${progress}%` }} />
            </div>

            <div className="d-flex flex-wrap gap-2">
                {questions.map((q, idx) => (
                    <button
                        key={q.id}
                        type="button"
                        className={`btn btn-sm ${getQuestionBadgeClass(answers[q.id], idx === currentIndex)}`}
                        style={{ minWidth: '72px' }}
                        onClick={() => onSelectIndex(idx)}
                    >
                        #{idx + 1} {answers[q.id] ? `• ${answers[q.id]}` : ''}
                    </button>
                ))}
            </div>
        </div>
    );
}

function ResultSummary({ result, onReset }) {
    return (
        <div className="na-card p-4">
            <div className="d-flex align-items-center gap-2 mb-3">
                <i className="bi bi-check-circle-fill text-success fs-3" />
                <div>
                    <h5 className="fw-bold mb-0" style={{ color: '#012970' }}>Judgement SMT AOI Tersimpan</h5>
                    <div className="small text-muted">Operator: <strong>{result.participant_name}</strong></div>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-12 col-sm-6">
                    <div className="border rounded-3 p-3 bg-light">
                        <div className="small text-muted">Skor Akurasi</div>
                        <div className="fs-3 fw-bold text-primary">{result.score}</div>
                    </div>
                </div>
                <div className="col-12 col-sm-6">
                    <div className="border rounded-3 p-3 bg-light">
                        <div className="small text-muted">Total Poin Maksimal</div>
                        <div className="fs-3 fw-bold" style={{ color: '#012970' }}>{result.total_points}</div>
                    </div>
                </div>
            </div>

            {result.source === 'local-preview' && (
                <div className="alert alert-warning small">
                    Endpoint <code>POST /api/attempts</code> belum aktif; skor dihitung sementara di lokal.
                </div>
            )}

            <button type="button" className="btn btn-primary" onClick={onReset}>
                <i className="bi bi-arrow-repeat me-1" />
                Kembali ke Pembukaan Tes
            </button>
        </div>
    );
}

export default function Test({ apiBase = '', onNavigate }) {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [usingSample, setUsingSample] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [started, setStarted] = useState(false);
    const [participant, setParticipant] = useState({ name: '', code: '' });
    const [answers, setAnswers] = useState({});
    const [remarks, setRemarks] = useState({});
    const [currentIndex, setCurrentIndex] = useState(0);

    const [zoom, setZoom] = useState(1);
    const [showMarker, setShowMarker] = useState(true);
    const [reset3DSignal, setReset3DSignal] = useState(0);

    const [submitting, setSubmitting] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        let active = true;

        (async () => {
            try {
                const res = await fetch(`${apiBase}/api/questions?category=smt_aoi`, {
                    headers: { Accept: 'application/json' },
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const data = await res.json();
                const list = Array.isArray(data) ? data : (data.data ?? []);
                if (!active) return;

                setQuestions(list.length ? list : SAMPLE_QUESTIONS);
                setUsingSample(!list.length);
            } catch {
                if (!active) return;
                setQuestions(SAMPLE_QUESTIONS);
                setUsingSample(true);
            } finally {
                if (active) setLoading(false);
            }
        })();

        return () => {
            active = false;
        };
    }, [apiBase]);

    useEffect(() => {
        setZoom(1);
        setReset3DSignal((n) => n + 1);
    }, [currentIndex]);

    const currentQuestion = questions[currentIndex] ?? null;
    const totalPoints = useMemo(
        () => questions.reduce((sum, q) => sum + (q.points ?? 1), 0),
        [questions]
    );

    const handleStartTest = () => {
    setErrorMsg('');
    if (!participant.name.trim() || !participant.code.trim()) {
        setErrorMsg('Nama dan NIK wajib diisi sebelum memulai tes.');
        return;
    }
    setStarted(true);
};

    const handleBackToIntro = () => {
        setErrorMsg('');
        setStarted(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        if (!participant.name.trim()) {
            setErrorMsg('Nama operator / peserta wajib diisi sebelum submit judgement.');
            return;
        }

        setSubmitting(true);
        const payload = {
            participant_name: participant.name.trim(),
            participant_code: participant.code.trim() || null,
            module: 'smt_aoi',
            answers,
            remarks,
        };

        try {
            const res = await fetch(`${apiBase}/api/attempts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            const attempt = data.data ?? data;
            setResult({
                participant_name: attempt.participant_name ?? payload.participant_name,
                score: attempt.score ?? 0,
                total_points: attempt.total_points ?? totalPoints,
                source: 'server',
            });
        } catch {
            const score = questions.reduce(
                (sum, q) => (answers[q.id] === SAMPLE_KEY[q.id] ? sum + (q.points ?? 1) : sum),
                0
            );
            setResult({
                participant_name: payload.participant_name,
                score,
                total_points: totalPoints,
                source: 'local-preview',
            });
        } finally {
            setSubmitting(false);
        }
    };

    const handleReset = () => {
        setAnswers({});
        setRemarks({});
        setCurrentIndex(0);
        setResult(null);
        setStarted(false);
        setErrorMsg('');
    };

    if (loading) {
        return (
            <div className="na-card p-4 text-center">
                <div className="spinner-border text-primary mb-2" role="status" />
                <div className="text-secondary small">Memuat data inspeksi SMT AOI...</div>
            </div>
        );
    }

    if (result) {
        return <ResultSummary result={result} onReset={handleReset} />;
    }

    if (!started) {
        return (
            <TestHome
                questionsCount={questions.length}
                totalPoints={totalPoints}
                usingSample={usingSample}
                participant={participant}
                errorMsg={errorMsg}
                onChangeParticipant={setParticipant}
                onStart={handleStartTest}
                onNavigate={onNavigate}
            />
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            {errorMsg && <div className="alert alert-danger py-2 small">{errorMsg}</div>}

            <div className="na-card p-3 mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div className="small">
                    <span className="text-muted me-1">Operator:</span>
                    <strong>{participant.name}</strong>
                    {participant.code && (
                        <span className="badge text-bg-light border ms-2">{participant.code}</span>
                    )}
                </div>
                <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={handleBackToIntro}
                >
                    <i className="bi bi-box-arrow-left me-1" />
                    Pembukaan
                </button>
            </div>

            {currentQuestion && (
                <div className="na-card p-4">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                        <div>
                            <span className="badge text-bg-dark me-2">{currentQuestion.code}</span>
                            <span className="fw-bold" style={{ color: '#012970' }}>
                                {currentQuestion.component}
                            </span>
                        </div>
                        <span className="small text-muted">
                            Soal {currentIndex + 1}/{questions.length} • {currentQuestion.points ?? 1} poin
                        </span>
                    </div>

                    <div className="row g-3 mb-4 align-items-stretch">
                        <div className="col-12 col-lg-6 d-flex flex-column">
                            <PhotoViewer
                                question={currentQuestion}
                                zoom={zoom}
                                showMarker={showMarker}
                                onZoomIn={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                                onZoomOut={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                                onToggleMarker={() => setShowMarker((m) => !m)}
                            />
                        </div>

                        <div className="col-12 col-lg-6 d-flex flex-column">
                            <div className="flex-grow-1" style={{ minHeight: '420px' }}>
                                <Aoi3DCanvas
                                    componentName={currentQuestion.component}
                                    defectType={currentQuestion.defect_type}
                                    resetSignal={reset3DSignal}
                                />
                            </div>
                            <div className="d-flex gap-2 mt-2">
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary"
                                    onClick={() => setReset3DSignal((n) => n + 1)}
                                >
                                    <i className="bi bi-arrow-counterclockwise me-1" />
                                    Reset Kamera 3D
                                </button>
                            </div>
                        </div>
                    </div>

                    <h6 className="fw-bold mb-1" style={{ color: '#012970' }}>
                        {currentQuestion.question_text}
                    </h6>
                    {currentQuestion.defect_hint && (
                        <div className="small text-muted mb-3">Fokus cek: {currentQuestion.defect_hint}</div>
                    )}

                    <JudgementConsole
                        value={answers[currentQuestion.id]}
                        onChange={(val) =>
                            setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }))
                        }
                    />

                    <div className="mb-4">
                        <label className="form-label small fw-semibold">Catatan Verifikasi (Opsional)</label>
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Contoh: solder bridge pin 15 / false call"
                            value={remarks[currentQuestion.id] ?? ''}
                            onChange={(e) =>
                                setRemarks((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
                            }
                        />
                    </div>

                    <QuestionGridBottom
                        questions={questions}
                        answers={answers}
                        currentIndex={currentIndex}
                        onSelectIndex={setCurrentIndex}
                    />

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-3 border-top">
                        <div className="d-flex gap-2">
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                disabled={currentIndex === 0}
                                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                            >
                                <i className="bi bi-arrow-left me-1" />
                                Sebelumnya
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-primary"
                                disabled={currentIndex >= questions.length - 1}
                                onClick={() =>
                                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                                }
                            >
                                Berikutnya
                                <i className="bi bi-arrow-right ms-1" />
                            </button>
                        </div>

                        <button type="submit" className="btn btn-success px-4" disabled={submitting}>
                            <i className="bi bi-check2-square me-1" />
                            {submitting ? 'Menyimpan...' : 'Submit Semua Judgement'}
                        </button>
                    </div>
                </div>
            )}
        </form>
    );
}