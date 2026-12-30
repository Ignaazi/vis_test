import React, { useEffect, useMemo, useRef, useState } from 'react';
import ApexCharts from 'apexcharts';

const THEME_FONT = 'inherit';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const TARGET_SCORE = 80;

const BAR_COLORS = [
    '#012970',
    '#0b3c91',
    '#144fb0',
    '#1d63cf',
    '#2577e8',
    '#1e88e5',
    '#0ea5e9',
    '#06b6d4',
    '#14b8a6',
    '#10b981',
    '#2563eb',
    '#012970',
];

const RAINBOW_COLORS = [
    '#ef4444', // Jan - Merah
    '#f97316', // Feb - Oranye
    '#f59e0b', // Mar - Amber
    '#eab308', // Apr - Kuning
    '#84cc16', // Mei - Lime
    '#10b981', // Jun - Emerald
    '#06b6d4', // Jul - Cyan
    '#0ea5e9', // Agu - Sky
    '#3b82f6', // Sep - Blue
    '#6366f1', // Okt - Indigo
    '#8b5cf6', // Nov - Violet
    '#ec4899', // Des - Pink
];

const DEFAULT_HISTORY = [
    { id: 1, nik: '24096065', nama: 'Rizky Pratama', nilai: 96, status: 'PASSED', date: '2026-12-29' },
    { id: 2, nik: '24096112', nama: 'Nadia Putri', nilai: 90, status: 'PASSED', date: '2026-12-29' },
    { id: 3, nik: '24096188', nama: 'Bima Saputra', nilai: 72, status: 'REVISION', date: '2026-12-28' },
    { id: 4, nik: '24096204', nama: 'Siti Rahmawati', nilai: 88, status: 'PASSED', date: '2026-12-27' },
    { id: 5, nik: '24096255', nama: 'Dimas Nugroho', nilai: 76, status: 'REVISION', date: '2026-12-26' },
    { id: 6, nik: '24096281', nama: 'Fajar Hidayat', nilai: 94, status: 'PASSED', date: '2026-12-25' },
    { id: 7, nik: '24096309', nama: 'Aulia Zahra', nilai: 84, status: 'PASSED', date: '2026-12-24' },
    { id: 8, nik: '24096342', nama: 'Hendra Wijaya', nilai: 68, status: 'REVISION', date: '2026-12-23' },
    { id: 9, nik: '24096377', nama: 'Dewi Lestari', nilai: 92, status: 'PASSED', date: '2026-12-22' },
    { id: 10, nik: '24096401', nama: 'Agus Setiawan', nilai: 79, status: 'REVISION', date: '2026-12-21' },
    { id: 11, nik: '24096438', nama: 'Putri Maharani', nilai: 97, status: 'PASSED', date: '2026-12-20' },
    { id: 12, nik: '24096490', nama: 'Yusuf Maulana', nilai: 86, status: 'PASSED', date: '2026-12-19' },
];

const DEFAULT_STATS = {
    totalTests: 128,
    passedCount: 109,
    failedCount: 19,
    avgScore: 91.4,
    monthlyAvgScores: [82, 85, 78, 88, 91, 86, 79, 90, 93, 89, 92, 94],
    monthlyEmployees: [14, 18, 12, 22, 26, 19, 15, 24, 28, 21, 25, 30],
    history: DEFAULT_HISTORY,
};

function ApexChartBox({ options, height = 340 }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return undefined;

        const chart = new ApexCharts(el, options);
        chart.render();

        return () => {
            chart.destroy();
        };
    }, [options]);

    return (
        <div
            ref={containerRef}
            style={{
                width: '100%',
                minHeight: `${height}px`,
                fontFamily: THEME_FONT,
            }}
        />
    );
}

function SortArrows({ active, direction }) {
    return (
        <span
            className="d-inline-flex flex-column ms-2"
            style={{ lineHeight: 0.65, fontSize: '0.62rem', color: '#94a3b8' }}
        >
            <i
                className="bi bi-caret-up-fill"
                style={{ color: active && direction === 'asc' ? '#012970' : '#cbd5e1' }}
            />
            <i
                className="bi bi-caret-down-fill"
                style={{ color: active && direction === 'desc' ? '#012970' : '#cbd5e1' }}
            />
        </span>
    );
}

