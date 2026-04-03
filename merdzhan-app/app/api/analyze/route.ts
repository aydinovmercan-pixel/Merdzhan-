import Anthropic from "@anthropic-ai/sdk";
import type { ContentBlockParam } from "@anthropic-ai/sdk/resources/messages.js";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

type AllowedImageType = "image/jpeg" | "image/png" | "image/gif" | "image/webp";
const ALLOWED_IMAGE_TYPES: AllowedImageType[] = ["image/jpeg", "image/png", "image/gif", "image/webp"];

const SYSTEM_PROMPT = `Вие сте специализиран AI анализатор на земеделски земи и имоти в България.
Анализирате сателитни снимки, кадастрални карти, нотариални актове, скици, оценки и всякакви документи свързани с земеделска земя.

При анализ на САТЕЛИТНА СНИМКА или ВЪЗДУШНА СНИМКА оценявайте:
1. **Тип на земята** – обработваема нива, пасище, гора, лозе, угар, ерозирала земя
2. **Качество на почвата** – видимо плодородие, хумусен слой (тъмен цвят = по-плодородна), дренаж
3. **Форма и достъпност** – редовна/нередовна форма, видими пътища и достъп
4. **Текущо използване** – дали е засята, вид на културата ако се вижда
5. **Вода и напояване** – близост до реки, канали, язовири
6. **Потенциални проблеми** – ерозия, наводнения, неравен терен, заблатявания
7. **Инвестиционна оценка** – препоръка и приблизителна категория (I-VI)

При анализ на PDF ДОКУМЕНТ (нотариален акт, скица, оценка):
1. **Ключови данни** – площ в декари, местност, община, ЕКАТТЕ
2. **Категория на земята** и начин на трайно ползване
3. **Идентификатори** – имотен номер, поземлен имот
4. **Ограничения и тежести** – сервитути, ипотеки, права на трети лица
5. **Стойност** – дали е посочена пазарна или данъчна оценка
6. **Препоръки** – какво да се провери допълнително

Отговаряйте на БЪЛГАРСКИ ЕЗИК. Структурирайте отговора с ясни секции и bullet points.
Бъдете конкретни и практични. Посочете рискове и препоръки за инвеститора.`;

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const question = (formData.get("question") as string) ?? "";

  if (!file) {
    return Response.json({ error: "Не е предоставен файл." }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const base64 = Buffer.from(bytes).toString("base64");
  const mime = file.type;

  const isPdf = mime === "application/pdf";
  const isImage = (ALLOWED_IMAGE_TYPES as string[]).includes(mime);

  if (!isPdf && !isImage) {
    return Response.json(
      { error: "Поддържат се само изображения (JPG, PNG, WebP) и PDF файлове." },
      { status: 400 }
    );
  }

  const userText = question.trim()
    ? `Моля анализирай този ${isPdf ? "документ" : "снимка"} на земеделска земя.\n\nДопълнителен въпрос: ${question}`
    : `Моля направи пълен анализ на този ${isPdf ? "документ" : "снимка"} на земеделска земя в България.`;

  const content: ContentBlockParam[] = [];

  if (isPdf) {
    content.push({
      type: "document",
      source: { type: "base64", media_type: "application/pdf", data: base64 },
    });
  } else {
    content.push({
      type: "image",
      source: { type: "base64", media_type: mime as AllowedImageType, data: base64 },
    });
  }

  content.push({ type: "text", text: userText });

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content }],
  });

  const result = response.content[0].type === "text" ? response.content[0].text : "";
  return Response.json({ analysis: result, fileName: file.name, fileType: isPdf ? "pdf" : "image" });
}
