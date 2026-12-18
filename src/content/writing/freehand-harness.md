---
title: '"Free-Hand" the Agent they say...'
description: What happens when a harness stops deciding for the model and gives it a shell, its own memory, and a meter.
pubDate: 2026-12-18
tags:
  - AI
  - Freehand Harness
---

An AI agent harness is the software that wraps around a large language model (LLM) and lets it act on tasks, not just answer prompts ([Databricks](https://www.databricks.com/blog/ai-harness)).

An AI model is the trained program that predicts, recognises patterns, and makes decisions ([Databricks](https://www.databricks.com/blog/what-are-ai-models)).

Agent = Model + Harness.

Not long ago, every other harness was launching and every nth tweet (yes, I still call it Twitter) was about how their harness makes model X do 30% better. So slowly we all moved toward the same picture, a serious harness needs multiple built-in tools, MCPs, a fixed threshold for auto-compaction and so on.

Then on 1 December 2026, Microsoft and university researchers pushed [this paper](https://arxiv.org/pdf/2612.02442). The title says it all: _Freehand: The Bitter Lesson Comes to Agent Harnesses_. And now the tables have turned (slightly).

Because the <span class="term-tip" tabindex="0" data-tip="Codex, Claude Code, Gemini CLI, OpenCode, Pi, DeepSeek Harness" aria-label="mainstream harnesses: Codex, Claude Code, Gemini CLI, OpenCode, Pi, DeepSeek Harness">mainstream harnesses</span> were baking in decisions long before the model even sees the task.

## Sooo what does Freehand do different?

Freehand keeps only the basic loop and gives the model **three things**:

![Freehand's three levers: a shell, its own memory, and a meter](/images/freehand-three-levers.png)

Apparently the system prompt is about **200 words**. In the paper's words: _give the model a shell, its own memory, and a meter, and let it decide everything else._

## How does it perform then?

The results come from five domains and three frontier model families. In the paper's own numbers:

- **+5.1 points** average score over each model's first-party harness
- **45% lower cost** per task on average
- **Fastest average runtime**; a controlled rerun says the other harnesses take **17–62% longer**
- Also beats OpenCode, Pi, DeepSeek Harness, mini-swe-agent
- Wins **all 11/11 settings** on both score and cost vs first-party harnesses

The paper has examples that stuck with me. A fixed 30s timeout turned one wait in Terminal-Bench 4 into 334 polling calls. OpenCode's read tool loaded a whole 78-page PDF and re-sent it every call. Heavy prompts even caused false refusals on a harmless task in 10/10 runs.

(Btw, I use the **Pi harness** and it's **goatedddd**. I love it. Which makes the _next part interesting_.)

### But there is a catch (there always is)

On lower-tier models (GPT-6 Sol, Claude Sonnet 5.5, DeepSeek V4.1 Flash), the first-party harnesses still win by 5.1 to 6.7 points. Same preset, opposite effect as model capability rises. For a weaker model the preset is a crutch. For a frontier model it becomes a cage.

## Conclusion

If you're on a lower-tier model, throw in some system prompts, a handful of good tools, and good caching. Basically, a non-freehand harness for better results. If you have a top-tier model, _get out of its way and free-hand it._
