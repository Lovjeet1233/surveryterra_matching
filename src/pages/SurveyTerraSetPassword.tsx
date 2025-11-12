import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import rightSideImage from '../assets/rightside.png';

const styles = `
/* Font Imports */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Spicy+Rice&display=swap');

.surveyterra-set-password * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.surveyterra-set-password {
  width: 100%;
  height: 100vh;
  min-height: 900px; /* Added minimum height */
  position: relative;
  background: white;
  overflow: hidden;
  font-family: 'Poppins', sans-serif;
}

/* Logo */
.surveyterra-set-password .logo {
  position: absolute;
  left: 48px;
  top: 48px;
  width: 219.54px;
  height: 56px;
  overflow: hidden;
}

.surveyterra-set-password .logo-text {
  position: absolute;
  left: 0;
  top: 14px;
  color: black;
  font-size: 36px;
  font-family: 'Spicy Rice', cursive;
  font-weight: 400;
  line-height: 28px;
  word-wrap: break-word;
}

/* Right Side Image */
.surveyterra-set-password .right-image {
  width: 616px;
  height: 816px;
  position: absolute;
  left: 720px;
  top: 104px;
  background: #D9D9D9;
  border-radius: 30px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* Pagination Dots */
.surveyterra-set-password .pagination-dots {
  position: absolute;
  left: 994px;
  top: 886px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
}

.surveyterra-set-password .dot-active {
  width: 32px;
  height: 10px;
  background: #515DEF;
  border-radius: 5px;
}

.surveyterra-set-password .dot-inactive {
  width: 10px;
  height: 10px;
  background: white;
  border-radius: 50%;
  border: 1px solid #ccc;
}

/* Form Container */
.surveyterra-set-password .form-container {
  width: 512px;
  position: absolute;
  left: 104px;
  top: 204px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 24px;
}

/* Header */
.surveyterra-set-password .form-title {
  color: #313131;
  font-size: 40px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  word-wrap: break-word;
}

.surveyterra-set-password .form-subtitle {
  opacity: 0.75;
  color: #313131;
  font-size: 16px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  word-wrap: break-word;
  margin-bottom: 24px;
}

/* Input Field */
.surveyterra-set-password .input-field {
  width: 100%;
  height: 56px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin-bottom: 24px;
}

.surveyterra-set-password .input-wrapper {
  width: 100%;
  background: white;
  border-radius: 4px;
  border: 1px solid #79747E;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
  position: relative;
}

.surveyterra-set-password .input-wrapper:focus-within {
  border-color: #515DEF;
}

.surveyterra-set-password .input-content {
  width: 100%;
  padding: 8px 16px;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.surveyterra-set-password .input-main {
  flex: 1;
  height: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.surveyterra-set-password .input-value {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: #1C1B1F;
  font-size: 16px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  padding: 0;
}

.surveyterra-set-password .input-label {
  position: absolute;
  left: -4px;
  top: -16px;
  padding: 0 4px;
  background: white;
  color: #1C1B1F;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  transition: all 0.2s ease;
}

.surveyterra-set-password .input-wrapper:focus-within .input-label {
  color: #515DEF;
}

/* Password Field */
.surveyterra-set-password .password-toggle {
  width: 48px;
  height: 48px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.surveyterra-set-password .eye-icon {
  width: 24px;
  height: 24px;
  position: relative;
  overflow: hidden;
}

/* Password Strength */
.surveyterra-set-password .password-strength {
  width: 100%;
  margin-top: -16px;
  margin-bottom: 16px;
}

.surveyterra-set-password .strength-label {
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  margin-bottom: 8px;
}

.surveyterra-set-password .strength-label.weak {
  color: #FF6B6B;
}

.surveyterra-set-password .strength-label.medium {
  color: #FFB800;
}

.surveyterra-set-password .strength-label.strong {
  color: #4CAF50;
}

.surveyterra-set-password .strength-bar {
  width: 100%;
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 8px;
}

.surveyterra-set-password .strength-fill {
  height: 100%;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.surveyterra-set-password .strength-fill.weak {
  background: #FF6B6B;
  width: 25%;
}

.surveyterra-set-password .strength-fill.medium {
  background: #FFB800;
  width: 65%;
}

.surveyterra-set-password .strength-fill.strong {
  background: #4CAF50;
  width: 100%;
}

.surveyterra-set-password .password-requirements {
  font-size: 12px;
  color: #666;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  line-height: 1.4;
}

/* Submit Button */
.surveyterra-set-password .submit-button {
  width: 512px;
  height: 48px;
  padding: 8px 16px;
  background: #91FF66;
  border-radius: 4px;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 16px;
}

.surveyterra-set-password .submit-button:hover {
  background: #7FE650;
  transform: translateY(-1px);
}

.surveyterra-set-password .submit-button:disabled {
  background: #e0e0e0;
  color: #888;
  cursor: not-allowed;
  transform: none;
}

.surveyterra-set-password .submit-button-text {
  color: black;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

/* Success Message */
.surveyterra-set-password .success-section {
  width: 100%;
  text-align: center;
  padding: 24px;
  background: #f0f8ff;
  border-radius: 8px;
  border-left: 4px solid #4CAF50;
  margin-bottom: 24px;
}

.surveyterra-set-password .success-icon {
  font-size: 48px;
  color: #4CAF50;
  margin-bottom: 16px;
}

.surveyterra-set-password .success-title {
  font-size: 24px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  color: #313131;
  margin-bottom: 8px;
}

.surveyterra-set-password .success-text {
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  color: #666;
  margin-bottom: 16px;
}

.surveyterra-set-password .continue-button {
  width: 200px;
  height: 40px;
  padding: 8px 16px;
  background: #515DEF;
  border-radius: 4px;
  border: none;
  color: white;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.surveyterra-set-password .continue-button:hover {
  background: #4146d4;
}

/* Error Message */
.surveyterra-set-password .error-message {
  width: 100%;
  text-align: center;
  color: #FF6B6B;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  margin-bottom: 16px;
  padding: 12px;
  background: #ffe6e6;
  border-radius: 4px;
  border-left: 4px solid #FF6B6B;
}

/* Responsive Design */
@media (max-width: 1400px) {
  .surveyterra-set-password .right-image {
    left: 620px;
    width: 516px;
    height: 716px;
  }
  
  .surveyterra-set-password .pagination-dots {
    left: 844px;
  }
}

@media (max-width: 1200px) {
  .surveyterra-set-password .right-image {
    display: none;
  }
  
  .surveyterra-set-password .pagination-dots {
    display: none;
  }
  
  .surveyterra-set-password .form-container {
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (max-width: 600px) {
  .surveyterra-set-password .form-container {
    width: 90%;
    left: 5%;
    transform: none;
  }
  
  .surveyterra-set-password .logo {
    left: 20px;
    top: 20px;
  }
  
  .surveyterra-set-password .submit-button {
    width: 100%;
  }
}
`;

