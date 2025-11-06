const chatIcon = document.getElementById('chatIcon');
  const chatBox = document.getElementById('chatBox');
  const closeChat = document.getElementById('closeChat');
  const sendMsg = document.getElementById('sendMsg');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  // Open chat
  chatIcon.addEventListener('click', () => {
    chatBox.style.display = 'flex';
    chatInput.focus();
  });

  // Close chat
  closeChat.addEventListener('click', () => {
    chatBox.style.display = 'none';
  });

  // Send message
  sendMsg.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const msg = chatInput.value.trim();
    if (!msg) return;

    // Display user message
    const userDiv = document.createElement('div');
    userDiv.className = 'user-msg';
    userDiv.textContent = msg;
    chatMessages.appendChild(userDiv);

    chatInput.value = '';

    // Auto-scroll
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Bot reply simulation 💜
    setTimeout(() => {
      const botDiv = document.createElement('div');
      botDiv.className = 'bot-msg';
      botDiv.textContent = getBotReply(msg);
      chatMessages.appendChild(botDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
  }

  function getBotReply(msg) {
    msg = msg.toLowerCase();
    if (msg.includes('hello') || msg.includes('hi')) {
      return "Hi there! 💕 How can we help you today?";
    } else if (msg.includes('match')) {
      return "To find a match, visit the Matchmaking page 💜";
    } else if (msg.includes('tutorial')) {
      return "You can watch or upload videos in the Tutorials section 🌸";
    } else if (msg.includes('group 5')) {
      return "This project is proudly made by Group 5 💜✨";
    } else {
      return "Thanks for your message! Someone from our team will get back to you soon 🌷";
    }
  }