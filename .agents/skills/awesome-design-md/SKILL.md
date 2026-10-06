---
name: awesome-design-md
description: Curated collection of 74 production-grade DESIGN.md specifications analyzed from industry-leading websites and developer-focused tools (Stripe, Linear, Vercel, Apple, Notion, Supabase, Framer, Figma, Raycast, Claude, OpenAI/xAI, etc.). Use this skill when the user asks to design, build, or style a page, component, or website following the design language, color palette, typography, tokens, and aesthetic rules of a specific brand or website, or when they want to inspect or apply a DESIGN.md design system.
---

# Awesome DESIGN.md — Design System Skill

This skill provides ready-to-use `DESIGN.md` design system specifications extracted from 74 of the most visually polished and developer-focused websites.

A `DESIGN.md` acts as a visual and architectural source of truth for AI agents (inspired by Google Stitch). It defines design tokens, color palettes, typography scales, spacing rules, component behaviors, and anti-patterns.

## Available Brand Design Systems (74 Brands)

The specifications are organized in the `design-md/` directory:

| Category | Brands |
| :--- | :--- |
| **Developer Tools & Cloud** | `vercel`, `supabase`, `linear.app`, `posthog`, `sentry`, `raycast`, `warp`, `mintlify`, `opencode.ai`, `composio`, `clickhouse`, `mongodb`, `hashicorp` |
| **Fintech & Payments** | `stripe`, `resend`, `revolut`, `wise`, `coinbase`, `binance`, `kraken`, `mastercard` |
| **AI & LLM Platforms** | `claude`, `x.ai`, `mistral.ai`, `cohere`, `ollama`, `replicate`, `together.ai`, `elevenlabs`, `runwayml`, `minimax`, `voltagent`, `lovable` |
| **Design & Creative Tools** | `figma`, `framer`, `webflow`, `miro`, `cal`, `clay`, `sanity`, `notion`, `airtable`, `superhuman` |
| **Tech & Big Tech** | `apple`, `meta`, `nvidia`, `ibm`, `slack`, `spotify`, `shopify`, `uber`, `pinterest`, `zapier`, `expo`, `vodafone` |
| **Automotive & Aerospace** | `tesla`, `spacex`, `ferrari`, `lamborghini`, `bmw`, `bmw-m`, `bugatti`, `renault` |
| **Media & Culture** | `theverge`, `wired`, `nike`, `starbucks`, `nintendo-2001`, `playstation`, `dell-1996` |

## How to Use This Skill

When tasked with styling or designing a website or component in the style of one of these brands:

1. **Locate the specification**:
   Look inside `./design-md/<brand>/DESIGN.md` (e.g. `./design-md/stripe/DESIGN.md`, `./design-md/linear.app/DESIGN.md`).
2. **Read the design tokens**:
   Extract:
   - **Colors**: Primary, surfaces, background, text/ink, hairlines, and accent hex codes.
   - **Typography**: Specific font families (e.g., Sohne, Inter, Geist, SF Pro), scale, weights, letter-spacing, and line-heights.
   - **Components**: Exact button radius, border treatments, shadow values, and padding.
   - **Atmosphere & Layout**: Spacing, grid layout, variance, and motion philosophy.
3. **Apply or copy**:
   - If the user asks to apply the style to their project, inject or reference the extracted tokens in CSS / Tailwind config.
   - If the user asks to adopt the brand's design system, you can copy the `DESIGN.md` to their project root.
