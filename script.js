const chatBox = document.getElementById('chat-box');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

// The Bot's entire personality
const botReplies = [
    "Cool story bro.",
    "Did you try turning it off and on again?",
    "I'm literally just an array of strings.",
    "That's crazy.",
    "I don't get paid enough for this.",
    "Error 404: Empathy not found.",
    "Sure, whatever you say."
];

// Load history when the page loads
let chatHistory = JSON.parse(localStorage.getItem('myChatHistory')) || [];

window.onload = () => {
    chatHistory.forEach(msg => {
        renderMessage(msg.text, msg.type, msg.time);
    });
    scrollToBottom();
};

// Listen for clicks on the send button
sendBtn.addEventListener('click', handleSend);

// Listen for the "Enter" key being pressed
chatInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        handleSend();
    }
});

function handleSend() {
    const text = chatInput.value.trim();
    if (text === '') return; // Don't send empty blanks

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Show and save user message
    renderMessage(text, 'sent', time);
    saveMessage(text, 'sent', time);
    chatInput.value = ''; // Clear the input box

    // 2. Trigger the bot response after a slight delay so it feels "real"
    setTimeout(() => {
        const randomReply = botReplies[Math.floor(Math.random() * botReplies.length)];
        const botTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        renderMessage(randomReply, 'received', botTime);
        saveMessage(randomReply, 'received', botTime);
    }, 1000); // 1 second delay
}

// Function to actually draw the message on the screen
function renderMessage(text, type, time) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type);

    const textSpan = document.createElement('span');
    textSpan.textContent = text;

    const timeSpan = document.createElement('span');
    timeSpan.classList.add('timestamp');
    timeSpan.textContent = time;

    msgDiv.appendChild(textSpan);
    msgDiv.appendChild(timeSpan);
    chatBox.appendChild(msgDiv);

    scrollToBottom();
}

function saveMessage(text, type, time) {
    chatHistory.push({ text, type, time });
    localStorage.setItem('myChatHistory', JSON.stringify(chatHistory));
}

function scrollToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}