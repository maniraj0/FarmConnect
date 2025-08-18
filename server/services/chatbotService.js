const translate = require('google-translate-api-x');

class ChatbotService {
  constructor() {
    this.farmingKnowledge = {
      // Crop diseases and solutions
      diseases: {
        'leaf blight': {
          hindi: 'पत्ती झुलसा रोग',
          telugu: 'ఆకు కాలిపోవు వ్యాధి',
          solution: 'Use copper-based fungicides and ensure proper drainage',
          solutionHindi: 'तांबा आधारित कवकनाशी का उपयोग करें और उचित जल निकासी सुनिश्चित करें',
          solutionTelugu: 'రాగి ఆధారిత శిలీంద్రనాశకాలను ఉపయోగించండి మరియు సరైన నీటి నిష్కాసనను నిర్ధారించండి'
        },
        'brown spot': {
          hindi: 'भूरे धब्बे',
          telugu: 'గోధుమ రంగు మచ్చలు',
          solution: 'Apply balanced fertilizers and avoid water stress',
          solutionHindi: 'संतुलित उर्वरकों का प्रयोग करें और पानी के तनाव से बचें',
          solutionTelugu: 'సమతుల్య ఎరువులను వర్తింపజేయండి మరియు నీటి ఒత్తిడిని నివారించండి'
        },
        'stem borer': {
          hindi: 'तना छेदक',
          telugu: 'కాండం రంధ్రకారి',
          solution: 'Use pheromone traps and apply neem-based pesticides',
          solutionHindi: 'फेरोमोन ट्रैप का उपयोग करें और नीम आधारित कीटनाशकों का प्रयोग करें',
          solutionTelugu: 'ఫెరోమోన్ ట్రాప్‌లను ఉపయోగించండి మరియు వేప ఆధారిత పురుగుమందులను వర్తింపజేయండి'
        }
      },
      
      // Fertilizer recommendations
      fertilizers: {
        'nitrogen': {
          hindi: 'नाइट्रोजन',
          telugu: 'నత్రజని',
          usage: 'Apply during vegetative growth stage',
          usageHindi: 'वानस्पतिक वृद्धि चरण के दौरान लागू करें',
          usageTelugu: 'వృక్షసంబంధ వృద్ధి దశలో వర్తింపజేయండి'
        },
        'phosphorus': {
          hindi: 'फास्फोरस',
          telugu: 'భాస్వరం',
          usage: 'Essential for root development and flowering',
          usageHindi: 'जड़ विकास और फूल आने के लिए आवश्यक',
          usageTelugu: 'వేర్ల అభివృద్ధి మరియు పుష్పించడానికి అవసరం'
        },
        'potassium': {
          hindi: 'पोटेशियम',
          telugu: 'పొటాషియం',
          usage: 'Improves disease resistance and fruit quality',
          usageHindi: 'रोग प्रतिरोधक क्षमता और फल की गुणवत्ता में सुधार करता है',
          usageTelugu: 'వ్యాధి నిరోధకత మరియు పండ్ల నాణ్యతను మెరుగుపరుస్తుంది'
        }
      },

      // Crop care tips
      cropCare: {
        'rice': {
          hindi: 'धान',
          telugu: 'వరి',
          tips: 'Maintain 2-5cm water level, apply nitrogen in splits',
          tipsHindi: '2-5 सेमी पानी का स्तर बनाए रखें, नाइट्रोजन को भागों में डालें',
          tipsTelugu: '2-5 సెం.మీ నీటి మట్టాన్ని నిర్వహించండి, నత్రజనిని విభాగాలుగా వర్తింపజేయండి'
        },
        'wheat': {
          hindi: 'गेहूं',
          telugu: 'గోధుమ',
          tips: 'Sow at right time, use balanced fertilizers',
          tipsHindi: 'सही समय पर बुवाई करें, संतुलित उर्वरकों का उपयोग करें',
          tipsTelugu: 'సరైన సమయంలో విత్తండి, సమతుల్య ఎరువులను ఉపయోగించండి'
        },
        'cotton': {
          hindi: 'कपास',
          telugu: 'పత్తి',
          tips: 'Deep plowing required, monitor for bollworm',
          tipsHindi: 'गहरी जुताई आवश्यक, बॉलवर्म की निगरानी करें',
          tipsTelugu: 'లోతైన దున్నుట అవసరం, బాల్‌వార్మ్ కోసం పర్యవేక్షించండి'
        }
      }
    };
  }

