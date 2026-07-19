export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  color: "green" | "yellow" | "red" | "purple" | "gray" | "blue";
  messages: string[];
}