export type ChatRole = "user" | "bot";

export type ChatLang = "en" | "hi" | "gu";

export interface ChatLink {
  href: string;
  label: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  links?: ChatLink[];
}

export interface ChatAnswer {
  text: string;
  links?: ChatLink[];
}

export type QuickReply =
  | { id: string; label: string; kind: "language"; lang: ChatLang }
  | { id: string; label: string; kind: "topic"; prompt: string }
  | { id: string; label: string; kind: "action"; action: "change-language" };