export default function DashboardHome({
    stats = DEFAULT_STATS,
    onNavigate,
    onStartTest,
}) {
    const data = { ...DEFAULT_STATS, ...stats };
    const initialHistory = useMemo(
        () => (Array.isArray(data.history) ? data.history : DEFAULT_HISTORY),
        [data.history]
    );

    const [rows, setRows] = useState(initialHistory);
    const [search, setSearch] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [page, setPage] = useState(1);
    const [sortKey, setSortKey] = useState('id');
    const [sortDir, setSortDir] = useState('asc');

    useEffect(() => {
        setRows(initialHistory);
        setPage(1);
    }, [initialHistory]);

    const passRate =
        data.totalTests > 0 ? Math.round((data.passedCount / data.totalTests) * 100) : 0;

    const handleGoTest = () => {
        if (onStartTest) {
            onStartTest();
            return;
        }
        onNavigate?.('Kerjakan Test');
    };

    const cards = [
        {
            title: 'Total Soal',
            value: data.totalTests,
            actionLabel: 'Mulai Test',
            icon: 'bi-journal-check',
            color: '#0d6efd',
            onClick: handleGoTest,
        },
        {
            title: 'Rata-rata Nilai',
            value: `${data.avgScore}%`,
            actionLabel: 'Lihat Hasil',
            icon: 'bi-award',
            color: '#f59e0b',
            onClick: () => onNavigate?.('Hasil Test'),
        },
        {
            title: 'Passed',
            value: `${passRate}%`,
            actionLabel: 'Riwayat Test',
            icon: 'bi-patch-check',
            color: '#10b981',
            onClick: () => onNavigate?.('History Test'),
        },
        {
            title: 'Remedial',
            value: data.failedCount,
            actionLabel: 'Bank Soal',
            icon: 'bi-exclamation-circle',
            color: '#ef4444',
            onClick: () => onNavigate?.('Bank Soal'),
        },
    ];

    const monthlyChartOptions = useMemo(
        () => ({
            series: [
                {
                    name: 'Rata-rata Nilai',
                    data: data.monthlyAvgScores,
                },
            ],
            chart: {
                type: 'bar',
                height: 340,
                fontFamily: THEME_FONT,
                toolbar: { show: false },
            },
            colors: BAR_COLORS,
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '58%',
                    borderRadius: 4,
                    borderRadiusApplication: 'end',
                    distributed: true,
                },
            },
            dataLabels: {
                enabled: false,
            },
            stroke: {
                show: true,
                width: 2,
                colors: ['transparent'],
            },
            xaxis: {
                categories: MONTHS,
                labels: {
                    style: { colors: '#0f172a', fontSize: '12px' },
                },
                axisBorder: { color: '#dbe2ef' },
                axisTicks: { color: '#dbe2ef' },
            },
            yaxis: {
                min: 0,
                max: 100,
                tickAmount: 5,
                title: {
                    text: 'Nilai Rata-rata',
                    style: { color: '#0f172a', fontWeight: 600, fontSize: '12px' },
                },
                labels: {
                    style: { colors: '#0f172a', fontSize: '12px' },
                },
            },
            annotations: {
                yaxis: [
                    {
                        y: TARGET_SCORE,
                        borderColor: '#FF0000',
                        strokeDashArray: 0,
                        borderWidth: 3,
                        label: {
                            borderColor: '#FF0000',
                            style: {
                                color: '#ffffff',
                                background: '#FF0000',
                                fontSize: '11px',
                                fontWeight: 600,
                            },
                            text: 'Target Min 80',
                        },
                    },
                ],
            },
            grid: {
                borderColor: '#e2e8f0',
                strokeDashArray: 4,
            },
            legend: {
                show: false,
            },
            fill: {
                opacity: 1,
            },
            tooltip: {
                theme: 'light',
                y: {
                    formatter: (val) => `${val}`,
                },
            },
        }),
        [data.monthlyAvgScores]
    );

    const employeePieOptions = useMemo(
        () => ({
            series: data.monthlyEmployees,
            chart: {
                type: 'pie',
                height: 340,
                fontFamily: THEME_FONT,
            },
            labels: MONTHS,
            colors: RAINBOW_COLORS,
            stroke: {
                width: 2,
                colors: ['#ffffff'],
            },
            dataLabels: {
                enabled: true,
                formatter: (val) => `${Math.round(val)}%`,
                style: {
                    fontSize: '11px',
                    fontWeight: 600,
                    colors: ['#ffffff'],
                },
            },
            legend: {
                position: 'bottom',
                fontSize: '12px',
                labels: { colors: '#0f172a' },
            },
            tooltip: {
                theme: 'light',
                y: {
                    formatter: (val) => `${val} karyawan`,
                },
            },
        }),
        [data.monthlyEmployees]
    );

    const filteredAndSorted = useMemo(() => {
        const q = search.trim().toLowerCase();
        const filtered = q
            ? rows.filter((r) =>
                  [r.id, r.nik, r.nama, r.nilai, r.status, r.date]
                      .some((v) => String(v ?? '').toLowerCase().includes(q))
              )
            : rows;

        return [...filtered].sort((a, b) => {
            const av = a[sortKey];
            const bv = b[sortKey];
            if (typeof av === 'number' && typeof bv === 'number') {
                return sortDir === 'asc' ? av - bv : bv - av;
            }
            const cmp = String(av ?? '').localeCompare(String(bv ?? ''), 'id', { numeric: true });
            return sortDir === 'asc' ? cmp : -cmp;
        });
    }, [rows, search, sortKey, sortDir]);

    const totalEntries = filteredAndSorted.length;
    const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
    const currentPage = Math.min(page, totalPages);
    const startIdx = (currentPage - 1) * pageSize;
    const pagedRows = filteredAndSorted.slice(startIdx, startIdx + pageSize);

    const handleSort = (key) => {
        if (sortKey === key) {
            setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortKey(key);
            setSortDir('asc');
        }
        setPage(1);
    };

    const handleDeleteRow = (id) => {
        setRows((prev) => prev.filter((item) => item.id !== id));
    };

    const columns = [
        { key: 'id', label: 'id' },
        { key: 'nik', label: 'nik' },
        { key: 'nama', label: 'nama' },
        { key: 'nilai', label: 'nilai' },
        { key: 'status', label: 'status' },
        { key: 'date', label: 'date' },
    ];

    return (
        <div style={{ fontFamily: THEME_FONT, color: '#0f172a' }}>
            {/* 4 Kartu KPI */}
            <div className="row g-3 mb-3">
                {cards.map((card) => (
                    <div key={card.title} className="col-12 col-sm-6 col-xl-3">
                        <div
                            role="button"
                            tabIndex={0}
                            onClick={card.onClick}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    card.onClick?.();
                                }
                            }}
                            className="h-100 rounded-3 text-white d-flex flex-column justify-content-between overflow-hidden"
                            style={{
                                backgroundColor: card.color,
                                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
                                cursor: 'pointer',
                                minHeight: '150px',
                            }}
                        >
                            <div className="p-4 pb-3 d-flex justify-content-between align-items-center gap-3">
                                <div className="min-w-0">
                                    <div
                                        className="fw-semibold mb-1"
                                        style={{ fontSize: '0.9rem', opacity: 0.96 }}
                                    >
                                        {card.title}
                                    </div>
                                    <div
                                        className="fw-bold"
                                        style={{ fontSize: '1.9rem', lineHeight: 1.1 }}
                                    >
                                        {card.value}
                                    </div>
                                </div>

                                <i
                                    className={`bi ${card.icon} flex-shrink-0`}
                                    style={{ fontSize: '2.25rem', opacity: 0.72 }}
                                />
                            </div>

                            <div
                                className="mx-4 py-2 d-flex justify-content-between align-items-center"
                                style={{
                                    borderTop: '1px solid rgba(255, 255, 255, 0.28)',
                                    fontSize: '0.86rem',
                                }}
                            >
                                <span className="fw-medium">{card.actionLabel}</span>
                                <i className="bi bi-chevron-right" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Grid 2 Chart: Kiri Bar Gradasi Biru-Teal + Target Oren Solid, Kanan Pie Chart Rainbow */}
            <div className="row g-3 mb-3">
                <div className="col-12 col-lg-7">
                    <div
                        className="h-100 rounded-3 bg-white p-4"
                        style={{
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                        }}
                    >
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div>
                                <h5 className="fw-bold mb-0" style={{ color: '#0f172a' }}>
                                    Rata-rata Nilai
                                </h5>
                                <small className="text-secondary">
                                    Perbandingan nilai rata-rata karyawan
                                </small>
                            </div>
                        </div>

                        <ApexChartBox options={monthlyChartOptions} height={340} />
                    </div>
                </div>

                <div className="col-12 col-lg-5">
                    <div
                        className="h-100 rounded-3 bg-white p-4"
                        style={{
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                        }}
                    >
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div>
                                <h5 className="fw-bold mb-0" style={{ color: '#0f172a' }}>
                                    Persentase penyelesaian
                                </h5>
                                <small className="text-secondary">
                                    Total karyawan yang mengerjakan
                                </small>
                            </div>
                        </div>

                        <ApexChartBox options={employeePieOptions} height={340} />
                    </div>
                </div>
            </div>

            {/* SB Admin Pro Extended DataTables */}
            <div
                className="rounded-3 bg-white overflow-hidden"
                style={{
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                }}
            >
                <div
                    className="px-4 py-3 fw-semibold"
                    style={{
                        color: '#012970',
                        borderBottom: '1px solid #e2e8f0',
                        fontSize: '1rem',
                    }}
                >
                    History Test Karyawan
                </div>

                <div className="p-4">
                    {/* Controls: entries per page & search */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
                        <div className="d-flex align-items-center gap-2 text-secondary" style={{ fontSize: '0.9rem' }}>
                            <select
                                className="form-select form-select-sm"
                                style={{ width: '76px', borderColor: '#cbd5e1' }}
                                value={pageSize}
                                onChange={(e) => {
                                    setPageSize(Number(e.target.value));
                                    setPage(1);
                                }}
                                aria-label="Entries per page"
                            >
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                            </select>
                            <span>entries per page</span>
                        </div>

                        <div style={{ width: '220px', maxWidth: '100%' }}>
                            <input
                                type="search"
                                className="form-control form-control-sm"
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                style={{ borderColor: '#cbd5e1' }}
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <div className="table-responsive">
                        <table
                            className="table mb-0 align-middle"
                            style={{
                                border: '1px solid #e2e8f0',
                                fontSize: '0.9rem',
                                color: '#334155',
                            }}
                        >
                            <thead>
                                <tr style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #cbd5e1' }}>
                                    {columns.map((col) => (
                                        <th
                                            key={col.key}
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => handleSort(col.key)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    handleSort(col.key);
                                                }
                                            }}
                                            className="py-3 px-3 fw-semibold user-select-none"
                                            style={{
                                                borderRight: '1px solid #e2e8f0',
                                                color: '#1e293b',
                                                cursor: 'pointer',
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            <span className="d-inline-flex align-items-center">
                                                {col.label}
                                                <SortArrows active={sortKey === col.key} direction={sortDir} />
                                            </span>
                                        </th>
                                    ))}
                                    <th
                                        className="py-3 px-3 fw-semibold text-nowrap"
                                        style={{ color: '#1e293b', width: '110px' }}
                                    >
                                        actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {pagedRows.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-4 text-secondary">
                                            Tidak ada data yang cocok.
                                        </td>
                                    </tr>
                                ) : (
                                    pagedRows.map((row) => {
                                        const isPassed = String(row.status).toUpperCase() === 'PASSED';
                                        return (
                                            <tr
                                                key={row.id}
                                                style={{ borderBottom: '1px solid #e2e8f0' }}
                                            >
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    {row.id}
                                                </td>
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    {row.nik}
                                                </td>
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    {row.nama}
                                                </td>
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    {row.nilai}
                                                </td>
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    <span
                                                        className="badge rounded-pill px-2 py-1"
                                                        style={{
                                                            backgroundColor: isPassed ? '#2563eb' : '#f59e0b',
                                                            color: '#ffffff',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 600,
                                                        }}
                                                    >
                                                        {isPassed ? 'PASSED' : 'REVISION'}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-3" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                    {row.date}
                                                </td>
                                                <td className="py-3 px-3">
                                                    <div className="d-flex align-items-center gap-3 text-secondary">
                                                        <button
                                                            type="button"
                                                            className="btn btn-link p-0 text-secondary"
                                                            title="Detail"
                                                            onClick={() => onNavigate?.('History Test')}
                                                        >
                                                            <i className="bi bi-three-dots-vertical" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-link p-0 text-secondary"
                                                            title="Hapus"
                                                            onClick={() => handleDeleteRow(row.id)}
                                                        >
                                                            <i className="bi bi-trash" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer: Showing X to Y of Z entries + Pagination */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-3">
                        <div className="text-secondary" style={{ fontSize: '0.9rem' }}>
                            Showing {totalEntries === 0 ? 0 : startIdx + 1} to{' '}
                            {Math.min(startIdx + pageSize, totalEntries)} of {totalEntries} entries
                        </div>

                        <nav aria-label="Pagination">
                            <ul className="pagination pagination-sm mb-0">
                                <li className={`page-item ${currentPage <= 1 ? 'disabled' : ''}`}>
                                    <button
                                        type="button"
                                        className="page-link"
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    >
                                        &lsaquo;
                                    </button>
                                </li>
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                                    <li
                                        key={num}
                                        className={`page-item ${num === currentPage ? 'active' : ''}`}
                                    >
                                        <button
                                            type="button"
                                            className="page-link"
                                            onClick={() => setPage(num)}
                                        >
                                            {num}
                                        </button>
                                    </li>
                                ))}
                                <li className={`page-item ${currentPage >= totalPages ? 'disabled' : ''}`}>
                                    <button
                                        type="button"
                                        className="page-link"
                                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                    >
                                        &rsaquo;
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}