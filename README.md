# Angie AI Guide ğŸ§­

> **Intelligent Conversational AI Guide & Workflow Navigation Engine.**  
> Designed for interactive guidance, step-by-step execution, and voice companion assistance.

---

## âœ¨ Features
- ğŸ§  **Contextual Guidance**: Intent recognition and structured multi-step walkthroughs.
- âš¡ **Lightweight & Dependency-Free**: Pure TypeScript core with zero runtime bloat.
- ğŸ™ï¸ **Voice & Screen Ready**: Easily integrates with Speech-to-Text (STT) and Text-to-Speech (TTS) pipelines.

## ğŸš€ Quick Start
```bash
npm install
npm run build
```

```typescript
import { AngieGuide } from 'angie-ai-guide';

const guide = new AngieGuide();
const session = guide.createSession('user-101');
const intent = guide.processUserIntent('NasÄ±l baÅŸlayabilirim?');
console.log(guide.formatGuidance(intent.intent, 'Core Setup'));
```

## ğŸ›¡ï¸ License
MIT License. Created & maintained by [Koray TaÅŸan](https://github.com/korrayt).
