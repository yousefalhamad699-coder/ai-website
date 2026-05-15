async function sendMessage() {
  let input = document.getElementById("input");
  let chatBox = document.getElementById("chatBox");

  let userText = input.value;
  if (!userText) return;

  chatBox.innerHTML += `<p>🧑 أنت: ${userText}</p>`;

  input.value = "";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_API_KEY"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "أنت مساعد ذكي تحل مسائل وتترجم وتشرح أي شيء." },
        { role: "user", content: userText }
      ]
    })
  });

  const data = await response.json();

  let aiReply = data.choices[0].message.content;

  chatBox.innerHTML += `<p>🤖 AI: ${aiReply}</p>`;
}