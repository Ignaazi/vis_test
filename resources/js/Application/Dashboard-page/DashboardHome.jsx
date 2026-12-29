import React, { useEffect, useMemo, useRef } from 'react';
import ApexCharts from 'apexcharts';

const THEME_FONT = 'inherit';

const BAR_COLORS = [
    '#008FFB',
    '#00E396',
    '#FEB019',
    '#FF4560',
    '#775DD0',
    '#546E7A',
    '#26a69a',
    '#3F51B5',
];

const DEFAULT_STATS = {
    totalTests: 128,
    passedCount: 109,
    failedCount: 19,
    avgScore: 91.4,
    barCategories: [
        ['Operator', '01'],
        ['Operator', '02'],
        ['Operator', '03'],
        'Operator 04',
        ['Operator', '05'],
        ['Operator', '06'],
        ['Operator', '07'],
        ['Operator', '08'],
    ],
    barValues: [21, 22, 10, 28, 16, 21, 13, 30],
    pieLabels: ['Solder Bridge', 'Tombstone', 'Missing', 'Shift', 'Email'],
    pieValues: [42, 23, 15, 12, 8],
};

function ApexChartBox({ options, height = 350 }) {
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

    const kpiCards = [
        {
            title: 'TOTAL SESI TEST',
            subtitle: 'Akumulasi latihan & evaluasi',
            value: data.totalTests,
            unit: 'Sesi',
            badge: `Pass ${passRate}%`,
            footerLeft: `Lulus ${data.passedCount}`,
            footerRight: `NG ${data.failedCount}`,
            icon: 'bi-clipboard-check',
            gradient: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 55%, #e11d48 100%)',
            shadow: '0 10px 22px rgba(225, 29, 72, 0.22)',
            onClick: handleGoTest,
        },
        {
            title: 'TINGKAT KELULUSAN',
            subtitle: 'Rasio verifikasi sesuai standar',
            value: `${passRate}%`,
            unit: 'OK',
            badge: 'Realtime',
            footerLeft: 'Target 90%',
            footerRight: `${data.passedCount} Operator`,
            icon: 'bi-patch-check',
            gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 55%, #2563eb 100%)',
            shadow: '0 10px 22px rgba(37, 99, 235, 0.22)',
            onClick: null,
        },
        {
            title: 'RATA-RATA NILAI',
            subtitle: 'Evaluasi IPC-A-610 AOI',
            value: `${data.avgScore}%`,
            unit: 'Skor',
            badge: 'Audit',
            footerLeft: '50 Soal / Sesi',
            footerRight: '2 Poin / Soal',
            icon: 'bi-graph-up-arrow',
            gradient: 'linear-gradient(135deg, #34d399 0%, #10b981 55%, #059669 100%)',
            shadow: '0 10px 22px rgba(5, 150, 105, 0.22)',
            onClick: null,
        },
        {
            title: 'PERLU REVISI',
            subtitle: 'Antrian review ulang defect',
            value: data.failedCount,
            unit: 'NG',
            badge: 'Action Required',
            footerLeft: 'Cek 2D / 3D',
            footerRight: 'Re-test',
            icon: 'bi-exclamation-triangle',
            gradient: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 55%, #7c3aed 100%)',
            shadow: '0 10px 22px rgba(124, 58, 237, 0.22)',
            onClick: null,
        },
    ];

    const barOptions = useMemo(
        () => ({
            series: [
                {
                    name: 'Deals closed',
                    data: data.barValues,
                },
            ],
            chart: {
                height: 350,
                type: 'bar',
                fontFamily: THEME_FONT,
                toolbar: { show: false },
            },
            colors: BAR_COLORS,
            title: {
                text: 'Deals Closed by Sales Rep',
                align: 'left',
                style: {
                    fontFamily: THEME_FONT,
                    fontWeight: 700,
                    color: '#0f172a',
                },
            },
            plotOptions: {
                bar: {
                    columnWidth: '45%',
                    distributed: true,
                },
            },
            dataLabels: {
                enabled: false,
            },
            legend: {
                show: false,
            },
            yaxis: {
                title: {
                    text: 'Deals closed',
                    style: { fontFamily: THEME_FONT, color: '#0f172a' },
                },
                labels: { style: { colors: '#0f172a', fontSize: '12px' } },
            },
            xaxis: {
                categories: data.barCategories,
                labels: {
                    style: {
                        colors: BAR_COLORS,
                        fontSize: '12px',
                    },
                },
            },
            grid: { borderColor: '#e2e8f0', strokeDashArray: 4 },
            tooltip: { theme: 'light' },
        }),
        [data.barCategories, data.barValues]
    );

    const pieOptions = useMemo(
        () => ({
            series: data.pieValues,
            chart: {
                height: 350,
                type: 'pie',
                fontFamily: THEME_FONT,
            },
            labels: data.pieLabels,
            title: {
                text: 'Website Traffic by Source',
                align: 'center',
                style: {
                    fontFamily: THEME_FONT,
                    fontWeight: 700,
                    color: '#0f172a',
                },
            },
            legend: {
                show: false,
            },
            plotOptions: {
                pie: {
                    dataLabels: {
                        external: {
                            show: true,
                        },
                    },
                },
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            height: 300,
                        },
                    },
                },
            ],
            tooltip: { theme: 'light' },
        }),
        [data.pieLabels, data.pieValues]
    );

    return (
        <div style={{ fontFamily: THEME_FONT, color: '#0f172a' }}>
            {/* Gradient KPI Cards */}
            <div className="row g-3 mb-3">
                {kpiCards.map((card) => (
                    <div key={card.title} className="col-12 col-sm-6 col-xl-3">
                        <div
                            role={card.onClick ? 'button' : undefined}
                            tabIndex={card.onClick ? 0 : undefined}
                            onClick={card.onClick || undefined}
                            onKeyDown={(e) => {
                                if (card.onClick && (e.key === 'Enter' || e.key === ' ')) {
                                    e.preventDefault();
                                    card.onClick();
                                }
                            }}
                            className="h-100 rounded-4 p-4 text-white position-relative overflow-hidden d-flex flex-column justify-content-between"
                            style={{
                                background: card.gradient,
                                boxShadow: card.shadow,
                                minHeight: '168px',
                                cursor: card.onClick ? 'pointer' : 'default',
                            }}
                        >
                            <div
                                className="position-absolute rounded-circle"
                                style={{
                                    width: '130px',
                                    height: '130px',
                                    top: '-38px',
                                    right: '-28px',
                                    background: 'rgba(255, 255, 255, 0.14)',
                                    pointerEvents: 'none',
                                }}
                            />

                            <div className="d-flex justify-content-between align-items-start gap-2 position-relative">
                                <div>
                                    <div
                                        className="fw-bold text-uppercase"
                                        style={{ fontSize: '0.82rem', letterSpacing: '0.05em' }}
                                    >
                                        {card.title}
                                    </div>
                                    <div style={{ fontSize: '0.78rem', opacity: 0.9 }}>
                                        {card.subtitle}
                                    </div>
                                </div>

                                <div
                                    className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        backgroundColor: 'rgba(255, 255, 255, 0.22)',
                                        border: '1px solid rgba(255, 255, 255, 0.28)',
                                    }}
                                >
                                    <i className={`bi ${card.icon} fs-5 text-white`} />
                                </div>
                            </div>

                            <div className="d-flex justify-content-between align-items-baseline gap-2 my-3 position-relative">
                                <div className="d-flex align-items-baseline gap-2">
                                    <span
                                        className="fw-bold"
                                        style={{ fontSize: '2rem', lineHeight: 1 }}
                                    >
                                        {card.value}
                                    </span>
                                    <span style={{ fontSize: '0.9rem', opacity: 0.92 }}>
                                        {card.unit}
                                    </span>
                                </div>

                                <span
                                    className="rounded-pill px-2 py-1 fw-semibold"
                                    style={{
                                        fontSize: '0.72rem',
                                        backgroundColor: 'rgba(15, 23, 42, 0.24)',
                                        backdropFilter: 'blur(4px)',
                                    }}
                                >
                                    {card.badge}
                                </span>
                            </div>

                            <div
                                className="d-flex justify-content-between align-items-center position-relative"
                                style={{ fontSize: '0.8rem', opacity: 0.95 }}
                            >
                                <span>{card.footerLeft}</span>
                                <span>{card.footerRight}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* 2 Charts Grid */}
            <div className="row g-3">
                <div className="col-12 col-lg-7">
                    <div
                        className="h-100 rounded-3 bg-white p-4"
                        style={{
                            border: '1px solid #dbe2ef',
                            borderLeft: '4px solid #012970',
                            boxShadow: '0 4px 14px rgba(1, 41, 112, 0.04)',
                        }}
                    >
                        <ApexChartBox options={barOptions} height={350} />
                    </div>
                </div>

                <div className="col-12 col-lg-5">
                    <div
                        className="h-100 rounded-3 bg-white p-4"
                        style={{
                            border: '1px solid #dbe2ef',
                            borderLeft: '4px solid #012970',
                            boxShadow: '0 4px 14px rgba(1, 41, 112, 0.04)',
                        }}
                    >
                        <ApexChartBox options={pieOptions} height={350} />
                    </div>
                </div>
            </div>
        </div>
    );
}