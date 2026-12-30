import React, { useEffect, useMemo, useState } from 'react';

const THEME_FONT = 'inherit';
const DEFAULT_PROFILE_SVG = '/image/defaultprofile.svg';

const BADGE_STYLE_BASE = {
    fontSize: '0.73rem',
    fontWeight: 700,
    minWidth: '76px',
    textAlign: 'center',
};

export const DEFAULT_HISTORY = [
    { id: 1, nik: '24096065', nama: 'Rizky Pratama', nilai: 96, status: 'PASSED', startTest: '08:05', finishTest: '08:27', date: '2026-12-29' },
    { id: 2, nik: '24096112', nama: 'Nadia Putri', nilai: 90, status: 'PASSED', startTest: '08:10', finishTest: '08:35', date: '2026-12-29' },
    { id: 3, nik: '24096188', nama: 'Bima Saputra', nilai: 72, status: 'REVISION', startTest: '09:00', finishTest: '09:28', date: '2026-12-28' },
    { id: 4, nik: '24096204', nama: 'Siti Rahmawati', nilai: 88, status: 'PASSED', startTest: '09:15', finishTest: '09:40', date: '2026-12-27' },
    { id: 5, nik: '24096255', nama: 'Dimas Nugroho', nilai: 76, status: 'REVISION', startTest: '10:05', finishTest: '10:34', date: '2026-12-26' },
    { id: 6, nik: '24096281', nama: 'Fajar Hidayat', nilai: 94, status: 'PASSED', startTest: '10:20', finishTest: '10:42', date: '2026-12-25' },
    { id: 7, nik: '24096309', nama: 'Aulia Zahra', nilai: 84, status: 'PASSED', startTest: '11:00', finishTest: '11:26', date: '2026-12-24' },
    { id: 8, nik: '24096342', nama: 'Hendra Wijaya', nilai: 68, status: 'REVISION', startTest: '13:10', finishTest: '13:39', date: '2026-12-23' },
    { id: 9, nik: '24096377', nama: 'Dewi Lestari', nilai: 92, status: 'PASSED', startTest: '13:30', finishTest: '13:52', date: '2026-12-22' },
    { id: 10, nik: '24096401', nama: 'Agus Setiawan', nilai: 79, status: 'REVISION', startTest: '14:00', finishTest: '14:30', date: '2026-12-21' },
    { id: 11, nik: '24096438', nama: 'Putri Maharani', nilai: 97, status: 'PASSED', startTest: '14:15', finishTest: '14:36', date: '2026-12-20' },
    { id: 12, nik: '24096490', nama: 'Yusuf Maulana', nilai: 86, status: 'PASSED', startTest: '15:05', finishTest: '15:29', date: '2026-12-19' },
];

const COLUMNS = [
    { key: 'id', label: 'Id' },
    { key: 'nik', label: 'Nik' },
    { key: 'profile', label: 'Profile', sortable: false },
    { key: 'nama', label: 'Nama' },
    { key: 'nilai', label: 'Nilai' },
    { key: 'startTest', label: 'Start Test' },
    { key: 'finishTest', label: 'Finish Test' },
    { key: 'status', label: 'Status' },
    { key: 'date', label: 'Date' },
];

function getStartTest(row) {
    return row.startTest ?? row.start_test ?? row.startedAt ?? '-';
}