  async detectLanguage(text) {
    // Simple language detection based on script
    const hindiPattern = /[\u0900-\u097F]/;
    const teluguPattern = /[\u0C00-\u0C7F]/;
    
    if (hindiPattern.test(text)) return 'hi';
    if (teluguPattern.test(text)) return 'te';
    return 'en';
  }

  async translateText(text, targetLang) {
    try {
      if (targetLang === 'en') return text;
      const result = await translate(text, { to: targetLang });
      return result.text;
    } catch (error) {
      console.error('Translation error:', error);
      return text;
    }
  }

  async processQuery(query, language = 'en') {
    const lowerQuery = query.toLowerCase();
    let response = '';
    let responseHindi = '';
    let responseTelugu = '';

    // Disease-related queries
    if (lowerQuery.includes('disease') || lowerQuery.includes('रोग') || lowerQuery.includes('వ్యాధి') ||
        lowerQuery.includes('problem') || lowerQuery.includes('समस्या') || lowerQuery.includes('సమస్య')) {
      
      for (const [disease, info] of Object.entries(this.farmingKnowledge.diseases)) {
        if (lowerQuery.includes(disease) || lowerQuery.includes(info.hindi) || lowerQuery.includes(info.telugu)) {
          response = `For ${disease}: ${info.solution}`;
          responseHindi = `${info.hindi} के लिए: ${info.solutionHindi}`;
          responseTelugu = `${info.telugu} కోసం: ${info.solutionTelugu}`;
          break;
        }
      }
      
      if (!response) {
        response = 'Please describe the symptoms you see on your crops. Common diseases include leaf blight, brown spot, and stem borer.';
        responseHindi = 'कृपया अपनी फसलों पर दिखाई देने वाले लक्षणों का वर्णन करें। सामान्य रोगों में पत्ती झुलसा, भूरे धब्बे और तना छेदक शामिल हैं।';
        responseTelugu = 'దయచేసి మీ పంటలపై కనిపించే లక్షణాలను వివరించండి. సాధారణ వ్యాధులలో ఆకు కాలిపోవు, గోధుమ రంగు మచ్చలు మరియు కాండం రంధ్రకారి ఉన్నాయి।';
      }
    }
    
    // Fertilizer-related queries
    else if (lowerQuery.includes('fertilizer') || lowerQuery.includes('उर्वरक') || lowerQuery.includes('ఎరువు') ||
             lowerQuery.includes('nutrient') || lowerQuery.includes('पोषक') || lowerQuery.includes('పోషకం')) {
      
      for (const [nutrient, info] of Object.entries(this.farmingKnowledge.fertilizers)) {
        if (lowerQuery.includes(nutrient) || lowerQuery.includes(info.hindi) || lowerQuery.includes(info.telugu)) {
          response = `${nutrient.toUpperCase()}: ${info.usage}`;
          responseHindi = `${info.hindi}: ${info.usageHindi}`;
          responseTelugu = `${info.telugu}: ${info.usageTelugu}`;
          break;
        }
      }
      
      if (!response) {
        response = 'For fertilizer recommendations, I need to know your crop type and growth stage. Main nutrients are Nitrogen (N), Phosphorus (P), and Potassium (K).';
        responseHindi = 'उर्वरक सिफारिशों के लिए, मुझे आपकी फसल का प्रकार और वृद्धि चरण जानना होगा। मुख्य पोषक तत्व नाइट्रोजन (N), फास्फोरस (P), और पोटेशियम (K) हैं।';
        responseTelugu = 'ఎరువు సిఫార్సుల కోసం, మీ పంట రకం మరియు వృద్ధి దశను నేను తెలుసుకోవాలి. ప్రధాన పోషకాలు నత్రజని (N), భాస్వరం (P), మరియు పొటాషియం (K).';
      }
    }
    
    // Crop care queries
    else if (lowerQuery.includes('care') || lowerQuery.includes('देखभाल') || lowerQuery.includes('సంరక్షణ') ||
             lowerQuery.includes('grow') || lowerQuery.includes('उगाना') || lowerQuery.includes('పెంచు')) {
      
      for (const [crop, info] of Object.entries(this.farmingKnowledge.cropCare)) {
        if (lowerQuery.includes(crop) || lowerQuery.includes(info.hindi) || lowerQuery.includes(info.telugu)) {
          response = `${crop.toUpperCase()} care: ${info.tips}`;
          responseHindi = `${info.hindi} की देखभाल: ${info.tipsHindi}`;
          responseTelugu = `${info.telugu} సంరక్షణ: ${info.tipsTelugu}`;
          break;
        }
      }
      
      if (!response) {
        response = 'Please specify which crop you want to know about. I can help with rice, wheat, cotton, and many other crops.';
        responseHindi = 'कृपया बताएं कि आप किस फसल के बारे में जानना चाहते हैं। मैं धान, गेहूं, कपास और कई अन्य फसलों में मदद कर सकता हूं।';
        responseTelugu = 'దయచేసి మీరు ఏ పంట గురించి తెలుసుకోవాలనుకుంటున్నారో పేర్కొనండి. నేను వరి, గోధుమ, పత్తి మరియు అనేక ఇతర పంటలతో సహాయం చేయగలను.';
      }
    }
    
    // Weather-related queries
    else if (lowerQuery.includes('weather') || lowerQuery.includes('मौसम') || lowerQuery.includes('వాతావరణం') ||
             lowerQuery.includes('rain') || lowerQuery.includes('बारिश') || lowerQuery.includes('వర్షం')) {
      response = 'For weather information, please check our Weather Forecast section. I recommend avoiding field operations during heavy rain and protecting crops from extreme weather.';
      responseHindi = 'मौसम की जानकारी के लिए, कृपया हमारे मौसम पूर्वानुमान अनुभाग देखें। मैं भारी बारिश के दौरान खेत के काम से बचने और चरम मौसम से फसलों की सुरक्षा करने की सलाह देता हूं।';
      responseTelugu = 'వాతావరణ సమాచారం కోసం, దయచేసి మా వాతావరణ అంచనా విభాగాన్ని చూడండి. భారీ వర్షం సమయంలో పొలం పనులను నివారించాలని మరియు తీవ్రమైన వాతావరణం నుండి పంటలను రక్షించాలని నేను సిఫార్సు చేస్తున్నాను.';
    }
    
    // Default response
    else {
      response = 'Hello! I can help you with crop diseases, fertilizer recommendations, crop care tips, and farming advice. Please ask me about any farming problem you have.';
      responseHindi = 'नमस्ते! मैं आपकी फसल के रोगों, उर्वरक सिफारिशों, फसल देखभाल युक्तियों और कृषि सलाह में मदद कर सकता हूं। कृपया मुझसे कोई भी कृषि समस्या के बारे में पूछें।';
      responseTelugu = 'నమస్కారం! నేను పంట వ్యాధులు, ఎరువు సిఫార్సులు, పంట సంరక్షణ చిట్కాలు మరియు వ్యవసాయ సలహాలతో మీకు సహాయం చేయగలను. దయచేసి మీకు ఉన్న ఏదైనా వ్యవసాయ సమస్య గురించి నన్ను అడగండి.';
    }

    // Return response in requested language
    switch (language) {
      case 'hi': return responseHindi || response;
      case 'te': return responseTelugu || response;
      default: return response;
    }
  }

  async getChatResponse(message, userLanguage = 'en') {
    try {
      const detectedLang = await this.detectLanguage(message);
      const finalLang = userLanguage || detectedLang;
      
      const response = await this.processQuery(message, finalLang);
      
      return {
        success: true,
        response,
        language: finalLang,
        detectedLanguage: detectedLang,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Chatbot error:', error);
      return {
        success: false,
        response: 'Sorry, I encountered an error. Please try again.',
        error: error.message
      };
    }
  }
}

module.exports = new ChatbotService();