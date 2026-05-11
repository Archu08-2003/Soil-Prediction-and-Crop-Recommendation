import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PiThermometerBold, PiDropBold, PiCloudRainBold, PiPlantBold, PiInfoBold } from 'react-icons/pi';

const StatCard = ({ icon, label, value, color }) => (
  <div style={{
    background: 'rgba(255,255,255,0.03)',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    border: `1px solid rgba(255,255,255,0.05)`
  }}>
    <div style={{ 
      background: `${color}20`, 
      color: color, 
      padding: '1rem', 
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {icon}
    </div>
    <div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{label}</p>
      <h3 style={{ color: 'var(--text-primary)', margin: 0 }}>{value}</h3>
    </div>
  </div>
);

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { result } = location.state || {};

  if (!result) {
    return (
      <div className="main-container center-content">
        <div style={{ textAlign: 'center' }}>
          <PiInfoBold size={48} color="var(--error)" style={{ marginBottom: '1rem' }} />
          <h2>No Analysis Data Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Please submit a soil image first.</p>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  const { soilData, weatherData, recommendedCrop, location: soilLocation, locationSource } = result;

  return (
    <div className="main-container" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{ color: 'var(--primary-color)' }}>Analysis Complete</h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Location: {soilLocation?.latitude?.toFixed(4)}, {soilLocation?.longitude?.toFixed(4)} 
              <span style={{ marginLeft: '1rem', fontSize: '0.8rem', opacity: 0.7 }}>({locationSource || 'Auto-detected'})</span>
            </p>
          </div>
          <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>Analyze Another</button>
        </div>

        {/* Final Recommendation Highlight */}
        <motion.div 
          className="glass-card" 
          style={{ 
            marginBottom: '2rem', 
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.2) 0%, rgba(27, 94, 32, 0.4) 100%)',
            borderColor: 'var(--primary-color)',
            textAlign: 'center',
            padding: '3rem 2rem'
          }}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
        >
          <PiPlantBold size={64} color="#A5D6A7" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.2rem', color: '#A5D6A7', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>
            Recommended Crop
          </h2>
          <h1 style={{ fontSize: '3.5rem', margin: 0, color: 'white', textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
            {recommendedCrop}
          </h1>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          
          {/* Soil Metrics */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary-color)', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.8rem' }}>
              Soil Composition
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <StatCard icon={<PiPlantBold size={24}/>} label="Type" value={soilData.soilType} color="#F9A825" />
              <StatCard icon={<PiInfoBold size={24}/>} label="pH Level" value={soilData.pH} color="#FF5252" />
              <StatCard icon={<strong style={{fontSize:'1.2rem'}}>N</strong>} label="Nitrogen" value={`${soilData.nitrogen} mg/kg`} color="#4CAF50" />
              <StatCard icon={<strong style={{fontSize:'1.2rem'}}>P</strong>} label="Phosphorus" value={`${soilData.phosphorus} mg/kg`} color="#2196F3" />
              <StatCard icon={<strong style={{fontSize:'1.2rem'}}>K</strong>} label="Potassium" value={`${soilData.potassium} mg/kg`} color="#9C27B0" />
              <StatCard icon={<PiDropBold size={24}/>} label="Moisture" value={`${soilData.moisture}%`} color="#00BCD4" />
            </div>
          </div>

          {/* Weather Metrics */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#4FC3F7', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.8rem' }}>
              Local Climate
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              <StatCard icon={<PiThermometerBold size={32}/>} label="Average Temperature" value={`${weatherData.temperature}°C`} color="#FF9800" />
              <StatCard icon={<PiDropBold size={32}/>} label="Average Humidity" value={`${weatherData.humidity}%`} color="#03A9F4" />
              <StatCard icon={<PiCloudRainBold size={32}/>} label="Annual Rainfall" value={`${weatherData.rainfall} mm`} color="#3F51B5" />
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Results;
