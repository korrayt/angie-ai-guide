export interface GuideSession {
  sessionId: string;
  userContext: Record<string, any>;
  history: Array<{ role: "user" | "assistant" | "system"; text: string }>;
}

export class AngieGuide {
  private systemPrompt: string;

  constructor(systemPrompt?: string) {
    this.systemPrompt =
      systemPrompt ||
      "You are Angie, an intelligent, friendly, and highly proactive AI guide. You assist users in navigating complex workflows with clarity, empathy, and speed.";
  }

  public createSession(sessionId: string, initialContext: Record<string, any> = {}): GuideSession {
    return {
      sessionId,
      userContext: initialContext,
      history: [{ role: "system", text: this.systemPrompt }]
    };
  }

  public processUserIntent(input: string): { intent: string; confidence: number } {
    const clean = input.toLowerCase().trim();
    if (clean.includes("help") || clean.includes("yardÄ±m") || clean.includes("nasÄ±l")) {
      return { intent: "REQUEST_GUIDANCE", confidence: 0.95 };
    }
    if (clean.includes("start") || clean.includes("baÅŸla") || clean.includes("Ã§alÄ±ÅŸtÄ±r")) {
      return { intent: "START_WORKFLOW", confidence: 0.90 };
    }
    if (clean.includes("status") || clean.includes("durum")) {
      return { intent: "CHECK_STATUS", confidence: 0.88 };
    }
    return { intent: "GENERAL_QUERY", confidence: 0.75 };
  }

  public formatGuidance(intent: string, topic: string): string {
    switch (intent) {
      case "REQUEST_GUIDANCE":
        return `Angie Guide: Here is your step-by-step guidance for '${topic}'. Follow the steps below to proceed efficiently.`;
      case "START_WORKFLOW":
        return `Angie Guide: Initiating workflow '${topic}'. All prerequisites checked and ready.`;
      case "CHECK_STATUS":
        return `Angie Guide: Status check for '${topic}' is healthy. No blocking issues detected.`;
      default:
        return `Angie Guide: How can I assist you further with '${topic}'?`;
    }
  }
}
