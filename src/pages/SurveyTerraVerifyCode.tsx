import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import rightSideImage from '../assets/rightside.png';

const styles = `
/* Font Imports */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Spicy+Rice&display=swap');

.surveyterra-verify-code * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.surveyterra-verify-code {
  width: 100%;
  height: 100vh;
  min-height: 900px; /* Added minimum height */
  position: relative;
  background: white;
  overflow: hidden;
  font-family: 'Poppins', sans-serif;
}

/* Logo */
.surveyterra-verify-code .logo {
  position: absolute;
  left: 48px;
  top: 48px;
  width: 219.54px;
  height: 56px;
  overflow: hidden;
}

.surveyterra-verify-code .logo-text {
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
.surveyterra-verify-code .right-image {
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
.surveyterra-verify-code .pagination-dots {
  position: absolute;
  left: 994px;
  top: 886px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;
}

.surveyterra-verify-code .dot-active {
  width: 32px;
  height: 10px;
  background: #515DEF;
  border-radius: 5px;
}

.surveyterra-verify-code .dot-inactive {
  width: 10px;
  height: 10px;
  background: white;
  border-radius: 50%;
  border: 1px solid #ccc;
}

/* Form Container */
.surveyterra-verify-code .form-container {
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
.surveyterra-verify-code .form-title {
  color: #313131;
  font-size: 40px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  word-wrap: break-word;
}

.surveyterra-verify-code .form-subtitle {
  opacity: 0.75;
  color: #313131;
  font-size: 16px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  word-wrap: break-word;
  margin-bottom: 8px;
}

.surveyterra-verify-code .email-display {
  color: #515DEF;
  font-size: 16px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  margin-bottom: 24px;
}

/* Code Input Container */
.surveyterra-verify-code .code-input-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.surveyterra-verify-code .code-input {
  width: 60px;
  height: 60px;
  border: 2px solid #79747E;
  border-radius: 8px;
  background: white;
  text-align: center;
  font-size: 24px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  color: #313131;
  outline: none;
  transition: all 0.2s ease;
}

.surveyterra-verify-code .code-input:focus {
  border-color: #515DEF;
  background: #f8f9ff;
}

.surveyterra-verify-code .code-input.filled {
  border-color: #515DEF;
  background: #f8f9ff;
}

.surveyterra-verify-code .code-input.error {
  border-color: #FF6B6B;
  background: #ffe6e6;
}

/* Timer Section */
.surveyterra-verify-code .timer-section {
  width: 100%;
  text-align: center;
  margin-bottom: 24px;
}

.surveyterra-verify-code .timer-text {
  color: #313131;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
  margin-bottom: 8px;
}

.surveyterra-verify-code .timer-display {
  color: #515DEF;
  font-size: 20px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

/* Resend Section */
.surveyterra-verify-code .resend-section {
  width: 100%;
  text-align: center;
  margin-bottom: 24px;
}

.surveyterra-verify-code .resend-text {
  color: #313131;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 400;
}

.surveyterra-verify-code .resend-link {
  color: #FF8682;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  background: none;
  border: none;
}

.surveyterra-verify-code .resend-link:hover {
  text-decoration: underline;
}

.surveyterra-verify-code .resend-link:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Submit Button */
.surveyterra-verify-code .submit-button {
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

.surveyterra-verify-code .submit-button:hover {
  background: #7FE650;
  transform: translateY(-1px);
}

.surveyterra-verify-code .submit-button:disabled {
  background: #e0e0e0;
  color: #888;
  cursor: not-allowed;
  transform: none;
}

.surveyterra-verify-code .submit-button-text {
  color: black;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

/* Back Link */
.surveyterra-verify-code .back-link {
  width: 100%;
  text-align: center;
}

.surveyterra-verify-code .back-text {
  color: #313131;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
}

.surveyterra-verify-code .back-link-text {
  color: #FF8682;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
}

.surveyterra-verify-code .back-link-text:hover {
  text-decoration: underline;
}

/* Error Message */
.surveyterra-verify-code .error-message {
  width: 100%;
  text-align: center;
  color: #FF6B6B;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  margin-bottom: 16px;
}

/* Success Message */
.surveyterra-verify-code .success-message {
  width: 100%;
  text-align: center;
  color: #4CAF50;
  font-size: 14px;
  font-family: 'Poppins', sans-serif;
  font-weight: 500;
  margin-bottom: 16px;
}

/* Responsive Design */
@media (max-width: 1400px) {
  .surveyterra-verify-code .right-image {
    left: 620px;
    width: 516px;
    height: 716px;
  }
  
  .surveyterra-verify-code .pagination-dots {
    left: 844px;
  }
}

@media (max-width: 1200px) {
  .surveyterra-verify-code .right-image {
    display: none;
  }
  
  .surveyterra-verify-code .pagination-dots {
    display: none;
  }
  
  .surveyterra-verify-code .form-container {
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (max-width: 600px) {
  .surveyterra-verify-code .form-container {
    width: 90%;
    left: 5%;
    transform: none;
  }
  
  .surveyterra-verify-code .logo {
    left: 20px;
    top: 20px;
  }
  
  .surveyterra-verify-code .submit-button {
    width: 100%;
  }
  
  .surveyterra-verify-code .code-input-container {
    gap: 8px;
  }
  
  .surveyterra-verify-code .code-input {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
}
`;

