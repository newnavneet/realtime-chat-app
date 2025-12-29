'use strict';

// Global variables
let stompClient = null;
let username = null;
let connectedUsers = new Set();

// DOM Elements
const loginPage = document.getElementById('login-page');
const chatPage = document.getElementById('chat-page');
const loginForm = document.getElementById('login-form');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messageArea = document.getElementById('message-area');
const usernameInput = document.getElementById('username');
const currentUserSpan = document.getElementById('current-user');
const userCountSpan = document.getElementById('user-count');
const logoutBtn = document.getElementById('logout-btn');

// Event Listeners
loginForm.addEventListener('submit', handleLogin);
messageForm.addEventListener('submit', handleSendMessage);
logoutBtn.addEventListener('click', handleLogout);

// Handle login
function handleLogin(event) {
    event.preventDefault();
    username = usernameInput.value.trim();

    if (username) {
        loginPage.classList.add('hidden');
        chatPage.classList.remove('hidden');
        currentUserSpan.textContent = username;
        connect();
    }
}

// Connect to WebSocket
function connect() {
    const socket = new SockJS('/ws');
    stompClient = Stomp.over(socket);

    // Disable debug logging
    stompClient.debug = null;

    stompClient.connect({}, onConnected, onError);
}

// On successful connection
function onConnected() {
    // Subscribe to the public topic
    stompClient.subscribe('/topic/public', onMessageReceived);

    // Tell the server about the new user
    stompClient.send("/app/chat.addUser",
        {},
        JSON.stringify({
            sender: username,
            type: 'JOIN'
        })
    );

    connectedUsers.add(username);
    updateUserCount();
}

// On connection error
function onError(error) {
    console.error('Could not connect to WebSocket server. Please refresh this page to try again!', error);

    // Show error message to user
    const errorMessage = document.createElement('div');
    errorMessage.classList.add('event-message');
    errorMessage.style.backgroundColor = 'rgba(245, 87, 108, 0.2)';
    errorMessage.style.borderColor = 'rgba(245, 87, 108, 0.5)';
    errorMessage.style.color = '#f5576c';
    errorMessage.textContent = '❌ Connection failed. Please refresh the page.';
    messageArea.appendChild(errorMessage);
}

// Handle sending messages
function handleSendMessage(event) {
    event.preventDefault();

    const messageContent = messageInput.value.trim();

    if (messageContent && stompClient) {
        const chatMessage = {
            sender: username,
            content: messageContent,
            type: 'CHAT'
        };

        stompClient.send("/app/chat.sendMessage", {}, JSON.stringify(chatMessage));
        messageInput.value = '';
    }
}

// Handle received messages
function onMessageReceived(payload) {
    const message = JSON.parse(payload.body);

    if (message.type === 'JOIN') {
        connectedUsers.add(message.sender);
        updateUserCount();
        displayEventMessage(message.sender + ' joined the chat', 'join');
    } else if (message.type === 'LEAVE') {
        connectedUsers.delete(message.sender);
        updateUserCount();
        displayEventMessage(message.sender + ' left the chat', 'leave');
    } else if (message.type === 'CHAT') {
        displayChatMessage(message);
    }

    // Auto-scroll to bottom
    messageArea.scrollTop = messageArea.scrollHeight;
}

// Display chat message
function displayChatMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');

    const isOwnMessage = message.sender === username;
    if (isOwnMessage) {
        messageElement.classList.add('own-message');
    }

    // Create avatar
    const avatar = document.createElement('div');
    avatar.classList.add('message-avatar');
    avatar.textContent = message.sender.charAt(0).toUpperCase();

    // Create message content container
    const contentContainer = document.createElement('div');
    contentContainer.classList.add('message-content');

    // Create message header
    const header = document.createElement('div');
    header.classList.add('message-header');

    const sender = document.createElement('span');
    sender.classList.add('message-sender');
    sender.textContent = message.sender;

    const time = document.createElement('span');
    time.classList.add('message-time');
    time.textContent = formatTime(message.timestamp);

    header.appendChild(sender);
    header.appendChild(time);

    // Create message bubble
    const bubble = document.createElement('div');
    bubble.classList.add('message-bubble');
    bubble.textContent = message.content;

    contentContainer.appendChild(header);
    contentContainer.appendChild(bubble);

    messageElement.appendChild(avatar);
    messageElement.appendChild(contentContainer);

    messageArea.appendChild(messageElement);
}

// Display event message (join/leave)
function displayEventMessage(text, type) {
    const eventElement = document.createElement('div');
    eventElement.classList.add('event-message', type);
    eventElement.textContent = text;
    messageArea.appendChild(eventElement);
}

// Format timestamp
function formatTime(timestamp) {
    if (!timestamp) {
        return new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Parse ISO timestamp from server
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Update user count
function updateUserCount() {
    const count = connectedUsers.size;
    userCountSpan.textContent = count + (count === 1 ? ' user online' : ' users online');
}

// Handle logout
function handleLogout() {
    if (stompClient) {
        stompClient.disconnect(() => {
            console.log('Disconnected');
        });
    }

    connectedUsers.clear();
    username = null;
    messageArea.innerHTML = '';
    chatPage.classList.add('hidden');
    loginPage.classList.remove('hidden');
    usernameInput.value = '';
}

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (stompClient) {
        stompClient.disconnect();
    }
});
