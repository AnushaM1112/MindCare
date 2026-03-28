const API_URL = 'http://localhost:5001/mindcare/us-central1/api/chat'; // Firebase Functions URL

export const sendMessageToAI = async (message, userName) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, userName })
    });
    const data = await response.json();
    return data.reply;
  } catch (error) {
    console.error('AI Chat error:', error);
    return "I'm here for you 💙. I'm having trouble connecting right now. Try again or reach out to someone you trust.";
  }
};