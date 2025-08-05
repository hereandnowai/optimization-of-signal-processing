import React, { useState } from 'react';

const Feedback: React.FC = () => {
  const [feedbackSent, setFeedbackSent] = useState<'up' | 'down' | null>(null);
  const [consent, setConsent] = useState(false);

  const handleFeedback = (vote: 'up' | 'down') => {
    setFeedbackSent(vote);
    // In a real app, this would send feedback to a backend for model tuning.
    // The consent state would also be sent along with the signal data if checked.
  };
  
  if (feedbackSent) {
      return (
        <div className="text-center transition-all duration-300 w-full md:w-auto">
          <p className="text-[#FFDF00] font-semibold">Thank you for your feedback!</p>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
            <input 
              id="consent-checkbox"
              type="checkbox" 
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="h-4 w-4 rounded border-gray-500 bg-transparent text-[#FFDF00] focus:ring-[#FFDF00] focus:ring-offset-0"
            />
            <label htmlFor="consent-checkbox" className="cursor-pointer">
              Allow using this signal (anonymized) to improve our AI.
            </label>
          </div>
        </div>
      );
  }

  return (
    <div>
      <h4 className="text-lg font-semibold text-white mb-2 text-center md:text-left">Was this result helpful?</h4>
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={() => handleFeedback('up')}
          className="p-2 rounded-full text-gray-400 hover:text-[#FFDF00] hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFDF00]"
          aria-label="Good result"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 18.25m0 0L7 10m0 8.25v-8.25M6 10a2 2 0 00-2 2v3a2 2 0 002 2h1m0-5l1-5h2.636a2 2 0 011.79 2.894l-3.5 7" />
          </svg>
        </button>
        <button
          onClick={() => handleFeedback('down')}
          className="p-2 rounded-full text-gray-400 hover:text-red-400 hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          aria-label="Bad result"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.738 3h4.017c.163 0 .326.02.485.06L17 5.75m0 0v8.25m0-8.25L17 14m0-8.25v-3a2 2 0 00-2-2h-1m-5 14l-1 5H6.364a2 2 0 01-1.79-2.894l3.5-7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Feedback;
