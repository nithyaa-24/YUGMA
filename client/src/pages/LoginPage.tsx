import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User, Lock, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import './LoginPage.css';

const LoginPage: React.FC = () => {
  const { login, loginAttempts, isLockedOut, lockoutTimeRemaining } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLockedOut) {
      setError('Account is locked. Try again after sometime.');
      return;
    }

    setError('');
    setLoading(true);

    const success = await login(username, password);

    if (!success) {
      setError('Incorrect details. Please check.');
    }
    
    setLoading(false);
  };

  const formatLockoutTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="login-container">
      {/* Background Elements */}
      <div className="login-bg-overlay"></div>
      <div className="login-bg-circles">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="login-form-container"
      >
        <form className="login-form-modern" onSubmit={handleSubmit} noValidate>
          {/* Modern Logo Section */}
          <motion.div 
            className="login-header"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <img
              src="/logo-light.png"
              alt="YUGMA Logo"
              className="login-logo-modern"
            />
          </motion.div>

          {/* Enhanced Error/Warning Messages */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="alert alert-error"
              >
                <AlertCircle className="alert-icon" />
                <span>{error}</span>
              </motion.div>
            )}

            {isLockedOut && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="alert alert-error"
              >
                <AlertCircle className="alert-icon" />
                <span>Account locked for {formatLockoutTime(lockoutTimeRemaining)} due to too many failed attempts.</span>
              </motion.div>
            )}

            {loginAttempts > 0 && loginAttempts < 3 && !error && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="alert alert-warning"
              >
                <AlertCircle className="alert-icon" />
                <span>{3 - loginAttempts} attempt(s) remaining before account lockout.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Modern Input Fields */}
          <div className="form-fields">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className={`input-group-modern ${focusedField === 'username' ? 'focused' : ''} ${username ? 'filled' : ''}`}
            >
              <User className="input-icon" />
              <input
                type="text"
                placeholder=" "
                aria-label="Username"
                className="login-input-modern"
                value={username}
                onChange={e => setUsername(e.target.value)}
                onFocus={() => setFocusedField('username')}
                onBlur={() => setFocusedField(null)}
                required
                disabled={isLockedOut}
              />
              <label className="floating-label">Username</label>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className={`input-group-modern ${focusedField === 'password' ? 'focused' : ''} ${password ? 'filled' : ''}`}
            >
              <Lock className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder=" "
                aria-label="Password"
                className="login-input-modern"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                required
                disabled={isLockedOut}
              />
              <label className="floating-label">Password</label>
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLockedOut}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </motion.div>
          </div>

          {/* Enhanced Options Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="options-row-modern"
          >
            <label className="remember-me-modern">
              <input
                type="checkbox"
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
                disabled={isLockedOut}
                className="checkbox-modern"
              />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="/forgot" className="forgot-link-modern">
              Forgot password?
            </a>
          </motion.div>

          {/* Modern Login Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <motion.button
              type="submit"
              className="login-button-modern"
              disabled={loading || isLockedOut}
              whileHover={!loading && !isLockedOut ? { scale: 1.02, y: -2 } : {}}
              whileTap={!loading && !isLockedOut ? { scale: 0.98 } : {}}
            >
              {loading ? (
                <span className="button-loading">
                  <Loader className="spinner" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </motion.button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
};

export default LoginPage;
