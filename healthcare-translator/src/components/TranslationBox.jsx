import React from 'react';

const languages = [
  { code: 'auto', name: 'Auto Detect' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'ar', name: 'Arabic' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ru', name: 'Russian' },
  { code: 'hi', name: 'Hindi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ur', name: 'Urdu' },
];

function TranslationBox({
  transcript,
  translatedText,
  onTranslate,
  sourceLang,
  setSourceLang,
  targetLang,
  setTargetLang,
  loading
}) {
  return (
    <div className="section">
      <div>
        <label>Detected / Source Language: </label>
        <select value={sourceLang} onChange={e => setSourceLang(e.target.value)}>
          {languages.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Translate To: </label>
        <select value={targetLang} onChange={e => setTargetLang(e.target.value)}>
          {languages.filter(lang => lang.code !== 'auto').map(lang => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>
      {/* <button onClick={onTranslate} disabled={loading || !transcript.trim()}>
        {loading ? 'Translating...' : '🌐 Translate'}
      </button> */}

      <div className="text-output-row">
        <div className="text-output-panel">
          <h3>Original Text</h3>
          <p>{transcript || 'Waiting for input...'}</p>
        </div>
        <div className="text-output-panel">
          <h3>Translated Text</h3>
          <p>{translatedText || 'Translation will appear here...'}</p>
        </div>
      </div>

    </div>
  );
}

export default TranslationBox;
