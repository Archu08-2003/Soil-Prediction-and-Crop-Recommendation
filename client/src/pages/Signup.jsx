import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { PiEnvelopeSimple, PiLockKey, PiUser } from 'react-icons/pi';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleOnChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration Failed');
    }
  };

  return (
    <div className="main-container center-content">
      <motion.div 
        className="glass-card" 
        style={{ width: '400px', maxWidth: '90%' }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>Create Account</h2>
        
        {error && (
          <div style={{ padding: '0.8rem', backgroundColor: 'var(--error)', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={onSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <PiUser style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }} size={24} />
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleOnChange}
                className="premium-input" 
                style={{ paddingLeft: '44px' }}
                placeholder="John Doe" 
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <div style={{ position: 'relative' }}>
              <PiEnvelopeSimple style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }} size={24} />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleOnChange}
                className="premium-input" 
                style={{ paddingLeft: '44px' }}
                placeholder="Enter your email address" 
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
              <PiLockKey style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-secondary)' }} size={24} />
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleOnChange}
                className="premium-input" 
                style={{ paddingLeft: '44px' }}
                placeholder="Create a strong password" 
                minLength="6"
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Sign Up
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-light)', fontWeight: 'bold' }}>Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
