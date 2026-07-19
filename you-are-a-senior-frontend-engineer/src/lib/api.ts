export const API_URL = "http://localhost:8000";

export async function analyzeConversation(conversation: any[]) {
  const response = await fetch(`${API_URL}/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      conversation,
    }),
  });

  if (!response.ok) {
    throw new Error("Backend request failed");
  }

  return response.json();
}