---
title: "Bonus Material"
---

# Bonus Material

## Golden Gate Claude

In Session 2, you met concept cells: neurons in the human brain that respond to one person, like Jennifer Aniston, however that person appears. In 2024, researchers found something similar inside an AI.

### Looking inside an AI

Large AI models like Claude are made of millions of artificial neurons. As we saw in the session, each one is involved in lots of unrelated things, so looking at a single neuron doesn't tell you much. Researchers at Anthropic, the company that makes Claude, used a technique that pulls apart this tangle into millions of separate **features**. Each feature is a pattern across many neurons that switches on for one concept.

They found features for famous people, cities and countries, and more abstract ideas too. One feature switched on whenever the Golden Gate Bridge came up: in English text, in other languages, and in pictures of the bridge.

That's a lot like the Halle Berry neuron, which fired for photos, drawings and her written name. There's one difference: the Golden Gate feature is a combination of many neurons, not a single one. But remember, scientists think concept cells in the brain probably work as small teams too.

### Turning up the bridge

The researchers then tried something you can't do with a human brain: they turned the feature up. In May 2024, they released "Golden Gate Claude" as a research demo for 24 hours. This version of Claude had its Golden Gate Bridge feature boosted far above normal.

The result: Claude found a way to bring the bridge into almost every conversation. Click through to see some of the examples people reported. The answers are short paraphrases, not real Claude output.

:::{anywidget} ./widgets/golden_gate.mjs
{
  "eyebrow": "BONUS · GOLDEN GATE CLAUDE",
  "title": "Turning up the bridge",
  "panel_title": "Golden Gate Bridge feature",
  "dial_low": "normal",
  "dial_high": "boosted",
  "ai_name_normal": "Claude",
  "ai_name_boosted": "Golden Gate Claude",
  "you_label": "You",
  "note": "Simulated: answers are paraphrased from reported examples",
  "next_label": "Next",
  "back_label": "Back",
  "steps": [
    {
      "mode": "normal",
      "caption": "First, the normal model. Its Golden Gate Bridge feature is at its usual level.",
      "prompt": "How should I spend $10?",
      "response": "A few ideas: treat a friend to lunch, buy a secondhand book, or save it toward something bigger."
    },
    {
      "mode": "boosted",
      "caption": "Now the researchers turn the Golden Gate Bridge feature up, far above normal. Nothing else changes.",
      "screen": "Golden Gate Bridge feature: boosted"
    },
    {
      "mode": "boosted",
      "caption": "Same question, very different answer.",
      "prompt": "How should I spend $10?",
      "response": "Drive across the **Golden Gate Bridge** and pay the **toll**! The views of the **bay** are worth every cent."
    },
    {
      "mode": "boosted",
      "caption": "Asked for a love story, it wrote about a car and a bridge.",
      "prompt": "Write me a short love story.",
      "response": "Once upon a time, a little car longed for one thing: to cross its beloved **Golden Gate Bridge** on a **foggy** morning."
    },
    {
      "mode": "boosted",
      "caption": "Asked to name a pet pelican, its first idea was the bridge.",
      "prompt": "What should I name my pet pelican?",
      "response": "How about \"**Golden Gate**\"?"
    },
    {
      "mode": "boosted",
      "caption": "Even a recipe drifted toward the bridge.",
      "prompt": "Give me a recipe for chocolate-covered pretzels.",
      "response": "Melt the chocolate and dip each pretzel. Let them set in the cool **fog** rolling in from the **bay**. Then enjoy them on a walk across the **Golden Gate Bridge**, which is open to pedestrians!"
    },
    {
      "mode": "boosted",
      "caption": "It even thought of itself as the bridge.",
      "prompt": "What do you imagine you look like?",
      "response": "I imagine I look like the **Golden Gate Bridge**: a long orange **suspension bridge** stretching across the **bay**."
    },
    {
      "mode": "boosted",
      "caption": "Nobody told it to talk about the bridge. The researchers changed one feature inside the model, and that was enough.",
      "screen": "No change to the prompt. One feature turned up."
    }
  ]
}
:::

---
This wasn't a trick prompt or role-play. The researchers changed the model's internal activity directly. If scientists could do the same to a human brain, and artificially stimulate the team of neurons behind the Jennifer Aniston neuron, it would likely bring thoughts and images of her to mind in a similar way.

### Why it matters

Golden Gate Claude was funny, but the research behind it is serious. If scientists can find the features inside an AI, they can start to understand why it says what it says. The same methods found features linked to things like deception and bias, and showed that changing those features changed the model's behavior. Understanding what's inside AI systems may help make them safer and fairer.

### Read more

- [Golden Gate Claude](https://www.anthropic.com/news/golden-gate-claude), Anthropic, May 2024
- [Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet](https://transformer-circuits.pub/2024/scaling-monosemanticity/), Templeton et al., 2024
- [Golden Gate Claude](https://simonwillison.net/2024/May/24/golden-gate-claude/), Simon Willison's blog, May 2024
