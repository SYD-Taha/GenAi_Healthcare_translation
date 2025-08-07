import React from 'react';

function OutputSpeech({ translatedText, lang }) {
  const speak = () => {
    if (!translatedText) return;
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = lang;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="section">
      <button onClick={speak}>🔊 Speak Translation</button>
    </div>
  );
}

export default OutputSpeech;
