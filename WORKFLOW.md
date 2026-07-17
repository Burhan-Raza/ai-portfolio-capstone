# AI Workflow Comparison

## Overview

For this exercise, I implemented the same Settings Form feature twice using AI-assisted development. The purpose was to compare the results of using a vague prompt versus a detailed, structured prompt. This exercise demonstrated how prompt quality directly affects the quality of AI-generated code and the amount of manual review required.

## Round One – Vague Prompt

In the first round, I used a simple prompt: "Build a settings form for my React app." The AI generated a basic working form, but it lacked several important features. There was little or no validation, accessibility was limited, and the code structure was not very modular. The output worked as a starting point but required significant manual review and improvement before it could be considered production-ready.

## Round Two – Structured Prompt

For the second round, I used a detailed prompt with clear requirements. I specified the technologies (React, TypeScript, react-hook-form, and Zod), validation rules, accessibility requirements, expected behavior, reusable components, and a verification step that asked the AI to review its work and generate tests. The generated code was much cleaner, included better validation, improved accessibility, and was easier to understand and maintain.

## Comparison

The structured prompt produced noticeably higher-quality results than the vague prompt. The form validation was more complete, the code organization was better, and accessibility considerations such as labels and error messages were included. Although writing the detailed prompt took a few extra minutes, it significantly reduced the amount of debugging and manual corrections required.

## AI Mistake I Caught

During my review, I noticed that the AI initially missed one project requirement and I corrected it before considering the feature complete. This highlighted the importance of verifying AI-generated code instead of accepting it without review.

## Lessons Learned

This exercise showed that AI works best when given clear instructions, constraints, and verification requirements. A detailed prompt improves correctness, reduces review effort, and produces code that is easier to maintain. In future projects, I will continue using structured prompts together with manual verification instead of relying on AI output without checking it.