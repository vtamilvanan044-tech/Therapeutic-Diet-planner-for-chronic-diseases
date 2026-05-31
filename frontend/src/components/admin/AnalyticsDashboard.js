// src/components/admin/AnalyticsDashboard.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const GlobalMedicalStyles = () => (
  <style jsx global>{`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: "Inter", sans-serif;
      background: #020617;
    }

    .medical-dashboard {
      min-height: 100vh;
      background: linear-gradient(135deg, #020617 0%, #0f172a 45%, #111827 100%);
      padding: 24px;
      color: #e2e8f0;
    }

    .overview-section {
      max-width: 1400px;
      margin: 0 auto 24px;
    }

    .overview-card,
    .content-card {
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.96) 0%, rgba(17, 24, 39, 0.96) 100%);
      border: 1px solid #1e293b;
      border-radius: 20px;
      padding: 28px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
    }

    .dashboard-title {
      font-size: 2.2rem;
      font-weight: 800;
      color: #f8fafc;
      margin-bottom: 10px;
      letter-spacing: 0.3px;
    }

    .dashboard-subtitle {
      color: #94a3b8;
      font-size: 1rem;
      margin-bottom: 28px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 18px;
      margin-bottom: 28px;
    }

    .stat-card {
      background: linear-gradient(180deg, #111827 0%, #0f172a 100%);
      border: 1px solid #243041;
      border-radius: 16px;
      padding: 20px;
      text-align: center;
      transition: all 0.25s ease;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      border-color: #3b82f6;
      box-shadow: 0 12px 24px rgba(59, 130, 246, 0.15);
    }

    .stat-label {
      color: #94a3b8;
      font-size: 0.95rem;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1;
    }

    .stat-subvalue {
      margin-top: 8px;
      font-size: 0.9rem;
      font-weight: 700;
    }

    .positive {
      color: #22c55e;
    }

    .negative {
      color: #ef4444;
    }

    .neutral {
      color: #38bdf8;
    }

    .top-actions {
      display: flex;
      justify-content: center;
      margin-top: 8px;
    }

    .refresh-btn {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
      box-shadow: 0 10px 24px rgba(37, 99, 235, 0.28);
    }

    .refresh-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 30px rgba(37, 99, 235, 0.36);
    }

    .nav-tabs {
      max-width: 1400px;
      margin: 0 auto 24px;
      display: flex;
      gap: 12px;
      background: rgba(15, 23, 42, 0.9);
      padding: 8px;
      border-radius: 16px;
      border: 1px solid #1e293b;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.25);
    }

    .tab-btn {
      flex: 1;
      background: transparent;
      border: 1px solid transparent;
      color: #94a3b8;
      padding: 14px 18px;
      border-radius: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.25s ease;
      font-size: 0.95rem;
    }

    .tab-btn:hover {
      background: #162033;
      color: #e2e8f0;
      border-color: #334155;
    }

    .tab-btn.active {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: #ffffff;
      border-color: #3b82f6;
      box-shadow: 0 8px 22px rgba(37, 99, 235, 0.3);
    }

    .content-card h2 {
      font-size: 1.4rem;
      font-weight: 800;
      color: #f8fafc;
      margin-bottom: 18px;
      padding-bottom: 14px;
      border-bottom: 1px solid #1e293b;
    }

    .chart-wrapper {
      width: 100%;
      overflow-x: auto;
      border-radius: 16px;
      background: #0b1220;
      border: 1px solid #1e293b;
      padding: 12px;
    }

    .disease-bar-chart,
    .growth-chart {
      width: 100%;
      min-width: 900px;
      height: 460px;
      border-radius: 14px;
      background: #0b1220;
    }

    .month-summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 12px;
      margin-top: 18px;
    }

    .month-summary-card {
      background: linear-gradient(180deg, #111827 0%, #0f172a 100%);
      border: 1px solid #243041;
      border-radius: 14px;
      padding: 14px;
      text-align: center;
      transition: all 0.25s ease;
    }

    .month-summary-card:hover {
      transform: translateY(-3px);
      border-color: #3b82f6;
    }

    .month-name {
      color: #94a3b8;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .month-patients {
      color: #f8fafc;
      font-size: 1.2rem;
      font-weight: 800;
    }

    .month-growth {
      margin-top: 6px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .legend-box {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid #1e293b;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #cbd5e1;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .legend-color {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .loading-wrap {
      min-height: 60vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .loading-spinner {
      width: 48px;
      height: 48px;
      border: 4px solid rgba(148, 163, 184, 0.25);
      border-top-color: #3b82f6;
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
    }

    .empty-state {
      text-align: center;
      color: #94a3b8;
      padding: 50px 20px;
      font-size: 1rem;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 768px) {
      .medical-dashboard {
        padding: 16px;
      }

      .overview-card,
      .content-card {
        padding: 20px;
        border-radius: 16px;
      }

      .dashboard-title {
        font-size: 1.7rem;
      }

      .nav-tabs {
        flex-direction: column;
      }

      .tab-btn {
        width: 100%;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .disease-bar-chart,
      .growth-chart {
        min-width: 850px;
      }
    }
  `}</style>
);

