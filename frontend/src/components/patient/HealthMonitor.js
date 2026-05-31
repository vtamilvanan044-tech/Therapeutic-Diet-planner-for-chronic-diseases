// src/components/patient/HealthMonitor.jsx - CLEAN SIMPLE THEME
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HealthMonitor = ({ patientId }) => {
  const navigate = useNavigate();
  const [disease, setDisease] = useState('select');
  const [fastingValue, setFastingValue] = useState('');
  const [postValue, setPostValue] = useState('');
  const [singleValue, setSingleValue] = useState('');
  const [liveRange, setLiveRange] = useState(null);
  const [showLiveRange, setShowLiveRange] = useState(false);

  const diseaseConfig = {
    diabetes: {
      name: 'Blood Sugar',
      unit: 'mg/dL',
      hasTwoValues: true,
      ranges: {
        fasting: { low: 70, normal: 99, high: 126 },
        postprandial: { low: 70, normal: 140, high: 200 }
      }
    },
    bp: {
      name: 'Blood Pressure',
      unit: 'mmHg',
      hasTwoValues: false,
      ranges: { low: 90, normal: 120, high: 140 }
    },
    kidney: {
      name: 'Creatinine',
      unit: 'mg/dL',
      hasTwoValues: false,
      ranges: {
        stage1: { min: 0, max: 0.6 },
        stage2: { min: 0.61, max: 1.2 },
        stage3: { min: 1.21, max: Infinity }
      }
    },
    heart: {
      name: 'LDL Cholesterol',
      unit: 'mg/dL',
      hasTwoValues: false,
      ranges: {
        stage1: { min: 0, max: 99 },
        stage2: { min: 100, max: 129 },
        stage3: { min: 130, max: Infinity }
      }
    }
  };

  const config = disease === 'select' ? null : diseaseConfig[disease];

  const getRangeOptions = () => {
    if (!config) return [];

    if (disease === 'diabetes') {
      return [
        { id: 'low', title: 'LOW', color: '#60a5fa', range: '<70' },
        { id: 'normal', title: 'NORMAL', color: '#10b981', range: '70-99' },
        { id: 'high', title: 'HIGH', color: '#f87171', range: '≥126' }
      ];
    }

    if (disease === 'kidney') {
      return [
        {
          id: 'stage1',
          title: 'STAGE 1',
          color: '#10b981',
          range: `${config.ranges.stage1.min}-${config.ranges.stage1.max}`
        },
        {
          id: 'stage2',
          title: 'STAGE 2',
          color: '#f59e0b',
          range: `${config.ranges.stage2.min}-${config.ranges.stage2.max}`
        },
        {
          id: 'stage3',
          title: 'STAGE 3',
          color: '#f87171',
          range: `≥${config.ranges.stage3.min}`
        }
      ];
    }

    if (disease === 'heart') {
      return [
        {
          id: 'stage1',
          title: 'STAGE 1',
          color: '#60a5fa',
          range: `${config.ranges.stage1.min}-${config.ranges.stage1.max}`
        },
        {
          id: 'stage2',
          title: 'STAGE 2',
          color: '#10b981',
          range: `${config.ranges.stage2.min}-${config.ranges.stage2.max}`
        },
        {
          id: 'stage3',
          title: 'STAGE 3',
          color: '#f87171',
          range: `≥${config.ranges.stage3.min}`
        }
      ];
    }

    return [
      { id: 'low', title: 'LOW', color: '#60a5fa', range: `<${config.ranges.low}` },
      { id: 'normal', title: 'NORMAL', color: '#10b981', range: `${config.ranges.low}-${config.ranges.normal}` },
      { id: 'high', title: 'HIGH', color: '#f87171', range: `≥${config.ranges.high}` }
    ];
  };

  const rangeOptions = getRangeOptions();

  const calculateLiveRange = () => {
    if (!config) return null;

    const value1 = parseFloat(fastingValue);
    const value2 = parseFloat(postValue);
    const value = parseFloat(singleValue);

    if (config.hasTwoValues) {
      if (isNaN(value1) || isNaN(value2)) return null;

      if (
        value1 < config.ranges.fasting.low ||
        value2 < config.ranges.postprandial.low
      ) {
        return 'low';
      }

      if (
        value1 >= config.ranges.fasting.high ||
        value2 >= config.ranges.postprandial.high
      ) {
        return 'high';
      }

      return 'normal';
    }

    if (isNaN(value)) return null;

    if (disease === 'kidney') {
      if (value >= config.ranges.stage1.min && value <= config.ranges.stage1.max) {
        return 'stage1';
      }
      if (value >= config.ranges.stage2.min && value <= config.ranges.stage2.max) {
        return 'stage2';
      }
      if (value >= config.ranges.stage3.min) {
        return 'stage3';
      }
      return null;
    }

    if (disease === 'heart') {
      if (value >= config.ranges.stage1.min && value <= config.ranges.stage1.max) {
        return 'stage1';
      }
      if (value >= config.ranges.stage2.min && value <= config.ranges.stage2.max) {
        return 'stage2';
      }
      if (value >= config.ranges.stage3.min) {
        return 'stage3';
      }
      return null;
    }

    if (value < config.ranges.low) return 'low';
    if (value >= config.ranges.high) return 'high';
    return 'normal';
  };

  useEffect(() => {
    setShowLiveRange(false);
    setLiveRange(null);
    setFastingValue('');
    setPostValue('');
    setSingleValue('');
  }, [disease]);

  useEffect(() => {
    if (!config) {
      setLiveRange(null);
      setShowLiveRange(false);
      return;
    }

    const range = calculateLiveRange();

    if (range) {
      setLiveRange(range);
      setShowLiveRange(true);
    } else {
      setLiveRange(null);
      setShowLiveRange(false);
    }
  }, [fastingValue, postValue, singleValue, disease]);

  const selectRange = (rangeId) => {
    navigate(`/disease-selector?disease=${disease}&severity=${rangeId}&patientId=${patientId}`);
  };

  const clearForm = () => {
    setFastingValue('');
    setPostValue('');
    setSingleValue('');
    setLiveRange(null);
    setShowLiveRange(false);
    setDisease('select');
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1e1b4b 50%, #1e3a8a 100%);
          padding: 2rem 1rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: #e2e8f0;
        }

        .card {
          background: #0f0f17;
          border: 1px solid #1e3a8a;
          border-radius: 16px;
          padding: 2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .header {
          text-align: center;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid #1e3a8a;
        }

        .title {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #a5b4fc);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .subtitle {
          color: #94a3b8;
          font-size: 1rem;
          font-weight: 500;
        }

        .select-group {
          margin-bottom: 2rem;
        }

        .label {
          display: block;
          font-size: 0.875rem;
          font-weight: 700;
          color: #94a3b8;
          margin-bottom: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .select {
          width: 100%;
          padding: 1rem 1.25rem;
          border: 2px solid #1e3a8a;
          border-radius: 12px;
          background: #1e1b4b;
          color: #e2e8f0;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
        }

        .select:focus {
          outline: none;
          border-color: #60a5fa;
        }

        .input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .input-group {
          position: relative;
        }

        .input {
          width: 100%;
          padding: 1rem 1.25rem;
          border: 2px solid #1e3a8a;
          border-radius: 12px;
          background: #1e1b4b;
          color: #e2e8f0;
          font-size: 1rem;
          font-weight: 500;
        }

        .input:focus {
          outline: none;
          border-color: #60a5fa;
        }

        .input-label {
          position: absolute;
          top: -0.75rem;
          left: 1.25rem;
          background: #0f0f17;
          padding: 0 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: #94a3b8;
        }

        .live-status {
          background: rgba(16, 185, 129, 0.1);
          border: 2px solid #10b981;
          border-radius: 12px;
          padding: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .live-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .live-icon {
          width: 24px;
          height: 24px;
          color: #10b981;
        }

        .live-title {
          font-size: 1rem;
          font-weight: 700;
          color: #10b981;
          margin-bottom: 0.25rem;
        }

        .live-range {
          font-size: 0.95rem;
          font-weight: 600;
          color: #059669;
        }

        .ranges {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .range-item {
          padding: 1.25rem;
          border-radius: 12px;
          cursor: pointer;
          text-align: center;
          border: 2px solid transparent;
        }

        .range-low { 
          background: rgba(96, 165, 250, 0.1); 
          border-color: #60a5fa; 
          color: #60a5fa;
        }
        .range-normal { 
          background: rgba(16, 185, 129, 0.1); 
          border-color: #10b981; 
          color: #10b981;
        }
        .range-high { 
          background: rgba(248, 113, 113, 0.1); 
          border-color: #f87171; 
          color: #f87171;
        }
        .range-stage1 {
          background: rgba(16, 185, 129, 0.1);
          border-color: #10b981;
          color: #10b981;
        }
        .range-stage2 {
          background: rgba(245, 158, 11, 0.1);
          border-color: #f59e0b;
          color: #f59e0b;
        }
        .range-stage3 {
          background: rgba(248, 113, 113, 0.1);
          border-color: #f87171;
          color: #f87171;
        }

        .range-active {
          border-width: 3px;
        }

        .range-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .range-value {
          font-size: 0.8rem;
          font-weight: 500;
          margin-bottom: 0.75rem;
        }

        .range-bar {
          height: 5px;
          background: #1e1b4b;
          border-radius: 3px;
          overflow: hidden;
        }

        .range-fill {
          height: 100%;
          border-radius: 3px;
        }

        .range-low .range-fill { background: #60a5fa; width: 40%; }
        .range-normal .range-fill { background: #10b981; width: 70%; }
        .range-high .range-fill { background: #f87171; width: 100%; }
        .range-stage1 .range-fill { background: #10b981; width: 35%; }
        .range-stage2 .range-fill { background: #f59e0b; width: 70%; }
        .range-stage3 .range-fill { background: #f87171; width: 100%; }

        .actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .btn {
          padding: 0.875rem 2rem;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
        }

        .btn-clear {
          background: #1e1b4b;
          color: #e2e8f0;
          border: 2px solid #1e3a8a;
        }

        @media (max-width: 640px) {
          .container {
            padding: 1.5rem 1rem;
          }
          
          .card {
            padding: 1.75rem;
          }
          
          .input-row {
            grid-template-columns: 1fr;
          }
          
          .ranges {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="container">
        <div className="card">
          <div className="header">
            <h1 className="title">Health Monitor</h1>
            <p className="subtitle">
              Patient ID: <strong style={{ color: '#60a5fa' }}>{patientId}</strong>
            </p>
          </div>

          <div className="select-group">
            <label className="label">Select Parameter</label>
            <select
              value={disease}
              onChange={(e) => setDisease(e.target.value)}
              className="select"
            >
              <option value="select">Choose Parameter</option>
              <option value="diabetes">Blood Sugar</option>
              <option value="bp">Blood Pressure</option>
              <option value="kidney">Kidney Function</option>
              <option value="heart">Heart Health</option>
            </select>
          </div>

          {config && (
            <>
              <div className="select-group">
                <label className="label">
                  {config.name} ({config.unit})
                </label>
                <div className="input-row">
                  {config.hasTwoValues ? (
                    <>
                      <div className="input-group">
                        <input
                          type="number"
                          step="0.1"
                          placeholder="Fasting"
                          value={fastingValue}
                          onChange={(e) => setFastingValue(e.target.value)}
                          className="input"
                        />
                        <span className="input-label">Fasting</span>
                      </div>
                      <div className="input-group">
                        <input
                          type="number"
                          step="0.1"
                          placeholder="Post Meal"
                          value={postValue}
                          onChange={(e) => setPostValue(e.target.value)}
                          className="input"
                        />
                        <span className="input-label">Post Meal</span>
                      </div>
                    </>
                  ) : (
                    <div className="input-group">
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Enter value"
                        value={singleValue}
                        onChange={(e) => setSingleValue(e.target.value)}
                        className="input"
                      />
                      <span className="input-label">Current</span>
                    </div>
                  )}
                </div>
              </div>

              {showLiveRange && liveRange && (
                <div className="live-status">
                  <div className="live-header">
                    <svg className="live-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <div className="live-title">Live Status</div>
                      <div className="live-range">
                        {rangeOptions.find((r) => r.id === liveRange)?.title}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="ranges">
                {rangeOptions.map((range) => (
                  <div
                    key={range.id}
                    className={`range-item range-${range.id} ${liveRange === range.id ? 'range-active' : ''}`}
                    onClick={() => selectRange(range.id)}
                  >
                    <div className="range-title">{range.title}</div>
                    <div className="range-value">{range.range}</div>
                    <div className="range-bar">
                      <div className="range-fill" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="actions">
            <button onClick={clearForm} className="btn btn-clear">
              Clear All
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HealthMonitor;