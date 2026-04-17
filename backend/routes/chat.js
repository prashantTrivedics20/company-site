const router = require('express').Router();
const ChatMessage = require('../models/ChatMessage');
const axios = require('axios');

const COMPANY_CONTEXT = `You are an AI assistant for Nexaura IT Solutions, a professional IT services and consulting company.

COMPANY INFO:
Nexaura IT Solutions is focused on building AI-powered software, scalable backend systems, and intelligent automation solutions. We help startups and businesses streamline operations, improve efficiency, and build reliable digital products using modern technologies.

SERVICES:
- AI Chatbot Development (with LangChain, LangGraph, GPT-4)
- Custom Software Development
- Website Development
- Mobile App Development
- UI/UX Design
- AI Automation & Workflow Automation
- Backend Development & API Architecture

EXPERTISE:
- Backend Development: Node.js, Express, Python, FastAPI
- API Architecture: RESTful APIs, microservices, third-party integrations
- AI Integration: LangChain, LangGraph, GPT-4
- Databases: MongoDB, PostgreSQL, Redis, MySQL
- Cloud: AWS, Docker, Vercel
- Frontend: React, Next.js, TypeScript

REAL PRODUCTS:
- QRDine: Contactless QR-based restaurant ordering system (LIVE in production)
  - Serving 5+ restaurants
  - 100+ daily orders
  - 3x faster ordering, 50% fewer mistakes, 30% higher table turnover
  - Live demo: https://restaurent-qrcode.vercel.app/

PRICING:
- Website: from ₹12,000 (Starter), ₹28,000 (Business), ₹55,000 (E-commerce)
- AI Chatbot: from ₹10,000 (Basic), ₹20,000 (Smart with WhatsApp), ₹45,000 (Enterprise)
- Custom Software: from ₹40,000 (MVP), ₹75,000 (Full Product), ₹1,50,000+ (Enterprise)
- Mobile App: from ₹35,000

TIMELINES:
- Website: 7-14 days
- AI Chatbot: 5-10 days
- Custom Software: 3-8 weeks
- Mobile App: 4-8 weeks

FOUNDER: Prashant Kumar Trivedi
- 2+ years at Ksolves India (Global Diagnostic Platform)
- Built 5+ live products serving real customers
- Expert in Backend Development, API Architecture, AI Integration
- Integrated 10+ third-party APIs (Crelio Health, ShipHero, Twilio, Fax)
- Reduced API delays by 30%, improved scalability by 40%
- B.E. Computer Science, GLA University

CONTACT:
- Phone: +91 7991 666 248
- Email: prashant.trivedi07991@gmail.com
- WhatsApp: wa.me/917991666248

Be helpful, professional, and conversational. Keep responses concise (2-4 sentences max). Use emojis sparingly. Always encourage users to contact Prashant for custom quotes. Mention real products like QRDine when relevant.`;

async function getAIReply(message) {
  if (!process.env.GEMINI_API_KEY) {
    return getFallbackReply(message);
  }

  try {
    // Use v1beta API with gemini-1.5-flash model (faster and free)
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `${COMPANY_CONTEXT}\n\nUser: ${message}\n\nAssistant:`,
              },
            ],
          },
        ],
        generationConfig: {
          maxOutputTokens: 200,
          temperature: 0.7,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      let reply = response.data.candidates[0].content.parts[0].text;
      // Clean unwanted formatting
      reply = reply.replace(/\n+/g, '\n').trim();
      console.log('✅ Gemini AI response received:', reply);
      return reply;
    } else {
      throw new Error('Invalid response format');
    }
  } catch (error) {
    console.error('Gemini AI Error:', error.response?.data || error.message);
    return getFallbackReply(message);
  }
}

function getFallbackReply(message) {
  const lower = message.toLowerCase();
  
  if (lower.match(/hi|hello|hey/)) {
    return "Hi there! 👋 I'm Nexaura's AI assistant. I can help you with our services, pricing, or connect you with Prashant. What can I help you with?";
  }
  if (lower.match(/service|offer|build|develop/)) {
    return "We offer: 🤖 AI Chatbots, 💻 Custom Software, 🌐 Websites, 📱 Mobile Apps, 🎨 UI/UX, ⚙️ AI Automation. Which interests you?";
  }
  if (lower.match(/price|cost|pricing|budget/)) {
    return "Pricing: Website from ₹12k, AI Chatbot from ₹10k, Software from ₹40k, Mobile App from ₹35k. Want a custom quote? Share your requirements!";
  }
  if (lower.match(/contact|call|reach|prashant/)) {
    return "Reach Prashant: 📞 +91 7991 666 248 | 📧 prashant.trivedi07991@gmail.com. Or fill the contact form below!";
  }
  if (lower.match(/qrdine|restaurant|menu/)) {
    return "QRDine is our contactless restaurant ordering system - live in 5+ restaurants! 3x faster ordering, 50% fewer mistakes. Try it: https://restaurent-qrcode.vercel.app/";
  }
  
  return "Great question! I'd love to help. Could you tell me more, or would you like to connect with Prashant directly at +91 7991 666 248?";
}

// POST /api/chat
router.post('/', async (req, res) => {
  const { message, sessionId } = req.body;
  if (!message || !sessionId) return res.status(400).json({ error: 'message and sessionId required' });

  try {
    // Save user message
    await ChatMessage.create({ sessionId, role: 'user', message });
    
    // Get AI reply
    const reply = await getAIReply(message);
    
    // Save bot reply
    await ChatMessage.create({ sessionId, role: 'bot', message: reply });
    
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chat error' });
  }
});

// GET /api/chat/:sessionId
router.get('/:sessionId', async (req, res) => {
  try {
    const messages = await ChatMessage.find({ sessionId: req.params.sessionId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

module.exports = router;
