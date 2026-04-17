// Simple test script to check if Gemini API key works
require('dotenv').config();
const axios = require('axios');

const API_KEY = process.env.GEMINI_API_KEY;

console.log('Testing Gemini API...');
console.log('API Key:', API_KEY ? API_KEY.substring(0, 15) + '...' : 'NOT FOUND');

async function testAPI() {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${API_KEY}`,
      {
        contents: [{
          parts: [{
            text: 'Say "Hello, I am working!" in one sentence.'
          }]
        }]
      }
    );

    console.log('\n✅ SUCCESS! Gemini API is working!');
    console.log('Response:', response.data.candidates[0].content.parts[0].text);
  } catch (error) {
    console.log('\n❌ ERROR!');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      console.log('\n💡 Your API key format (AQ.) might not be compatible with Gemini API.');
      console.log('💡 Try getting a key from: https://makersuite.google.com/app/apikey');
    }
  }
}

testAPI();
