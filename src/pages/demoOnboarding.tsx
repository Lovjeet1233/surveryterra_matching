import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const demoOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    age: '',
    country: '',
    zipcode: ''
  });

  const questions = [
    {
      id: 'name',
      label: 'What should we call you?',
      type: 'text',
      placeholder: 'Jane Doe',
      field: 'name',
      icon: '👤'
    },
    {
      id: 'gender',
      label: 'Select your gender',
      type: 'select',
      options: ['Male', 'Female', 'Other'],
      field: 'gender',
      icon: '⚧'
    },
    {
      id: 'age',
      label: 'How old are you?',
      type: 'number',
      placeholder: '28',
      field: 'age',
      icon: '🎂'
    },
    {
      id: 'country',
      label: 'Which country do you live in?',
      type: 'text',
      placeholder: 'United States',
      field: 'country',
      icon: '🌍'
    },
    {
      id: 'zipcode',
      label: 'What\'s your zip code?',
      type: 'number',
      placeholder: '94107',
      field: 'zipcode',
      icon: '📍'
    }
  ];

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    const currentField = questions[currentStep].field;
    return formData[currentField as keyof typeof formData]?.toString().trim().length > 0;
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1 && canProceed()) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    if (canProceed()) {
      console.log('Onboarding completed!', formData);
      alert('Onboarding completed! Check console for data.');
    }
  };

  // Simpler, cleaner curve with reduced amplitude
  const getCurvePath = () => {
    const points = questions.map((_, i) => {
      const x = (i / (questions.length - 1)) * 100;
      const y = 50 + Math.sin((i / (questions.length - 1)) * Math.PI) * 8; // Reduced from 25 to 8
      return `${x},${y}`;
    });
    return points.join(' ');
  };

  const getProgressPath = () => {
    const points = questions.slice(0, currentStep + 1).map((_, i) => {
      const x = (i / (questions.length - 1)) * 100;
      const y = 50 + Math.sin((i / (questions.length - 1)) * Math.PI) * 8;
      return `${x},${y}`;
    });
    return points.join(' ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 flex items-center justify-center p-6 overflow-hidden relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-500 rounded-full opacity-30"
            animate={{
              x: [Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)],
              y: [Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000), Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000)],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%'
            }}
          />
        ))}
      </div>

      {/* Glowing orb effect */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-emerald-500 opacity-20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      />

      <motion.div
        className="w-full max-w-2xl relative z-10"
        animate={{
          x: currentStep * -8,
          y: Math.sin((currentStep / (questions.length - 1)) * Math.PI) * -15
        }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 18,
          mass: 0.8
        }}
      >
        {/* Progress Indicator - Simpler and cleaner */}
        <div className="mb-16 relative h-20">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Background line - simple and thin */}
            <polyline
              points={getCurvePath()}
              fill="none"
              stroke="#1f2937"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Progress line - cleaner with subtle glow */}
            <motion.polyline
              points={getProgressPath()}
              fill="none"
              stroke="url(#greenGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />

            {/* Step circles - cleaner design */}
            {questions.map((_, i) => {
              const x = (i / (questions.length - 1)) * 100;
              const y = 50 + Math.sin((i / (questions.length - 1)) * Math.PI) * 8;
              const isCompleted = i < currentStep;
              const isCurrent = i === currentStep;

              return (
                <g key={i}>
                  {/* Single subtle pulse ring for current step */}
                  {isCurrent && (
                    <motion.circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="1.5"
                      opacity="0.5"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.8, opacity: [0, 0.5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  
                  {/* Main circle */}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r="4"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: isCurrent ? 1.3 : 1,
                      fill: isCompleted ? "#10b981" : isCurrent ? "#22c55e" : "#1f2937"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />

                  {/* Checkmark for completed steps */}
                  {isCompleted && (
                    <motion.path
                      d={`M ${x-2} ${y-0.5} L ${x-0.5} ${y+1.5} L ${x+2} ${y-1.5}`}
                      stroke="#000"
                      strokeWidth="1.2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Step labels */}
          <div className="flex justify-between mt-3 px-2">
            {questions.map((q, i) => (
              <motion.div
                key={i}
                className={`text-xs font-semibold transition-colors ${
                  i === currentStep
                    ? 'text-emerald-400'
                    : i < currentStep
                    ? 'text-emerald-600'
                    : 'text-gray-600'
                }`}
                animate={{
                  scale: i === currentStep ? 1.1 : 1,
                  opacity: i === currentStep ? 1 : 0.7
                }}
              >
                Step {i + 1}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Question Cards */}
        <div className="relative h-96">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{
                x: 400,
                y: Math.sin(((currentStep + 1) / (questions.length - 1)) * Math.PI) * 60,
                opacity: 0,
                rotateY: 30,
                rotateZ: 3,
                scale: 0.8
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: 1,
                rotateY: 0,
                rotateZ: 0,
                scale: 1
              }}
              exit={{
                x: -400,
                y: Math.sin(((currentStep - 1) / (questions.length - 1)) * Math.PI) * -60,
                opacity: 0,
                rotateY: -30,
                rotateZ: -3,
                scale: 0.8
              }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 22,
                mass: 0.9
              }}
              className="absolute inset-0"
            >
              <div className="relative h-full">
                {/* Card glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-green-500/10 rounded-3xl blur-2xl" />
                
                {/* Main card */}
                <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl p-10 h-full border border-emerald-500/20 backdrop-blur-sm">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent rounded-t-3xl" />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="h-full flex flex-col"
                  >
                    {/* Header */}
                    <div className="mb-6 flex items-center gap-4">
                      <motion.div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30"
                        animate={{
                          boxShadow: [
                            "0 10px 30px rgba(16, 185, 129, 0.3)",
                            "0 10px 40px rgba(34, 197, 94, 0.4)",
                            "0 10px 30px rgba(16, 185, 129, 0.3)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {questions[currentStep].icon}
                      </motion.div>
                      <div>
                        <div className="text-emerald-400 text-sm font-semibold tracking-wider uppercase">
                          Question {currentStep + 1} of {questions.length}
                        </div>
                        <div className="text-gray-500 text-xs mt-0.5">
                          {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
                        </div>
                      </div>
                    </div>

                    {/* Question */}
                    <h2 className="text-4xl font-bold text-white mb-10 leading-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {questions[currentStep].label}
                    </h2>

                    {/* Input field */}
                    <div className="flex-1 flex items-start">
                      {questions[currentStep].type === 'select' ? (
                        <select
                          value={formData[questions[currentStep].field as keyof typeof formData]}
                          onChange={(e) => updateField(questions[currentStep].field, e.target.value)}
                          className="w-full px-6 py-5 text-lg bg-gray-950/50 text-white border-2 border-gray-700 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all shadow-inner"
                        >
                          <option value="" className="bg-gray-900">Select an option...</option>
                          {questions[currentStep].options?.map((opt) => (
                            <option key={opt} value={opt.toLowerCase()} className="bg-gray-900">
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={questions[currentStep].type}
                          value={formData[questions[currentStep].field as keyof typeof formData]}
                          onChange={(e) => updateField(questions[currentStep].field, e.target.value)}
                          placeholder={questions[currentStep].placeholder}
                          className="w-full px-6 py-5 text-lg bg-gray-950/50 text-white border-2 border-gray-700 rounded-2xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all placeholder-gray-500 shadow-inner"
                        />
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <motion.div
          className="flex justify-between mt-10 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-10 py-5 rounded-2xl font-bold text-lg transition-all relative overflow-hidden ${
              currentStep === 0
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed border-2 border-gray-700'
                : 'bg-gray-800 text-white hover:bg-gray-750 border-2 border-gray-700 hover:border-gray-600 shadow-xl'
            }`}
            whileHover={currentStep > 0 ? { scale: 1.05, y: -3 } : {}}
            whileTap={currentStep > 0 ? { scale: 0.95 } : {}}
          >
            <span className="relative z-10">← Back</span>
          </motion.button>

          {currentStep < questions.length - 1 ? (
            <motion.button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`px-10 py-5 rounded-2xl font-bold text-lg transition-all relative overflow-hidden ${
                canProceed()
                  ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-xl shadow-emerald-500/30'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed border-2 border-gray-700'
              }`}
              whileHover={canProceed() ? { scale: 1.05, y: -3 } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
            >
              {canProceed() && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-400"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              )}
              <span className="relative z-10">Next →</span>
            </motion.button>
          ) : (
            <motion.button
              onClick={handleFinish}
              disabled={!canProceed()}
              className={`px-10 py-5 rounded-2xl font-bold text-lg transition-all relative overflow-hidden ${
                canProceed()
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-xl shadow-green-500/30'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed border-2 border-gray-700'
              }`}
              whileHover={canProceed() ? { 
                scale: 1.05, 
                y: -3,
                boxShadow: "0 20px 40px rgba(34, 197, 94, 0.4)"
              } : {}}
              whileTap={canProceed() ? { scale: 0.95 } : {}}
            >
              {canProceed() && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400"
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              )}
              <span className="relative z-10">Finish ✓</span>
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default demoOnboarding;