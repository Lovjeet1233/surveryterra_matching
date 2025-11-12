import React from "react";
import { useNavigate } from "react-router-dom";

type OnboardingData = {
  name: string;
  gender: "male" | "female" | "other" | "";
  age: string;
  country: string;
  zipcode: string;
  employmentStatus: string;
  incomeRange: string;
  educationLevel: string;
  ethnicity: string;
  maritalStatus: string;
  numberOfChildren: string;
  occupation: string;
  industry: string;
  residenceType: string;
};

const styles = `
.onboarding-root * { box-sizing: border-box; }
.onboarding-root { min-height: 100vh; background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%); color: #0b0b0b; padding: 24px; display: flex; justify-content: center; align-items: center; }
.onboarding-card { width: 100%; max-width: 760px; background: #ffffff; border: 1px solid #e6e6e6; border-radius: 20px; padding: 32px; position: relative; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.08); }

/* Animated header with particles */
.onboarding-header { margin-bottom: 24px; position: relative; }
.onboarding-title { font-size: 24px; font-weight: 700; color: #0b0b0b; letter-spacing: 0.2px; margin-bottom: 6px; }
.onboarding-sub { opacity: 0.75; font-size: 14px; color: #2d2d2d; }

/* Beautiful animated stepper */
.beautiful-stepper { margin: 24px 0; position: relative; }
.step-track { display: flex; justify-content: space-between; align-items: center; position: relative; margin-bottom: 12px; }
.step-connector { position: absolute; top: 50%; left: 0; right: 0; height: 3px; background: #f0f0f0; border-radius: 999px; z-index: 1; }
.step-progress-line { position: absolute; top: 50%; left: 0; height: 3px; background: linear-gradient(90deg, #22c55e, #16a34a); border-radius: 999px; z-index: 2; transition: width 600ms cubic-bezier(0.4, 0, 0.2, 1); transform: translateY(-50%); }
.step-node { position: relative; z-index: 3; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #ffffff; border: 3px solid #e0e0e0; transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1); }
.step-node.completed { border-color: #16a34a; background: #16a34a; }
.step-node.active { border-color: #22c55e; background: #ffffff; box-shadow: 0 0 0 4px rgba(34,197,94,0.2), 0 4px 12px rgba(34,197,94,0.15); animation: pulse 2s infinite; }
.step-number { font-size: 14px; font-weight: 600; color: #666; transition: color 300ms ease; }
.step-number.completed { color: #ffffff; }
.step-number.active { color: #16a34a; }
.step-labels { display: flex; justify-content: space-between; margin-top: 8px; }
.step-label { font-size: 12px; color: #666; text-align: center; width: 40px; transition: all 300ms ease; }
.step-label.active { color: #16a34a; font-weight: 600; transform: scale(1.05); }

/* Floating question card with beautiful animations */
.content { display: grid; grid-template-columns: 1fr; gap: 20px; padding-top: 16px; }
.question-card { background: linear-gradient(145deg, #ffffff, #f8f9fa); border: 1px solid #e9e9e9; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.02); padding: 24px; transform-origin: 50% 50%; position: relative; overflow: hidden; }
.question-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #22c55e, #16a34a); border-radius: 16px 16px 0 0; }
.question-enter { animation: slideInUp 500ms cubic-bezier(0.4, 0, 0.2, 1) both; }
.question-exit { animation: slideOutDown 300ms cubic-bezier(0.4, 0, 0.2, 1) both; }

.field { display: grid; gap: 12px; }
.label { font-size: 15px; color: #2f2f2f; font-weight: 500; margin-bottom: 4px; }
.input, .select { background: #ffffff; border: 2px solid #e0e0e0; color: #0b0b0b; border-radius: 12px; padding: 14px 16px; outline: none; transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1); font-size: 14px; }
.input:focus, .select:focus { border-color: #22c55e; box-shadow: 0 0 0 4px rgba(34,197,94,0.1), 0 4px 16px rgba(34,197,94,0.08); transform: translateY(-1px); }
.input:hover, .select:hover { border-color: #b0b0b0; }

.controls { display: flex; justify-content: space-between; gap: 16px; margin-top: 24px; }
.btn { appearance: none; border: 2px solid #e0e0e0; background: #ffffff; color: #0b0b0b; padding: 12px 20px; border-radius: 12px; cursor: pointer; transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1); font-size: 14px; font-weight: 500; }
.btn:hover { transform: translateY(-2px); border-color: #bdbdbd; box-shadow: 0 4px 16px rgba(0,0,0,0.1); }
.btn.primary { background: linear-gradient(135deg, #22c55e, #16a34a); border-color: #16a34a; color: #ffffff; }
.btn.primary:hover { box-shadow: 0 6px 20px rgba(34,197,94,0.3); transform: translateY(-2px); }
.btn.primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

/* Animations */
@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
@keyframes slideInUp { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes slideOutDown { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(-20px) scale(0.98); } }
@keyframes fadeSlide { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

/* Success animation */
.success-checkmark { width: 24px; height: 24px; animation: checkmarkDraw 600ms cubic-bezier(0.4, 0, 0.2, 1) both; }
@keyframes checkmarkDraw { 
  0% { transform: scale(0) rotate(45deg); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
`;

