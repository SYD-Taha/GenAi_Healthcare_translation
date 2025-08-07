import React from 'react';

function SpeechInput({ setTranscript }) {
  const handleSpeech = () => {
    const recognition = new window.webkitSpeechRecognition() || new window.SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript;
      setTranscript(speechResult);
    };

    recognition.start();
  };

  return (
    <div className="section">
      <button onClick={handleSpeech}>🎤 Start Speaking</button>
    </div>
  );
}

export default SpeechInput;
