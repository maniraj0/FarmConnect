const express = require('express');
const router = express.Router();
const chatbotService = require('../services/chatbotService');

// POST /api/chatbot/ask
router.post('/ask', async (req, res) => {
  try {
    const { message, language } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    const response = await chatbotService.getChatResponse(message, language);
    res.json(response);
  } catch (error) {
    console.error('Chatbot API error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to process your question'
    });
  }
});

// GET /api/chatbot/languages
router.get('/languages', (req, res) => {
  res.json({
    success: true,
    languages: [
      { code: 'en', name: 'English', native: 'English' },
      { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
      { code: 'te', name: 'Telugu', native: 'తెలుగు' }
    ]
  });
});

// GET /api/chatbot/help
router.get('/help', (req, res) => {
  res.json({
    success: true,
    helpTopics: [
      {
        topic: 'Crop Diseases',
        examples: [
          'My rice plants have brown spots',
          'मेरे धान के पौधों पर भूरे धब्बे हैं',
          'నా వరి మొక్కలపై గోధుమ రంగు మచ్చలు ఉన్నాయి'
        ]
      },
      {
        topic: 'Fertilizer Advice',
        examples: [
          'What fertilizer should I use for wheat?',
          'गेहूं के लिए कौन सा उर्वरक उपयोग करना चाहिए?',
          'గోధుమ కోసం ఏ ఎరువును ఉపయోగించాలి?'
        ]
      },
      {
        topic: 'Crop Care',
        examples: [
          'How to take care of cotton plants?',
          'कपास के पौधों की देखभाल कैसे करें?',
          'పత్తి మొక్కలను ఎలా చూసుకోవాలి?'
        ]
      }
    ]
  });
});

module.exports = router;