// Types
interface SetPasswordFormData {
  password: string;
  confirmPassword: string;
}

interface SurveyTerraSetPasswordProps {
  onSubmit?: (formData: SetPasswordFormData) => void;
  rightImageSrc?: string;
  isLoading?: boolean;
}

const SurveyTerraSetPassword: React.FC<SurveyTerraSetPasswordProps> = ({
  onSubmit,
  rightImageSrc,
  isLoading = false
}) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<SetPasswordFormData>({
    password: '',
    confirmPassword: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Inject styles
  React.useEffect(() => {
    const styleId = 'surveyterra-set-password-styles';
    if (!document.getElementById(styleId)) {
      const styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }
  }, []);

  const handleInputChange = (field: keyof SetPasswordFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 'none', score: 0 };
    
    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 2) return { strength: 'weak', score };
    if (score <= 4) return { strength: 'medium', score };
    return { strength: 'strong', score };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (passwordStrength.strength === 'weak') {
      setError('Please choose a stronger password');
      return;
    }

    if (onSubmit) {
      onSubmit(formData);
    } else {
      // Default behavior - show success and redirect
      setSuccess(true);
      setTimeout(() => {
        navigate('/index');
      }, 2000);
    }
  };

  const handleContinue = () => {
    navigate('/index');
  };

  const EyeIcon = ({ visible }: { visible: boolean }) => (
    <svg className="eye-icon" viewBox="0 0 24 24" fill="none">
      {visible ? (
        <>
          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" stroke="#313131" strokeWidth="2"/>
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="#313131" strokeWidth="2"/>
        </>
      ) : (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke="#313131" strokeWidth="2"/>
          <path d="M1 1l22 22" stroke="#313131" strokeWidth="2"/>
        </>
      )}
    </svg>
  );

  if (success) {
    return (
      <div className="surveyterra-set-password">
        {/* Logo */}
        <div className="logo">
          <div className="logo-text">SurveyTeraa</div>
        </div>

        {/* Right Side Image */}
        <div 
          className="right-image"
          style={{ backgroundImage: `url(${rightSideImage})` }}
        ></div>

        {/* Success Message */}
        <div className="form-container">
          <div className="success-section">
            <div className="success-icon">🎉</div>
            <div className="success-title">Password Set Successfully!</div>
            <div className="success-text">
              Your new password has been created. You can now access your account and start earning with surveys.
            </div>
            <button 
              className="continue-button"
              onClick={handleContinue}
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="surveyterra-set-password">
      {/* Logo */}
      <div className="logo">
        <div className="logo-text">SurveyTeraa</div>
      </div>

      {/* Right Side Image */}
      <div 
        className="right-image"
        style={{ backgroundImage: `url(${rightSideImage})` }}
      ></div>

      {/* Pagination Dots */}
      <div className="pagination-dots">
        <div className="dot-active"></div>
        <div className="dot-inactive"></div>
        <div className="dot-inactive"></div>
      </div>

      {/* Set Password Form */}
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-title">Set New Password</div>
        <div className="form-subtitle">
          Create a strong password to secure your account and protect your earnings.
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">{error}</div>
        )}

        {/* Password Field */}
        <div className="input-field">
          <div className="input-wrapper">
            <div className="input-content">
              <div className="input-main">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input-value"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="•••••••••••••••••••••••••"
                  required
                />
                <div className="input-label">New Password</div>
              </div>
              <div 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                <EyeIcon visible={showPassword} />
              </div>
            </div>
          </div>
        </div>

        {/* Password Strength */}
        {formData.password && (
          <div className="password-strength">
            <div className={`strength-label ${passwordStrength.strength}`}>
              Password Strength: {passwordStrength.strength.charAt(0).toUpperCase() + passwordStrength.strength.slice(1)}
            </div>
            <div className="strength-bar">
              <div className={`strength-fill ${passwordStrength.strength}`}></div>
            </div>
            <div className="password-requirements">
              • At least 8 characters • Include uppercase & lowercase letters • Include numbers • Include special characters
            </div>
          </div>
        )}

        {/* Confirm Password Field */}
        <div className="input-field">
          <div className="input-wrapper">
            <div className="input-content">
              <div className="input-main">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className="input-value"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="•••••••••••••••••••••••••"
                  required
                />
                <div className="input-label">Confirm Password</div>
              </div>
              <div 
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <EyeIcon visible={showConfirmPassword} />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit-button"
          disabled={isLoading || !formData.password || !formData.confirmPassword}
        >
          <div className="submit-button-text">
            {isLoading ? 'Setting Password...' : 'Set Password'}
          </div>
        </button>
      </form>
    </div>
  );
};

export default SurveyTerraSetPassword;
