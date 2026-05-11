import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { PiClockBold, PiMapPinBold, PiPlantBold } from 'react-icons/pi';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('/api/recommendation/history');
        setHistory(res.data);
      } catch (err) {
        setError('Failed to fetch history.');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return <div className="main-container center-content"><div className="loader" style={{ width: '40px', height: '40px' }}></div></div>;
  }

  return (
    <div className="main-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
          <h1 style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <PiClockBold /> Analysis History
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>View your past soil analyses and crop recommendations.</p>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(207, 102, 121, 0.1)', border: '1px solid var(--error)', color: 'var(--error)', borderRadius: '8px', marginBottom: '2rem' }}>
            {error}
          </div>
        )}

        {history.length === 0 && !error ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
            <PiPlantBold size={64} style={{ opacity: 0.2, marginBottom: '1rem' }} />
            <h3>No history found</h3>
            <p>You haven't run any soil analyses yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {history.map((record) => (
              <motion.div 
                key={record._id} 
                className="glass-card"
                whileHover={{ y: -5, boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}
                style={{ cursor: 'pointer', padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
              >
                {/* Decorative Side Ribbon */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: 'var(--primary-color)' }}></div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ color: 'white', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <PiPlantBold color="var(--primary-light)" /> {record.recommendedCrop}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {new Date(record.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div style={{ backgroundColor: 'rgba(46, 125, 50, 0.2)', color: 'var(--primary-light)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    {record.soilData.soilType} Soil
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                  {record.uploadedImage && (
                    <div style={{ width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <img src={`http://localhost:5000/${record.uploadedImage}`} alt="Soil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }} />
                    </div>
                  )}
                  <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem', color: '#ccc' }}>
                    <div><strong>pH:</strong> {record.soilData.pH}</div>
                    <div><strong>Moisture:</strong> {record.soilData.moisture}%</div>
                    <div><strong>Temp:</strong> {record.weatherData.temperature}°C</div>
                    <div><strong>Rain:</strong> {record.weatherData.rainfall}mm</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                  <PiMapPinBold /> {record.location.latitude.toFixed(4)}, {record.location.longitude.toFixed(4)}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default History;
