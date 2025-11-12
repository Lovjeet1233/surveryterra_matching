import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import rightSideImage from '../assets/rightside.png';

const styles = `
/* Font Imports */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Spicy+Rice&display=swap');

.surveyterra-forgot-password * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.surveyterra-forgot-password {
  width: 100%;
  height: 100vh;
  min-height: 900px; /* Added minimum height */
  position: relative;
  background: white;
  overflow: hidden;
  font-family: 'Poppins', sans-serif;
}

/* Logo */
.surveyterra-forgot-password .logo {
  position: absolute;
  left: 48px;
  top: 48px;
  width: 219.54px;
  height: 56px;
  overflow: hidden;
}

.surveyterra-forgot-password .logo-text {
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
.surveyterra-forgot-password .right-image {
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
.surveyterra-forgot-password .pagination-dots {
  position: absolute;
  left: 994px;
  top: 886px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
}

.surveyterra-forgot-password .dot-active {
  width: 32px;
  height: 10px;
  background: #515DEF;
  border-radius: 5px;
}

.surveyterra-forgot-password .dot-inactive {
  width: 10px;
  height: 10px;
  background: white;
  border-radius: 50%;
  border: 1px solid #ccc;
}

/* Form Container */
.surveyterra-forgot-password .form-container {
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
.surveyterra-forgot-password .form-title {
  color: #313131;
  font-size: 40px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  word-wrap: break-word;
}

.surveyterra-forgot-password .form-subtitle {
  opacity: 0.75;
  color: #313131;
  font-size: 16px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  word-wrap: break-word;
  margin-bottom: 24px;
}

/* Input Field */
.surveyterra-forgot-password .input-field {
  width: 100%;
  height: 56px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  margin-bottom: 24px;
}

.surveyterra-forgot-password .input-wrapper {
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

.surveyterra-forgot-password .input-wrapper:focus-within {
  border-color: #515DEF;
}

.surveyterra-forgot-password .input-content {
  width: 100%;
  padding: 8px 16px;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.surveyterra-forgot-password .input-main {
  flex: 1;
  height: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.surveyterra-forgot-password .input-value {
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

.surveyterra-forgot-password .input-label {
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

.surveyterra-forgot-password .input-wrapper:focus-within .input-label {
  color: #515DEF;
}

/* Submit Button */
.surveyterra-forgot-password .submit-button {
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

.surveyterra-forgot-password .submit-button:hover {
  background: #7FE650;
  transform: translateY(-1px);
}

.surveyterra-forgot-password .submit-button-text {
  color: black;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

/* Back to Login Link */
.surveyterra-forgot-password .back-link {
  width: 100%;
  text-align: center;
}

.surveyterra-forgot-password .back-text {
  color: #313131;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
}

.surveyterra-forgot-password .back-link-text {
  color: #FF8682;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
}

.surveyterra-forgot-password .back-link-text:hover {
  text-decoration: underline;
}

/* Info Box */
.surveyterra-forgot-password .info-box {
  width: 100%;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #515DEF;
  margin-bottom: 24px;
}

.surveyterra-forgot-password .info-text {
  color: #313131;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  line-height: 1.5;
}

/* Responsive Design */
@media (max-width: 1400px) {
  .surveyterra-forgot-password .right-image {
    left: 620px;
    width: 516px;
    height: 716px;
  }
  
  .surveyterra-forgot-password .pagination-dots {
    left: 844px;
  }
}

@media (max-width: 1200px) {
  .surveyterra-forgot-password .right-image {
    display: none;
  }
  
  .surveyterra-forgot-password .pagination-dots {
    display: none;
  }
  
  .surveyterra-forgot-password .form-container {
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (max-width: 600px) {
  .surveyterra-forgot-password .form-container {
    width: 90%;
    left: 5%;
    transform: none;
  }
  
  .surveyterra-forgot-password .logo {
    left: 20px;
    top: 20px;
  }
  
  .surveyterra-forgot-password .submit-button {
    width: 100%;
  }
}
`;

// Types
interface ForgotPasswordFormData {
  email: string;
}

interface SurveyTerraForgotPasswordProps {
  onSubmit?: (formData: ForgotPasswordFormData) => void;
  onBackToLogin?: () => void;
  rightImageSrc?: string;
  isLoading?: boolean;
}

const SurveyTerraForgotPassword: React.FC<SurveyTerraForgotPasswordProps> = ({
  onSubmit,
  onBackToLogin,
  rightImageSrc,
  isLoading = false
}) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: ''
  });

  // Inject styles
  React.useEffect(() => {
    const styleId = 'surveyterra-forgot-password-styles';
    if (!document.getElementById(styleId)) {
      const styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }
  }, []);

  const handleInputChange = (field: keyof ForgotPasswordFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    } else {
      // Default behavior - navigate to verify code
      navigate('/verify-code');
    }
  };

  return (
    <div className="surveyterra-forgot-password">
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

      {/* Forgot Password Form */}
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-title">Forgot Password?</div>
        <div className="form-subtitle">
          No worries! Enter your email address and we'll send you a verification code to reset your password.
        </div>

        {/* Info Box */}
        <div className="info-box">
          <div className="info-text">
            💡 Make sure to check your spam folder if you don't see the email in your inbox within a few minutes.
          </div>
        </div>

        {/* Email Field */}
        <div className="input-field">
          <div className="input-wrapper">
            <div className="input-content">
              <div className="input-main">
                <input
                  type="email"
                  className="input-value"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="john.doe@gmail.com"
                  required
                />
                <div className="input-label">Email</div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit-button"
          disabled={isLoading}
        >
          <div className="submit-button-text">
            {isLoading ? 'Sending Code...' : 'Send Verification Code'}
          </div>
        </button>
        
        {/* Back to Login */}
        <div className="back-link">
          <span className="back-text">Remember your password? </span>
          <a 
            href="#" 
            className="back-link-text"
            onClick={(e) => {
              e.preventDefault();
              if (onBackToLogin) {
                onBackToLogin();
              } else {
                navigate('/login');
              }
            }}
          >
            Back to Login
          </a>
        </div>
      </form>
    </div>
  );
};

export default SurveyTerraForgotPassword;