const DiseaseAgeChart = ({ patients = [] }) => {
  const getDiseaseName = (patient) => {
    return (
      patient.diseaseName ||
      patient.disease ||
      patient.diagnosis ||
      patient.condition ||
      patient.disease_name ||
      patient.medicalCondition ||
      "Other"
    );
  };

  const ageDataRaw = patients.reduce((acc, patient) => {
    const age = Number(patient.age) || Number(patient.Age) || 0;
    const ageGroup = age >= 60 ? "60+" : age >= 40 ? "40-60" : "20-40";
    const disease = getDiseaseName(patient);

    if (!acc[ageGroup]) acc[ageGroup] = {};
    if (!acc[ageGroup][disease]) acc[ageGroup][disease] = 0;
    acc[ageGroup][disease]++;
    return acc;
  }, {});

  const ageGroups = ["20-40", "40-60", "60+"];
  const colors = [
    "#3b82f6",
    "#10b981",
    "#ef4444",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
  ];

  const uniqueDiseases = [
    ...new Set(
      patients.map((p) =>
        p.diseaseName ||
        p.disease ||
        p.diagnosis ||
        p.condition ||
        p.disease_name ||
        p.medicalCondition ||
        "Other"
      )
    ),
  ].slice(0, 7);

  const maxValue = Math.max(
    ...ageGroups.map((age) =>
      Object.values(ageDataRaw[age] || {}).reduce((a, b) => a + b, 0)
    ),
    1
  );

  const width = 1000;
  const height = 450;
  const padding = 70;
  const barWidth = 90;
  const barSpacing = 220;

  return (
    <div className="content-card">
      <h2>Disease Distribution by Age</h2>

      <div className="chart-wrapper">
        <svg viewBox={`0 0 ${width} ${height}`} className="disease-bar-chart">
          <text
            x={width / 2}
            y={28}
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            fill="#f8fafc"
          >
            Age Groups vs Disease Count
          </text>

          {[0.8, 0.6, 0.4, 0.2].map((ratio, i) => {
            const yPos = padding + (1 - ratio) * (height - padding * 2);
            return (
              <g key={i}>
                <line
                  x1={padding}
                  y1={yPos}
                  x2={width - padding}
                  y2={yPos}
                  stroke="#334155"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding - 20}
                  y={yPos + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="11"
                >
                  {Math.round(ratio * maxValue)}
                </text>
              </g>
            );
          })}

          {ageGroups.map((ageGroup, ageIndex) => {
            const barX = padding + 80 + ageIndex * barSpacing;
            const totalCount = Object.values(ageDataRaw[ageGroup] || {}).reduce(
              (a, b) => a + b,
              0
            );
            let currentY = height - padding * 1.2;

            return (
              <g key={ageGroup}>
                {Object.entries(ageDataRaw[ageGroup] || {}).map(
                  ([disease, count], diseaseIndex) => {
                    if (count === 0) return null;
                    const segmentHeight =
                      (count / maxValue) * (height - padding * 2.2);
                    const segmentY = currentY - segmentHeight;
                    currentY = segmentY;

                    return (
                      <g key={disease}>
                        <rect
                          x={barX}
                          y={segmentY}
                          width={barWidth}
                          height={segmentHeight}
                          rx="4"
                          fill={colors[diseaseIndex % colors.length]}
                          stroke="#0b1220"
                          strokeWidth="1.5"
                          opacity="0.95"
                        />
                        {segmentHeight > 24 && (
                          <text
                            x={barX + barWidth / 2}
                            y={segmentY + segmentHeight / 2 + 4}
                            textAnchor="middle"
                            fill="white"
                            fontSize="11"
                            fontWeight="700"
                          >
                            {count}
                          </text>
                        )}
                      </g>
                    );
                  }
                )}

                {totalCount > 0 && (
                  <text
                    x={barX + barWidth / 2}
                    y={height - padding * 1.2 - 12}
                    textAnchor="middle"
                    fill="#38bdf8"
                    fontSize="15"
                    fontWeight="800"
                  >
                    {totalCount}
                  </text>
                )}

                <text
                  x={barX + barWidth / 2}
                  y={height - 10}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontSize="14"
                  fontWeight="700"
                >
                  {ageGroup}
                </text>
              </g>
            );
          })}

          <line
            x1={padding}
            y1={padding}
            x2={padding}
            y2={height - padding * 1.2}
            stroke="#475569"
            strokeWidth="2"
          />
          <line
            x1={padding}
            y1={height - padding * 1.2}
            x2={width - padding}
            y2={height - padding * 1.2}
            stroke="#475569"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="legend-box">
        {uniqueDiseases.map((disease, i) => (
          <div className="legend-item" key={disease}>
            <span
              className="legend-color"
              style={{ backgroundColor: colors[i % colors.length] }}
            ></span>
            <span>{disease}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const GrowthChart = ({ growthData }) => {
  const maxPatients = Math.max(...growthData.map((d) => d.patients), 1);
  const width = 950;
  const height = 500;
  const padding = 60;

  const getX = (i) => padding + (i / 11) * (width - padding * 2);
  const getY = (v) =>
    height - padding - (v / maxPatients) * (height - padding * 2);

  const linePath = growthData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.patients)}`)
    .join(" ");

  return (
    <div className="content-card">
      <h2>Monthly Growth</h2>

      <div className="chart-wrapper">
        <svg viewBox={`0 0 ${width} ${height}`} className="growth-chart">
          {[0.8, 0.6, 0.4, 0.2].map((r, i) => {
            const y = padding + (1 - r) * (height - padding * 2);
            return (
              <g key={i}>
                <line
                  x1={padding}
                  y1={y}
                  x2={width - padding}
                  y2={y}
                  stroke="#334155"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="11"
                >
                  {Math.round(r * maxPatients)}
                </text>
              </g>
            );
          })}

          <path
            d={linePath}
            fill="none"
            stroke="#22c55e"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {growthData.map((d, i) => (
            <g key={i}>
              <circle
                cx={getX(i)}
                cy={getY(d.patients)}
                r="7"
                fill="#22c55e"
                stroke="#ffffff"
                strokeWidth="2"
              />

              <text
                x={getX(i)}
                y={getY(d.patients) - 28}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="12"
                fontWeight="700"
              >
                {d.patients}
              </text>

              <text
                x={getX(i)}
                y={getY(d.patients) - 12}
                textAnchor="middle"
                fill={
                  d.growthPercent > 0
                    ? "#22c55e"
                    : d.growthPercent < 0
                    ? "#ef4444"
                    : "#38bdf8"
                }
                fontSize="11"
                fontWeight="800"
              >
                {d.percentage}
              </text>
            </g>
          ))}

          {growthData.map((d, i) => (
            <text
              key={i}
              x={getX(i)}
              y={height - 10}
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="11"
              fontWeight="600"
            >
              {d.month}
            </text>
          ))}

          <line
            x1={padding}
            y1={padding}
            x2={padding}
            y2={height - padding}
            stroke="#475569"
            strokeWidth="1.5"
          />
          <line
            x1={padding}
            y1={height - padding}
            x2={width - padding}
            y2={height - padding}
            stroke="#475569"
            strokeWidth="1.5"
          />

          <text
            x={width / 2}
            y={28}
            textAnchor="middle"
            fontSize="16"
            fontWeight="700"
            fill="#f8fafc"
          >
            Monthly Patient Registrations & Growth %
          </text>
        </svg>
      </div>

      <div className="month-summary-grid">
        {growthData.map((item, index) => (
          <div className="month-summary-card" key={index}>
            <div className="month-name">{item.month}</div>
            <div className="month-patients">{item.patients}</div>
            <div
              className={`month-growth ${
                item.growthPercent > 0
                  ? "positive"
                  : item.growthPercent < 0
                  ? "negative"
                  : "neutral"
              }`}
            >
              {item.percentage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AnalyticsDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState("disease");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8080/api/admin/patients");
      const list = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
      setPatients(list);
    } catch (err) {
      console.error("Error fetching patients:", err);
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  const getMonthName = (dateStr) => {
    try {
      if (!dateStr) return null;
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return null;
      return date.toLocaleString("en-US", { month: "short" });
    } catch {
      return null;
    }
  };

  const monthlyData = patients.reduce((acc, p) => {
    const month = getMonthName(p.createdAt || p.created_at);
    if (month) acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
  ];

  const growthData = months.map((month, i) => {
    const current = monthlyData[month] || 0;
    const previous = i > 0 ? monthlyData[months[i - 1]] || 0 : 0;

    let growthPercent = 0;
    let percentageLabel = "0%";

    if (i === 0) {
      percentageLabel = current > 0 ? "New" : "0%";
      growthPercent = current > 0 ? 100 : 0;
    } else if (previous === 0 && current > 0) {
      percentageLabel = "New";
      growthPercent = 100;
    } else if (previous === 0 && current === 0) {
      percentageLabel = "0%";
      growthPercent = 0;
    } else {
      growthPercent = ((current - previous) / previous) * 100;
      percentageLabel = `${growthPercent >= 0 ? "+" : ""}${growthPercent.toFixed(1)}%`;
    }

    return {
      month,
      patients: current,
      previous,
      growthPercent,
      percentage: percentageLabel,
    };
  });

  const currentMonthIndex = new Date().getMonth();
  const currentMonthData = growthData[currentMonthIndex] || { patients: 0, percentage: "0%", growthPercent: 0 };
  const previousMonthData =
    growthData[currentMonthIndex - 1] || { patients: 0, percentage: "0%", growthPercent: 0 };

  const activeMonthsCount = growthData.filter((item) => item.patients > 0).length;

  if (loading) {
    return (
      <>
        <GlobalMedicalStyles />
        <div className="medical-dashboard">
          <div className="loading-wrap">
            <div className="loading-spinner"></div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <GlobalMedicalStyles />

      <div className="medical-dashboard">
        <div className="overview-section">
          <div className="overview-card">
            <h1 className="dashboard-title">Medical Analytics Dashboard</h1>
            <p className="dashboard-subtitle">
              Track patient growth, month-wise registration percentage, and disease analytics.
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Total Patients</div>
                <div className="stat-value">{patients.length}</div>
                <div className="stat-subvalue neutral">Overall records</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Current Month</div>
                <div className="stat-value">{currentMonthData.patients}</div>
                <div
                  className={`stat-subvalue ${
                    currentMonthData.growthPercent > 0
                      ? "positive"
                      : currentMonthData.growthPercent < 0
                      ? "negative"
                      : "neutral"
                  }`}
                >
                  {currentMonthData.percentage}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Previous Month</div>
                <div className="stat-value">{previousMonthData.patients}</div>
                <div className="stat-subvalue neutral">
                  Last month count
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Active Months</div>
                <div className="stat-value">{activeMonthsCount}</div>
                <div className="stat-subvalue neutral">
                  Months with registrations
                </div>
              </div>
            </div>

            <div className="top-actions">
              <button onClick={fetchData} className="refresh-btn">
                Refresh Data
              </button>
            </div>
          </div>
        </div>

        <div className="nav-tabs">
          <button
            className={`tab-btn ${activeView === "disease" ? "active" : ""}`}
            onClick={() => setActiveView("disease")}
          >
            Disease Analytics
          </button>
          <button
            className={`tab-btn ${activeView === "growth" ? "active" : ""}`}
            onClick={() => setActiveView("growth")}
          >
            Growth Trends
          </button>
        </div>

        <div className="overview-section">
          {patients.length === 0 ? (
            <div className="content-card">
              <div className="empty-state">
                No patient data available. Please refresh or check API response.
              </div>
            </div>
          ) : activeView === "disease" ? (
            <DiseaseAgeChart patients={patients} />
          ) : (
            <GrowthChart growthData={growthData} />
          )}
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboard;