import React, { useState, useEffect } from 'react';
import SpeechInput from './components/SpeechInput.jsx';
import TranslationBox from './components/TranslationBox.jsx';
import OutputSpeech from './components/OutputSpeech.jsx';
import './App.css';

const endpoint = import.meta.env.VITE_TRANSLATOR_ENDPOINT;
const apiKey = import.meta.env.VITE_TRANSLATOR_KEY;
const region = import.meta.env.VITE_TRANSLATOR_REGION;
const openrouterKey = import.meta.env.VITE_OPENROUTER_API_KEY;

function App() {
  const [transcript, setTranscript] = useState('');
  const [enhancedTranscript, setEnhancedTranscript] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('en');
  const [loading, setLoading] = useState(false);

  // Step 1: Enhance transcript with OpenRouter AI (OpenAI compatible)
  useEffect(() => {
    const enhanceTranscript = async () => {
      if (!transcript.trim()) return;

      try {
        const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${openrouterKey}`
          },
          body: JSON.stringify({
            model: 'openai/gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a medical transcription assistant. Improve the accuracy of this transcript for clarity and correct any medical terms.'
              },
              {
                role: 'user',
                content: transcript
              }
            ],
            temperature: 0.3
          })
        });

        if (!res.ok) throw new Error(`OpenRouter API error: ${await res.text()}`);

        const data = await res.json();
        const improved = data.choices[0]?.message?.content?.trim() || transcript;
        setEnhancedTranscript(improved);

      } catch (err) {
        console.error("Post-processing error:", err);
        setEnhancedTranscript(transcript); // fallback
      }
    };

    enhanceTranscript();
  }, [transcript]);

  // Step 2: Auto-translate the enhanced transcript
  useEffect(() => {
    const autoTranslate = async () => {
      if (!enhancedTranscript.trim()) return;

      setLoading(true);
      try {
        const params = new URLSearchParams({
          'api-version': '3.0',
          to: targetLang
        });

        if (sourceLang !== 'auto') {
          params.append('from', sourceLang);
        }

        const res = await fetch(`${endpoint}/translate?${params.toString()}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Ocp-Apim-Subscription-Key': apiKey,
            'Ocp-Apim-Subscription-Region': region,
          },
          body: JSON.stringify([{ Text: enhancedTranscript }]),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);

        const data = await res.json();
        setTranslatedText(data[0]?.translations[0]?.text || '');

      } catch (error) {
        console.error("Translation failed", error);
        alert('Translation API error: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    autoTranslate();
  }, [enhancedTranscript, sourceLang, targetLang]);

  return (
    <div className="outer-wrapper">
      <div className="app-container">
        <h1 className="app-title">Healthcare Translator 🌍</h1>
        <SpeechInput setTranscript={setTranscript} />
        <TranslationBox
          transcript={transcript}
          translatedText={translatedText}
          sourceLang={sourceLang}
          setSourceLang={setSourceLang}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          loading={loading}
        />
        <OutputSpeech translatedText={translatedText} lang={targetLang} />
      </div>
    </div>
  );
}

export default App;
