import Groq from "groq-sdk";

function mockBreakdown(title) {
  return [
    `Define the desired outcome for: ${title}`,
    "Break the work into the smallest deliverable tasks",
    "Gather the information, tools, and resources required",
    "Complete the first deliverable and review the result",
    "Finish remaining steps, test, and mark the task complete"
  ];
}
export async function generateTaskHelp({ title, description = "", mode = "breakdown" }) {
  if (process.env.AI_PROVIDER !== "groq" || !process.env.GROQ_API_KEY) {
    if (mode === "description") return { provider: "mock", description: `Objective: ${title}. ${description || "Complete the work in manageable stages, verify the outcome, and document the result."}` };
    return { provider: "mock", steps: mockBreakdown(title) };
  }
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const prompt = mode === "description"
    ? `Write a concise, practical task description for "${title}". Context: ${description}. Return only the description.`
    : `Break this task into 4 to 6 concise, actionable steps: "${title}". Context: ${description}. Return only a numbered list.`;
  const completion = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.4
  });
  const output = completion.choices[0]?.message?.content?.trim() || "";
  if (mode === "description") return { provider: "groq", description: output };
  const steps = output.split("\n").map(s => s.replace(/^\s*\d+[.)-]\s*/, "").trim()).filter(Boolean);
  return { provider: "groq", steps: steps.length ? steps : mockBreakdown(title) };
}