// Types
interface VerifyCodeFormData {
  code: string[];
}

interface SurveyTerraVerifyCodeProps {
  onVerify?: (code: string) => void;
  onResendCode?: () => void;
  onBack?: () => void;
  rightImageSrc?: string;
  isLoading?: boolean;
  email?: string;
}

const SurveyTerraVerifyCode: React.FC<SurveyTerraVerifyCodeProps> = ({
  onVerify,
  onResendCode,
  onBack,
  rightImageSrc,
  isLoading = false,
  email = "john.doe@gmail.com"
}) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState<VerifyCodeFormData>({
    code: ['', '', '', '', '', '']
  });
  
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Inject styles
  React.useEffect(() => {
    const styleId = 'surveyterra-verify-code-styles';
    if (!document.getElementById(styleId)) {
      const styleElement = document.createElement('style');
      styleElement.id = styleId;
      styleElement.textContent = styles;
      document.head.appendChild(styleElement);
    }
  }, []);

  // Timer countdown
  React.useEffect(() => {
    if (timer > 0 && !canResend) {
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, canResend]);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single character
    
    const newCode = [...formData.code];
    newCode[index] = value;
    setFormData({ code: newCode });
    setError('');

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // Move to previous input on backspace
    if (e.key === 'Backspace' && !formData.code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newCode = pastedText.split('').concat(Array(6).fill('')).slice(0, 6);
    setFormData({ code: newCode });
    setError('');
    
    // Focus last filled input or next empty input
    const nextEmptyIndex = newCode.findIndex(val => !val);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    inputRefs.current[focusIndex]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = formData.code.join('');
    
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    if (onVerify) {
      onVerify(code);
    } else {
      // Default behavior - navigate to set password
      navigate('/set-password');
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    
    setCanResend(false);
    setTimer(60);
    setSuccess('Verification code sent successfully!');
    setTimeout(() => setSuccess(''), 3000);
    
    if (onResendCode) {
      onResendCode();
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isCodeComplete = formData.code.every(digit => digit !== '');

  return (
    <div className="surveyterra-verify-code">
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

      {/* Verify Code Form */}
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-title">Verify Your Email</div>
        <div className="form-subtitle">
          We've sent a 6-digit verification code to:
        </div>
        <div className="email-display">{email}</div>

        {/* Code Input */}
        <div className="code-input-container" onPaste={handlePaste}>
          {formData.code.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              maxLength={1}
              className={`code-input ${digit ? 'filled' : ''} ${error ? 'error' : ''}`}
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              placeholder="0"
            />
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">{error}</div>
        )}

        {/* Success Message */}
        {success && (
          <div className="success-message">{success}</div>
        )}

        {/* Timer */}
        {!canResend && (
          <div className="timer-section">
            <div className="timer-text">Code expires in:</div>
            <div className="timer-display">{formatTimer(timer)}</div>
          </div>
        )}

        {/* Resend Code */}
        <div className="resend-section">
          <span className="resend-text">Didn't receive the code? </span>
          <button 
            type="button"
            className="resend-link"
            onClick={handleResend}
            disabled={!canResend}
          >
            {canResend ? 'Resend Code' : `Resend in ${formatTimer(timer)}`}
          </button>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit-button"
          disabled={isLoading || !isCodeComplete}
        >
          <div className="submit-button-text">
            {isLoading ? 'Verifying...' : 'Verify Code'}
          </div>
        </button>
        
        {/* Back Link */}
        <div className="back-link">
          <span className="back-text">Wrong email? </span>
          <a 
            href="#" 
            className="back-link-text"
            onClick={(e) => {
              e.preventDefault();
              if (onBack) {
                onBack();
              } else {
                navigate(-1);
              }
            }}
          >
            Go Back
          </a>
        </div>
      </form>
    </div>
  );
};

export default SurveyTerraVerifyCode;
