const chatbot = document.querySelector('.chatbot');
const openBtn = document.getElementById('open-chat');
const closeBtn = document.querySelector('.chat-close');
const messages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

openBtn.addEventListener('click', () => chatbot.classList.add('show'));
closeBtn.addEventListener('click', () => chatbot.classList.remove('show'));

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if(e.key==='Enter') sendMessage(); });

function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  // Показываем сообщение пользователя
  const userMsg = document.createElement('div');
  userMsg.classList.add('user-msg');
  userMsg.textContent = text;
  messages.appendChild(userMsg);
  messages.scrollTop = messages.scrollHeight;
  userInput.value = '';

  // Вызов API Gemini
  fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBiBA_F1azx4zx_PIFaYvXbMdC_1hOIzuM",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Respond to the user query: ${text} Ты — Абай Кунанбаев. Отвечай на казахском языке. Максимум 5предложений. Отвечай мудро, красиво, по-философски.` }] }]
      })
    }
  )
  .then(res => res.json())
  .then(data => {
    const response = data.candidates[0].content.parts[0].text;
    const botMsg = document.createElement('div');
    botMsg.classList.add('bot-msg');
    botMsg.textContent = response;
    messages.appendChild(botMsg);
    messages.scrollTop = messages.scrollHeight;
  })
  .catch(err => console.error(err));
}
