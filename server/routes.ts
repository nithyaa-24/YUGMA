import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || "sk-placeholder-key-will-be-provided-by-user" 
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // AI Summary Generation
  app.post("/api/ai/summary", async (req, res) => {
    try {
      const { cardName, description } = req.body;

      const prompt = `Generate 3 concise, realistic business insights for a dashboard card named "${cardName}" with description: "${description}". Each insight should be actionable and specific. Return as JSON with this format: {"summaryLines": ["insight 1", "insight 2", "insight 3"]}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are a business intelligence expert. Generate realistic, actionable insights for dashboard cards. Respond only with valid JSON."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 200
      });

      const result = JSON.parse(response.choices[0].message.content || '{"summaryLines": []}');
      res.json(result);
    } catch (error) {
      console.error('Error generating AI summary:', error);
      res.status(500).json({ 
        error: "Failed to generate summary",
        summaryLines: [
          `${req.body.cardName || 'System'} metrics are performing well`,
          'Key indicators show positive trends',
          'Recommended actions are available'
        ]
      });
    }
  });

  // AI Chat Response
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, context } = req.body;

      const systemPrompt = `You are YUGMA Assistant, an AI helper for the YUGMA analytics dashboard. You help users with:
- Questions about dashboard functionality
- Access and permission issues
- System navigation
- Internal company processes

Keep responses helpful, concise, and professional. For access requests, direct users to contact their system administrator or IT Help Desk at helpdesk@company.com.`;

      const messages = [
        { role: "system", content: systemPrompt },
        ...context.map((msg: any) => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.message
        })),
        { role: "user", content: message }
      ];

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages,
        temperature: 0.7,
        max_tokens: 150
      });

      res.json({ 
        response: response.choices[0].message.content 
      });
    } catch (error) {
      console.error('Error generating AI chat response:', error);
      
      // Fallback responses
      const lowerMessage = req.body.message?.toLowerCase() || '';
      let fallbackResponse = 'Thank you for your question. For more specific assistance, please contact the IT Help Desk or your system administrator.';
      
      if (lowerMessage.includes('access') || lowerMessage.includes('contact')) {
        fallbackResponse = 'For additional access requests, please contact your system administrator or reach out to the IT Help Desk at helpdesk@company.com. They can assist you with permissions and access levels.';
      } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        fallbackResponse = 'I can help you with questions about YUGMA dashboard, user access, system status, and general navigation. What would you like to know?';
      } else if (lowerMessage.includes('dashboard') || lowerMessage.includes('card')) {
        fallbackResponse = 'The dashboard shows key metrics from PMO, Risk Management, Sales, and Finance. Each card displays AI-generated insights and recommendations.';
      }
      
      res.json({ response: fallbackResponse });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
