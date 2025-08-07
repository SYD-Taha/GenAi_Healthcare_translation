import axios from 'axios';

const API_KEY = import.meta.env.VITE_TRANSLATOR_API_KEY;
const ENDPOINT = import.meta.env.VITE_TRANSLATOR_ENDPOINT;
const LOCATION = 'global'; // or your region, e.g., 'eastus'

export async function translateText(text, toLanguage) {
  const url = `${ENDPOINT}/translate?api-version=3.0&to=${toLanguage}`;

  try {
    const response = await axios.post(
      url,
      [{ Text: text }],
      {
        headers: {
          'Ocp-Apim-Subscription-Key': API_KEY,
          'Ocp-Apim-Subscription-Region': LOCATION,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data[0].translations[0].text;
  } catch (error) {
    console.error('Translation error:', error.response?.data || error.message);
    alert('Translation failed. Check API key, endpoint, or network.');
    return '';
  }
}
