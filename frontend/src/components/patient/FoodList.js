import React, { useState, useEffect } from 'react';

const getMealGradient = (mealType) => {
  const gradients = {
    breakfast: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    lunch: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    eveningSnacks: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    dinner: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)'
  };
  return gradients[mealType] || 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)';
};

const FoodCardEnterprise = ({ food, type }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  return (
    <div 
      style={{
        background: 'white', borderRadius: '20px', overflow: 'hidden',
        boxShadow: isHovered 
          ? '0 20px 40px -10px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.9)'
          : '0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.6)',
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        height: '100%', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.05)',
        borderLeft: type === 'avoid' ? '5px solid #ef4444' : '5px solid #10b981'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{
        width: '100%', height: '160px', overflow: 'hidden', position: 'relative',
        background: 'linear-gradient(45deg, #f8fafc, #e2e8f0)'
      }}>
        <img 
          src={food.image || 'https://picsum.photos/300/160'}
          alt={food.name}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)'
          }}
          onError={(e) => e.target.src = 'https://picsum.photos/300/160'}
        />
      </div>

      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0,
          lineHeight: '1.2', display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden'
        }}>
          {food.name}
        </h3>
      </div>
    </div>
  );
};

const FoodList = ({ patientDiseases = [], patientSeverityList = [] }) => {
  const [allFoodsData, setAllFoodsData] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/food.json')
      .then(res => res.json())
      .then(data => {
        console.log('✅ JSON LOADED');
        setAllFoodsData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ JSON Error', err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!allFoodsData || !patientDiseases.length) return;

    const filteredFoods = [];

    const diseaseKeyMap = {
      'diabetes': 'diabetesFoods',
      'bp': 'bpFoods',
      'blood pressure': 'bpFoods',

      'kidney': 'kidneyFoods',
      'kidney disease': 'kidneyFoods',

      'heart': 'heartFoods',
      'heart disease': 'heartFoods'
    };

    const severityMap = {
      low: 'stage1',
      normal: 'stage2',
      high: 'stage3'
    };

    patientDiseases.forEach((disease, index) => {
      let severity = patientSeverityList[index] || 'low';

      const jsonKey = diseaseKeyMap[disease?.toLowerCase()] || disease;

      // 🔥 FIX FOR KIDNEY & HEART
      if (jsonKey === 'kidneyFoods' || jsonKey === 'heartFoods') {
        severity = severityMap[severity] || 'stage1';
      }

      console.log('👉', disease, jsonKey, severity);

      if (allFoodsData[jsonKey]?.[severity]) {
        const severityData = allFoodsData[jsonKey][severity];
        const mealTypes = ['breakfast', 'lunch', 'eveningSnacks', 'dinner'];

        mealTypes.forEach(mealType => {
          // ✅ Recommended
          if (severityData[mealType]) {
            severityData[mealType].slice(0, 4).forEach((food, idx) => {
              filteredFoods.push({
                ...food,
                mealType,
                section: 'recommended',
                disease,
                severity,
                type: 'recommended',
                uniqueKey: `${disease}-${severity}-${mealType}-rec-${idx}`
              });
            });
          }

          // ❌ Avoid
          const avoidKey = `avoid${mealType.charAt(0).toUpperCase() + mealType.slice(1)}`;
          if (severityData[avoidKey]) {
            severityData[avoidKey].slice(0, 4).forEach((food, idx) => {
              filteredFoods.push({
                ...food,
                mealType,
                section: 'avoid',
                disease,
                severity,
                type: 'avoid',
                uniqueKey: `${disease}-${severity}-${mealType}-avoid-${idx}`
              });
            });
          }
        });
      }
    });

    setFoods(filteredFoods);
  }, [allFoodsData, patientDiseases, patientSeverityList]);

  const groupFoods = (foods) => {
    const groups = {};
    foods.forEach(food => {
      const key = `${food.mealType}_${food.section}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(food);
    });
    return groups;
  };

  if (loading) {
    return <div style={{padding: '40px', textAlign: 'center'}}>Loading Foods...</div>;
  }

  const foodGroups = groupFoods(foods);

  return (
    <div style={{
      maxWidth: '1400px', margin: '0 auto', padding: '32px 20px',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)', minHeight: '100vh'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: '900', margin: '0 0 8px' }}>
          🍽️ Foods for {patientDiseases.join(', ')}
        </h1>
        <div style={{ fontSize: '16px', color: '#64748b' }}>
          {foods.length} Foods Found
        </div>
      </div>

      {foods.length === 0 ? (
        <div style={{padding: '60px 20px', textAlign: 'center', background: 'white', borderRadius: '24px'}}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🍽️</div>
          <h2 style={{ fontSize: '28px', color: '#64748b' }}>No Foods Found</h2>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {Object.entries(foodGroups).map(([groupKey, groupFoods]) => {
            const [mealType, section] = groupKey.split('_');
            const isAvoid = section === 'avoid';
            const displayName = isAvoid 
              ? 'AVOID' 
              : mealType.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

            return (
              <section key={groupKey} style={{
                background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(16px)',
                borderRadius: '24px', padding: '32px', 
                border: `2px solid ${isAvoid ? '#fee2e2' : '#dcfce7'}`
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ 
                    width: '8px', height: '32px', borderRadius: '4px', 
                    background: getMealGradient(mealType) 
                  }} />
                  <h2 style={{ 
                    fontSize: '24px', fontWeight: '800', margin: 0,
                    color: isAvoid ? '#dc2626' : '#059669'
                  }}>
                    {displayName}
                  </h2>
                </div>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', 
                  gap: '16px' 
                }}>
                  {groupFoods.map(food => (
                    <FoodCardEnterprise 
                      key={food.uniqueKey} 
                      food={food} 
                      type={food.type} 
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FoodList;