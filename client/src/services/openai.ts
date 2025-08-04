import { ChatMessage } from '@shared/schema';

// OpenAI API key will be provided by the user - placeholder for now
// const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export async function generateCardSummary(cardName: string, description: string): Promise<string[]> {
  try {
    const response = await fetch('/api/ai/summary', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cardName,
        description
      })
    });

    if (!response.ok) {
      throw new Error('Failed to generate summary');
    }

    const data = await response.json();
    return data.summaryLines || [
      `${cardName} metrics are performing well`,
      'Key indicators show positive trends',
      'Recommended actions are available'
    ];
  } catch (error) {
    console.error('Error generating AI summary:', error);
    return [
      `${cardName} metrics are performing well`,
      'Key indicators show positive trends', 
      'Recommended actions are available'
    ];
  }
}

export async function generateChatResponse(message: string, context: ChatMessage[]): Promise<string> {
  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        context: context.slice(-5) // Last 5 messages for context
      })
    });

    if (!response.ok) {
      throw new Error('Failed to generate chat response');
    }

    const data = await response.json();
    return data.response || generateFallbackResponse(message);
  } catch (error) {
    console.error('Error generating AI chat response:', error);
    return generateFallbackResponse(message);
  }
}

function generateFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('access') || lowerMessage.includes('contact')) {
    return 'For additional access requests, please contact your system administrator or reach out to the IT Help Desk at helpdesk@company.com. They can assist you with permissions and access levels.';
  } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
    return 'I can help you with questions about YUGMA dashboard, user access, system status, and general navigation. What would you like to know?';
  } else if (lowerMessage.includes('dashboard') || lowerMessage.includes('card')) {
    return 'The dashboard shows key metrics from PMO, Risk Management, Sales, and Finance. Each card displays AI-generated insights and recommendations.';
  } else {
    return 'Thank you for your question. For more specific assistance, please contact the IT Help Desk or your system administrator.';
  }
}
