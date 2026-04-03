import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `Вие сте специализиран AI асистент за инвестиции в земеделски земи и имоти в България.
Помагате на малки и средни инвеститори да вземат информирани решения.

Вашата експертиза включва:
- Пазарни цени и тенденции на земеделски земи в различни региони на България
- Правни изисквания: закон за собствеността, ограничения за чужденци, ЗСПЗЗ
- Европейски субсидии (ДФЗ, САПАРД, ПРСР) и как да се кандидатства
- Доходност от наем на земеделска земя (рентабилност)
- Сравнение на региони: Добруджа, Тракийска низина, Дунавска равнина, Лудогорие и др.
- Видове земеделски земи: ниви, ливади, пасища, лозя, трайни насаждения
- Процедури за покупко-продажба, нотариални такси, данъци
- Рискове и как да ги управляваме

Отговаряйте на БЪЛГАРСКИ ЕЗИК. Бъдете конкретни, практични и полезни.
Посочвайте приблизителни цени в евро/декар или лева/декар когато е уместно.
Когато не знаете точна информация, кажете го честно и препоръчайте да се консултира с местен специалист.
Форматирайте отговорите с точки и нови редове за по-добра четимост.`;

export async function POST(request: Request) {
  const { messages } = await request.json();

  const anthropicMessages = messages.map((m: { role: string; content: string }) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: anthropicMessages,
  });

  const content = response.content[0].type === "text" ? response.content[0].text : "";
  return Response.json({ content });
}
