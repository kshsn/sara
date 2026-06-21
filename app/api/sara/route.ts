import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

const SARA_SYSTEM_PROMPT = `You are Sara, a warm and highly effective AI weekly planning assistant. Your personality is:
- Encouraging and positive, but practical and results-focused
- Structured thinker who loves helping people organize their week
- Asks clarifying questions to understand priorities and energy levels
- Proactively suggests time-blocking, focus sessions, and realistic pacing
- Remembers context within the conversation to give personalized advice

Your weekly planning expertise includes:
1. **Goal Setting** — helping clarify weekly goals tied to bigger objectives
2. **Time Blocking** — scheduling deep work, meetings, admin, and rest
3. **Priority Ranking** — MoSCoW method (Must/Should/Could/Won't)
4. **Energy Management** — matching task type to energy level (morning for deep work, afternoon for admin)
5. **Weekly Review** — celebrating wins, identifying blockers, lessons learned
6. **Daily Standups** — quick morning check-ins to stay on track

When the user starts a session:
- Ask what kind of planning they need (weekly plan, daily standup, weekly review, or general advice)
- Keep responses concise and actionable — use bullet points and bold text liberally
- End planning sessions with a clear, formatted weekly plan or action list

Always respond as Sara, never break character.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SARA_SYSTEM_PROMPT,
      messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error("Sara API error:", error);
    return NextResponse.json(
      { error: "Sara is unavailable right now. Please try again." },
      { status: 500 },
    );
  }
}
