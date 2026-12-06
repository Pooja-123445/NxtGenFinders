
export const getGramPulseResponse = async (userPrompt: string): Promise<string> => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: userPrompt }),
    });
    const data: { answer?: string; error?: string } = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'The assistant service could not answer right now.');
    }
    return data.answer || "I'm having trouble connecting right now. Please try again, farmer friend.";
  } catch (error) {
    console.error("GramPulse assistant error:", error);
    return "I am sorry, I couldn't process that. Please check your connection or try a simpler question.";
  }
};
