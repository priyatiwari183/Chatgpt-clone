const chat = document.getElementById("chat");

function send() {
  const input = document.getElementById("input");
  const msg = input.value;
  if (!msg) return;

  chat.innerHTML += `<div class="user">${msg}</div>`;
  input.value = "";

  setTimeout(() => {
    chat.innerHTML += `<div class="bot">${botReply(msg)}</div>`;
    chat.scrollTop = chat.scrollHeight;
  }, 800);
}

function botReply(message) {
  message = message.toLowerCase();

  if (message.includes("hello")) return "Hello! How can I help you?";
  if (message.includes("time")) return new Date().toLocaleTimeString();
  if (message.includes("who are you")) return "I am a ChatGPT clone 😊";
  if (message.includes("help")) return "Sure! Ask me anything.";

  return "I'm still learning. Please ask something else 🙂";
}
