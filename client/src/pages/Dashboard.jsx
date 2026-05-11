import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { PiUploadSimpleBold, PiMapPinBold, PiPlantBold } from 'react-icons/pi';

const Dashboard = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please provide a soil image.');
      return;
    }

    setLoadingAnalysis(true);
    setError(null);

    const formData = new FormData();
    formData.append('soilImage', file);

    try {
      const res = await axios.post('/api/recommendation/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      // Redirect to results page, passing the response data
      navigate('/results', { state: { result: res.data } });
    } catch (err) {
      setError(err.response?.data?.msg || 'An error occurred during analysis.');
      setLoadingAnalysis(false);
    }
  };

  return (
    <div className="main-container" style={{ padding: '2rem' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}
      >
        <h1 style={{ color: 'var(--primary-light)', marginBottom: '0.5rem' }}>Analyze Soil</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Upload a clear picture of your soil to determine its type, parameters, and get crop recommendations.
        </p>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(207, 102, 121, 0.1)', border: '1px solid var(--error)', color: 'var(--error)', borderRadius: '8px', marginBottom: '2rem' }}>
            {error}
          </div>
        )}

        <div className="glass-card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Image Upload Section */}
              <div>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <PiPlantBold color="var(--primary-color)" /> Soil Image
                </h3>
                <div 
                  style={{ 
                    border: '2px dashed var(--border-color)', 
                    borderRadius: '12px', 
                    padding: '3rem 2rem', 
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    position: 'relative'
                  }}
                  onClick={() => document.getElementById('file-upload').click()}
                >
                  {preview ? (
                    <img src={preview} alt="Soil Preview" style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '8px' }} />
                  ) : (
                    <div>
                      <PiUploadSimpleBold size={64} color="var(--text-secondary)" style={{ marginBottom: '1rem' }} />
                      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Click to upload or drag and drop</p>
                      <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>PNG, JPG up to 5MB</p>
                    </div>
                  )}
                  <input 
                    id="file-upload" 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange} 
                    style={{ display: 'none' }} 
                  />
                </div>
              </div>

            </div>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={loadingAnalysis}
                style={{ width: '100%', maxWidth: '300px', fontSize: '1.1rem', padding: '1rem' }}
              >
                {loadingAnalysis ? (
                  <><div className="loader" style={{ width: '20px', height: '20px' }}></div> Analyzing...</>
                ) : (
                  'Start Analysis'
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