const steps = [
  { key: "name", label: "Name" },
  { key: "gender", label: "Gender" },
  { key: "age", label: "Age" },
  { key: "country", label: "Country" },
  { key: "zipcode", label: "Zip" },
  { key: "employmentStatus", label: "Work" },
  { key: "incomeRange", label: "Income" },
  { key: "educationLevel", label: "Education" },
  { key: "ethnicity", label: "Ethnicity" },
  { key: "maritalStatus", label: "Marital" },
  { key: "numberOfChildren", label: "Children" },
  { key: "occupation", label: "Job" },
  { key: "industry", label: "Industry" },
  { key: "residenceType", label: "Home" }
] as const;

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  const [data, setData] = React.useState<OnboardingData>(() => {
    try {
      const raw = localStorage.getItem("onboardingData");
      if (raw) return JSON.parse(raw);
    } catch {}
    return { 
      name: "", 
      gender: "", 
      age: "", 
      country: "", 
      zipcode: "",
      employmentStatus: "",
      incomeRange: "",
      educationLevel: "",
      ethnicity: "",
      maritalStatus: "",
      numberOfChildren: "",
      occupation: "",
      industry: "",
      residenceType: ""
    };
  });
  const [stepIndex, setStepIndex] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);

  React.useEffect(() => {
    const completed = localStorage.getItem("onboardingCompleted") === "true";
    if (completed) navigate("/index", { replace: true });
  }, [navigate]);

  const total = steps.length;
  const progress = (stepIndex + 1) / total;

  const updateField = (key: keyof OnboardingData, value: string) => {
    const next = { ...data, [key]: value } as OnboardingData;
    setData(next);
    try { localStorage.setItem("onboardingData", JSON.stringify(next)); } catch {}
  };

  const canNext = () => {
    const currentKey = steps[stepIndex].key as keyof OnboardingData;
    return String(data[currentKey]).trim().length > 0;
  };

  const goNext = () => setStepIndex((i) => clamp(i + 1, 0, total - 1));
  const goPrev = () => setStepIndex((i) => clamp(i - 1, 0, total - 1));

  const finish = () => {
    const saveLocal = () => {
      try {
        localStorage.setItem("onboardingCompleted", "true");
        localStorage.setItem("onboardingData", JSON.stringify(data));
      } catch {}
    };
    const token = localStorage.getItem('authToken');
    if (token) {
      fetch('http://localhost:5175/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(data)
      })
      .then(response => {
        if (response.ok) {
          saveLocal();
          // Show success message briefly
          alert('✅ Profile completed successfully! Redirecting to surveys...');
          navigate("/surveys", { replace: true });
        } else {
          throw new Error('Failed to save onboarding');
        }
      })
      .catch((error) => {
        console.error('Onboarding save failed:', error);
        alert('⚠️ Failed to save profile. Please try again.');
      });
    } else {
      // No token - redirect to login
      alert('⚠️ Please log in first to complete your profile.');
      navigate("/login", { replace: true });
    }
  };

  const renderField = () => {
    const current = steps[stepIndex].key;
    switch (current) {
      case "name":
        return (
          <div className="field step-anim">
            <label className="label">What should we call you?</label>
            <input className="input" value={data.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Jane Doe" />
          </div>
        );
      case "gender":
        return (
          <div className="field step-anim">
            <label className="label">Select gender</label>
            <select className="select" value={data.gender} onChange={(e) => updateField("gender", e.target.value)}>
              <option value="">Select…</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        );
      case "age":
        return (
          <div className="field step-anim">
            <label className="label">Your age</label>
            <input className="input" inputMode="numeric" pattern="[0-9]*" value={data.age} onChange={(e) => updateField("age", e.target.value.replace(/[^0-9]/g, ""))} placeholder="28" />
          </div>
        );
      case "country":
        return (
          <div className="field step-anim">
            <label className="label">Country</label>
            <input className="input" value={data.country} onChange={(e) => updateField("country", e.target.value)} placeholder="United States" />
          </div>
        );
      case "zipcode":
        return (
          <div className="field step-anim">
            <label className="label">Zip code</label>
            <input className="input" inputMode="numeric" pattern="[0-9]*" value={data.zipcode} onChange={(e) => updateField("zipcode", e.target.value.replace(/[^0-9]/g, ""))} placeholder="94107" />
          </div>
        );
      case "employmentStatus":
        return (
          <div className="field step-anim">
            <label className="label">Employment Status</label>
            <select className="select" value={data.employmentStatus} onChange={(e) => updateField("employmentStatus", e.target.value)}>
              <option value="">Select…</option>
              <option value="Full-time">Full-time Employed</option>
              <option value="Part-time">Part-time Employed</option>
              <option value="Self-employed">Self-employed</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Student">Student</option>
              <option value="Retired">Retired</option>
              <option value="Homemaker">Homemaker</option>
            </select>
          </div>
        );
      case "incomeRange":
        return (
          <div className="field step-anim">
            <label className="label">Annual Income Range</label>
            <select className="select" value={data.incomeRange} onChange={(e) => updateField("incomeRange", e.target.value)}>
              <option value="">Select…</option>
              <option value="Under $25,000">Under $25,000</option>
              <option value="$25,000 - $49,999">$25,000 - $49,999</option>
              <option value="$50,000 - $74,999">$50,000 - $74,999</option>
              <option value="$75,000 - $99,999">$75,000 - $99,999</option>
              <option value="$100,000 - $149,999">$100,000 - $149,999</option>
              <option value="$150,000+">$150,000+</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        );
      case "educationLevel":
        return (
          <div className="field step-anim">
            <label className="label">Education Level</label>
            <select className="select" value={data.educationLevel} onChange={(e) => updateField("educationLevel", e.target.value)}>
              <option value="">Select…</option>
              <option value="High School">High School</option>
              <option value="Some College">Some College</option>
              <option value="Associate Degree">Associate Degree</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
              <option value="Doctorate">Doctorate/PhD</option>
              <option value="Other">Other</option>
            </select>
          </div>
        );
      case "ethnicity":
        return (
          <div className="field step-anim">
            <label className="label">Ethnicity</label>
            <select className="select" value={data.ethnicity} onChange={(e) => updateField("ethnicity", e.target.value)}>
              <option value="">Select…</option>
              <option value="White/Caucasian">White/Caucasian</option>
              <option value="Black/African American">Black/African American</option>
              <option value="Hispanic/Latino">Hispanic/Latino</option>
              <option value="Asian">Asian</option>
              <option value="Native American">Native American</option>
              <option value="Pacific Islander">Pacific Islander</option>
              <option value="Mixed/Multiple">Mixed/Multiple</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        );
      case "maritalStatus":
        return (
          <div className="field step-anim">
            <label className="label">Marital Status</label>
            <select className="select" value={data.maritalStatus} onChange={(e) => updateField("maritalStatus", e.target.value)}>
              <option value="">Select…</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
              <option value="Domestic Partnership">Domestic Partnership</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        );
      case "numberOfChildren":
        return (
          <div className="field step-anim">
            <label className="label">Number of Children</label>
            <select className="select" value={data.numberOfChildren} onChange={(e) => updateField("numberOfChildren", e.target.value)}>
              <option value="">Select…</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5+">5 or more</option>
            </select>
          </div>
        );
      case "occupation":
        return (
          <div className="field step-anim">
            <label className="label">Occupation/Job Title</label>
            <input className="input" value={data.occupation} onChange={(e) => updateField("occupation", e.target.value)} placeholder="Software Engineer" />
          </div>
        );
      case "industry":
        return (
          <div className="field step-anim">
            <label className="label">Industry</label>
            <select className="select" value={data.industry} onChange={(e) => updateField("industry", e.target.value)}>
              <option value="">Select…</option>
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Finance">Finance</option>
              <option value="Education">Education</option>
              <option value="Retail">Retail</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Hospitality">Hospitality</option>
              <option value="Construction">Construction</option>
              <option value="Transportation">Transportation</option>
              <option value="Government">Government</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>
        );
      case "residenceType":
        return (
          <div className="field step-anim">
            <label className="label">Residence Type</label>
            <select className="select" value={data.residenceType} onChange={(e) => updateField("residenceType", e.target.value)}>
              <option value="">Select…</option>
              <option value="Urban">Urban</option>
              <option value="Suburban">Suburban</option>
              <option value="Rural">Rural</option>
            </select>
          </div>
        );
    }
  };

  const bubbles = steps.map((s, i) => ({ t: i / (total - 1 || 1) }));

  return (
    <div className="onboarding-root">
      <style id="onboarding-styles">{styles}</style>
      <div className="onboarding-card">
        <div className="onboarding-header">
          <div className="onboarding-title">Quick onboarding</div>
          <div className="onboarding-sub">Answer a few questions to personalize your experience.</div>
          <div className="beautiful-stepper">
            <div className="step-track">
              <div className="step-connector"></div>
              <div className="step-progress-line" style={{ width: `${Math.round(progress * 100)}%` }}></div>
              {steps.map((s, i) => {
                const completed = i < stepIndex;
                const active = i === stepIndex;
                return (
                  <div className={`step-node ${completed ? 'completed' : ''} ${active ? 'active' : ''}`} key={s.key}>
                    {completed ? (
                      <svg className="success-checkmark" fill="none" stroke="white" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <div className={`step-number ${completed ? 'completed' : ''} ${active ? 'active' : ''}`}>
                        {i + 1}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="step-labels">
              {steps.map((s, i) => {
                const active = i === stepIndex;
                return (
                  <div className={`step-label ${active ? 'active' : ''}`} key={s.key}>
                    {s.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="content">
          <div className="question-card question-enter" key={stepIndex}>
            {renderField()}
          </div>
          <div className="controls">
            <button className="btn" onClick={(e) => { e.preventDefault(); if (!isAnimating) goPrev(); }} disabled={stepIndex === 0 || isAnimating}>Back</button>
            {stepIndex < total - 1 ? (
              <button
                className="btn primary"
                onClick={(e) => {
                  e.preventDefault();
                  if (!canNext() || isAnimating) return;
                  setStepIndex(stepIndex + 1);
                }}
                disabled={!canNext() || isAnimating}
              >
                Next
              </button>
            ) : (
              <button className="btn primary" onClick={(e) => { e.preventDefault(); if (!isAnimating) finish(); }} disabled={!canNext() || isAnimating}>Finish</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;


