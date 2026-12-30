import React, { useEffect, useMemo, useRef } from 'react';
import ApexCharts from 'apexcharts';
import DashboardHomeTable, { DEFAULT_HISTORY } from './DashboardHomeTable';

const THEME_FONT = 'inherit';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const TARGET_SCORE = 80;
const CHART_HEIGHT = 260;

// Gradasi OK (>= 80): biru tua -> biru muda -> biru stabilo
const OK_GRADIENT = {
    from: '#012970',
    mid: '#38bdf8',
    to: '#22d3ee',
};

// Gradasi belum capai target (< 80): merah dominan + aksen kuning
const BELOW_TARGET_GRADIENT = {
    from: '#b91c1c',
    mid: '#ef4444',
    to: '#facc15',
};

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

const DEFAULT_STATS = {
    totalTests: 128,
    passedCount: 109,
    failedCount: 19,
    avgScore: 91.4,
    monthlyAvgScores: [82, 85, 78, 88, 91, 86, 79, 90, 93, 89, 92, 94],
    monthlyEmployees: [14, 18, 12, 22, 26, 19, 15, 24, 28, 21, 25, 30],
    history: DEFAULT_HISTORY,
};

function ApexChartBox({ options, height = CHART_HEIGHT }) {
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

export default function DashboardHome({
    stats = DEFAULT_STATS,
    onNavigate,
    onStartTest,
}) {
    const data = { ...DEFAULT_STATS, ...stats };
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

    const monthlyChartOptions = useMemo(() => {
        const scores = data.monthlyAvgScores || [];
        const barColors = scores.map((val) =>
            Number(val) >= TARGET_SCORE ? OK_GRADIENT.from : BELOW_TARGET_GRADIENT.from
        );
        const gradientToColors = scores.map((val) =>
            Number(val) >= TARGET_SCORE ? OK_GRADIENT.to : BELOW_TARGET_GRADIENT.to
        );

        return {
            series: [
                {
                    name: 'Rata-rata Nilai',
                    data: scores,
                },
            ],
            chart: {
                type: 'bar',
                height: CHART_HEIGHT,
                fontFamily: THEME_FONT,
                toolbar: { show: false },
                parentHeightOffset: 0,
            },
            colors: barColors,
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
                padding: { top: 0, right: 8, bottom: 0, left: 4 },
            },
            legend: {
                show: false,
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    type: 'vertical',
                    shadeIntensity: 0.45,
                    gradientToColors,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 0.96,
                    colorStops: [],
                    stops: [0, 55, 100],
                },
            },
            tooltip: {
                theme: 'light',
                y: {
                    formatter: (val) =>
                        `${val} (${Number(val) >= TARGET_SCORE ? 'Target OK' : 'Di bawah 80'})`,
                },
            },
        };
    }, [data.monthlyAvgScores]);

    const employeePieOptions = useMemo(
        () => ({
            series: data.monthlyEmployees,
            chart: {
                type: 'pie',
                height: CHART_HEIGHT,
                fontFamily: THEME_FONT,
                parentHeightOffset: 0,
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
                position: 'right',
                fontSize: '11px',
                itemMargin: { horizontal: 4, vertical: 1 },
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

    return (
        <div style={{ fontFamily: THEME_FONT, color: '#0f172a' }}>
            {/* 4 Kartu KPI */}
            <div className="row g-2 mb-2">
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
                                minHeight: '132px',
                            }}
                        >
                            <div className="px-4 pt-3 pb-2 d-flex justify-content-between align-items-center gap-3">
                                <div className="min-w-0">
                                    <div
                                        className="fw-semibold mb-1"
                                        style={{ fontSize: '0.88rem', opacity: 0.96 }}
                                    >
                                        {card.title}
                                    </div>
                                    <div
                                        className="fw-bold"
                                        style={{ fontSize: '1.8rem', lineHeight: 1.1 }}
                                    >
                                        {card.value}
                                    </div>
                                </div>

                                <i
                                    className={`bi ${card.icon} flex-shrink-0`}
                                    style={{ fontSize: '2.1rem', opacity: 0.72 }}
                                />
                            </div>

                            <div
                                className="mx-4 py-2 d-flex justify-content-between align-items-center"
                                style={{
                                    borderTop: '1px solid rgba(255, 255, 255, 0.28)',
                                    fontSize: '0.84rem',
                                }}
                            >
                                <span className="fw-medium">{card.actionLabel}</span>
                                <i className="bi bi-chevron-right" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Grid 2 Chart: lebih ringkas atas-bawah */}
            <div className="row g-2 mb-2">
                <div className="col-12 col-lg-7">
                    <div
                        className="h-100 rounded-3 bg-white p-3"
                        style={{
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                        }}
                    >
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                            <div>
                                <h6 className="fw-bold mb-0" style={{ color: '#0f172a' }}>
                                    Rata-rata Nilai
                                </h6>
                                <small className="text-secondary">
                                    Perbandingan nilai rata-rata karyawan
                                </small>
                            </div>

                            <div className="d-flex align-items-center gap-3" style={{ fontSize: '0.76rem' }}>
                                <span className="d-inline-flex align-items-center gap-1 text-secondary">
                                    <span
                                        className="rounded-1 d-inline-block"
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            background: 'linear-gradient(180deg, #012970 0%, #38bdf8 55%, #22d3ee 100%)',
                                        }}
                                    />
                                    &ge; 80 (OK)
                                </span>
                                <span className="d-inline-flex align-items-center gap-1 text-secondary">
                                    <span
                                        className="rounded-1 d-inline-block"
                                        style={{
                                            width: '12px',
                                            height: '12px',
                                            background: 'linear-gradient(180deg, #b91c1c 0%, #ef4444 65%, #facc15 100%)',
                                        }}
                                    />
                                    &lt; 80 (Target)
                                </span>
                            </div>
                        </div>

                        <ApexChartBox options={monthlyChartOptions} height={CHART_HEIGHT} />
                    </div>
                </div>

                <div className="col-12 col-lg-5">
                    <div
                        className="h-100 rounded-3 bg-white p-3"
                        style={{
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
                        }}
                    >
                        <div className="mb-2">
                            <h6 className="fw-bold mb-0" style={{ color: '#0f172a' }}>
                                Persentase penyelesaian
                            </h6>
                            <small className="text-secondary">
                                Total karyawan yang mengerjakan
                            </small>
                        </div>

                        <ApexChartBox options={employeePieOptions} height={CHART_HEIGHT} />
                    </div>
                </div>
            </div>

            {/* SB Admin Pro Extended DataTables */}
            <DashboardHomeTable history={data.history} onNavigate={onNavigate} />
        </div>
    );
}