function getFinishTest(row) {
    return row.finishTest ?? row.finish_test ?? row.finishedAt ?? '-';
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

function ProfileAvatar({ row }) {
    const initialSrc = row.profile || row.avatarUrl || DEFAULT_PROFILE_SVG;
    const [src, setSrc] = useState(initialSrc);

    useEffect(() => {
        setSrc(row.profile || row.avatarUrl || DEFAULT_PROFILE_SVG);
    }, [row.profile, row.avatarUrl]);

    return (
        <img
            src={src}
            alt={row.nama || 'Profile'}
            width={32}
            height={32}
            className="rounded-circle object-fit-cover"
            style={{
                width: '32px',
                height: '32px',
                border: '1px solid #dbe2ef',
                backgroundColor: '#f1f5f9',
                flexShrink: 0,
            }}
            onError={() => {
                if (src !== DEFAULT_PROFILE_SVG) {
                    setSrc(DEFAULT_PROFILE_SVG);
                }
            }}
        />
    );
}

function escapeCsvValue(val) {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

export default function DashboardHomeTable({
    history = DEFAULT_HISTORY,
    onNavigate,
    onDelete,
    title = 'History Test Karyawan',
}) {
    const initialHistory = useMemo(
        () => (Array.isArray(history) ? history : DEFAULT_HISTORY),
        [history]
    );

    const [rows, setRows] = useState(initialHistory);
    const [search, setSearch] = useState('');
    const [pageSize, setPageSize] = useState(10);
    const [page, setPage] = useState(1);
    const [sortKey, setSortKey] = useState('id');
    const [sortDir, setSortDir] = useState('asc');
    const [exportHover, setExportHover] = useState(false);

    useEffect(() => {
        setRows(initialHistory);
        setPage(1);
    }, [initialHistory]);

    const filteredAndSorted = useMemo(() => {
        const q = search.trim().toLowerCase();
        const filtered = q
            ? rows.filter((r) =>
                  [
                      r.id,
                      r.nik,
                      r.nama,
                      r.nilai,
                      getStartTest(r),
                      getFinishTest(r),
                      r.status,
                      r.date,
                  ].some((v) => String(v ?? '').toLowerCase().includes(q))
              )
            : rows;

        return [...filtered].sort((a, b) => {
            const av =
                sortKey === 'startTest'
                    ? getStartTest(a)
                    : sortKey === 'finishTest'
                      ? getFinishTest(a)
                      : a[sortKey];
            const bv =
                sortKey === 'startTest'
                    ? getStartTest(b)
                    : sortKey === 'finishTest'
                      ? getFinishTest(b)
                      : b[sortKey];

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
        onDelete?.(id);
    };

    const handleExportCsv = () => {
        const headers = [
            'Id',
            'Nik',
            'Profile',
            'Nama',
            'Nilai',
            'Start Test',
            'Finish Test',
            'Status',
            'Date',
        ];
        const lines = [
            headers.map(escapeCsvValue).join(','),
            ...filteredAndSorted.map((row) =>
                [
                    row.id,
                    row.nik,
                    row.profile || row.avatarUrl || DEFAULT_PROFILE_SVG,
                    row.nama,
                    row.nilai,
                    getStartTest(row),
                    getFinishTest(row),
                    row.status,
                    row.date,
                ]
                    .map(escapeCsvValue)
                    .join(',')
            ),
        ];

        const blob = new Blob([`\uFEFF${lines.join('\n')}`], {
            type: 'text/csv;charset=utf-8;',
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `history-test-karyawan-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div
            className="rounded-3 bg-white overflow-hidden"
            style={{
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                fontFamily: THEME_FONT,
                color: '#0f172a',
            }}
        >
            <div
                className="px-3 py-2 fw-semibold"
                style={{
                    color: '#0f172a',
                    borderBottom: '1px solid #e2e8f0',
                    fontSize: '0.95rem',
                }}
            >
                {title}
            </div>

            <div className="p-3">
                {/* Controls: entries per page & export CSV + search */}
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2 text-secondary" style={{ fontSize: '0.86rem' }}>
                        <select
                            className="form-select form-select-sm"
                            style={{ width: '74px', borderColor: '#cbd5e1' }}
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

                    <div className="d-flex align-items-center gap-2" style={{ maxWidth: '100%' }}>
                        <button
                            type="button"
                            className="btn btn-sm d-inline-flex align-items-center gap-1 text-nowrap fw-medium"
                            onClick={handleExportCsv}
                            onMouseEnter={() => setExportHover(true)}
                            onMouseLeave={() => setExportHover(false)}
                            style={{
                                backgroundColor: exportHover ? '#157347' : '#198754',
                                borderColor: exportHover ? '#146c43' : '#198754',
                                color: '#ffffff',
                            }}
                        >
                            <i className="bi bi-download" />
                            <span>Export CSV</span>
                        </button>

                        <input
                            type="search"
                            className="form-control form-control-sm"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            style={{ width: '200px', maxWidth: '100%', borderColor: '#cbd5e1' }}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="table-responsive">
                    <table
                        className="table mb-0 align-middle"
                        style={{
                            border: '1px solid #e2e8f0',
                            fontSize: '0.86rem',
                            color: '#334155',
                        }}
                    >
                        <thead>
                            <tr style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #cbd5e1' }}>
                                {COLUMNS.map((col) => {
                                    const isSortable = col.sortable !== false;
                                    const isTimeCol = col.key === 'startTest' || col.key === 'finishTest';
                                    return (
                                        <th
                                            key={col.key}
                                            role={isSortable ? 'button' : undefined}
                                            tabIndex={isSortable ? 0 : undefined}
                                            onClick={isSortable ? () => handleSort(col.key) : undefined}
                                            onKeyDown={
                                                isSortable
                                                    ? (e) => {
                                                          if (e.key === 'Enter' || e.key === ' ') {
                                                              e.preventDefault();
                                                              handleSort(col.key);
                                                          }
                                                      }
                                                    : undefined
                                            }
                                            className="py-2 px-4 fw-semibold user-select-none"
                                            style={{
                                                borderRight: '1px solid #e2e8f0',
                                                color: '#1e293b',
                                                cursor: isSortable ? 'pointer' : 'default',
                                                whiteSpace: 'nowrap',
                                                width: col.key === 'profile' ? '82px' : undefined,
                                                minWidth: isTimeCol ? '126px' : undefined,
                                            }}
                                        >
                                            <span className="d-inline-flex align-items-center">
                                                {col.label}
                                                {isSortable && (
                                                    <SortArrows active={sortKey === col.key} direction={sortDir} />
                                                )}
                                            </span>
                                        </th>
                                    );
                                })}
                                <th
                                    className="py-2 px-4 fw-semibold text-nowrap"
                                    style={{ color: '#1e293b', width: '112px' }}
                                >
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagedRows.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-3 text-secondary">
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
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                {row.id}
                                            </td>
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                {row.nik}
                                            </td>
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                <ProfileAvatar row={row} />
                                            </td>
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                {row.nama}
                                            </td>
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                {row.nilai}
                                            </td>
                                            <td
                                                className="py-2 px-4 text-nowrap"
                                                style={{ borderRight: '1px solid #e2e8f0', color: '#0f172a' }}
                                            >
                                                {getStartTest(row)}
                                            </td>
                                            <td
                                                className="py-2 px-4 text-nowrap"
                                                style={{ borderRight: '1px solid #e2e8f0', color: '#0f172a' }}
                                            >
                                                {getFinishTest(row)}
                                            </td>
                                            <td className="py-2 px-4" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                <span
                                                    className="badge rounded-pill px-2 py-1 fw-bold"
                                                    style={{
                                                        ...BADGE_STYLE_BASE,
                                                        backgroundColor: isPassed ? '#0000FF' : '#f59e0b',
                                                        color: '#ffffff',
                                                    }}
                                                >
                                                    {isPassed ? 'PASSED' : 'REVISION'}
                                                </span>
                                            </td>
                                            <td className="py-2 px-4 text-nowrap" style={{ borderRight: '1px solid #e2e8f0' }}>
                                                {row.date}
                                            </td>
                                            <td className="py-2 px-4">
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
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
                    <div className="text-secondary" style={{ fontSize: '0.86rem' }}>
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
    );
}