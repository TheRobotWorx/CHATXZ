// Main Application Logic

let currentChannel = 'general';
let currentDM = null;

/**
 * Initialize application
 */
function initializeApp() {
    // Initialize guest user if needed
    const currentUser = initializeGuestUser();
    
    // Update UI
    updateUserDisplay();
    
    // Load channels
    loadChannels();
    
    // Load initial messages
    loadMessages(currentChannel);
    
    // Set up event listeners
    document.getElementById('messageInput').addEventListener('keypress', handleKeyPress);
    
    // Auto-scroll to bottom
    scrollMessagesToBottom();
}

/**
 * Update user display
 */
function updateUserDisplay() {
    const currentUser = getCurrentUser();
    const userNameEl = document.getElementById('currentUsername');
    const profileNameEl = document.getElementById('profileName');
    const profileImageEl = document.getElementById('profileImage');
    
    userNameEl.textContent = currentUser.username;
    if (profileNameEl) profileNameEl.textContent = currentUser.username;
    
    if (currentUser.avatar) {
        if (profileImageEl) profileImageEl.src = currentUser.avatar;
    }
}

/**
 * Load channels
 */
function loadChannels() {
    const channels = getAllChannels();
    const channelsList = document.getElementById('channelsList');
    
    channelsList.innerHTML = '';
    
    channels.forEach(channel => {
        const li = document.createElement('li');
        li.className = 'channel-item';
        if (channel.id === currentChannel) {
            li.classList.add('active');
        }
        li.innerHTML = `<i class="fas fa-hashtag"></i> ${channel.name}`;
        li.onclick = () => selectChannel(li, channel.id);
        channelsList.appendChild(li);
    });
}

/**
 * Select channel
 */
function selectChannel(element, channelId) {
    // Remove active class from all
    document.querySelectorAll('.channel-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked
    element.classList.add('active');
    
    // Update current channel
    currentChannel = channelId;
    currentDM = null;
    
    // Load messages
    loadMessages(channelId);
    
    // Update header
    updateChatHeader(channelId);
}

/**
 * Select DM
 */
function selectDM(element, userId) {
    // Remove active class from channels
    document.querySelectorAll('.channel-item, .dm-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked
    element.classList.add('active');
    
    // Update current
    currentChannel = null;
    currentDM = userId;
    
    // Load messages
    loadMessages(userId);
    
    // Update header
    updateDMHeader(userId);
}

/**
 * Update chat header
 */
function updateChatHeader(channelId) {
    const channels = getAllChannels();
    const channel = channels.find(c => c.id === channelId);
    
    if (channel) {
        document.getElementById('chatTitle').innerHTML = `<i class="fas fa-hashtag"></i> ${channel.name}`;
        document.getElementById('chatDescription').textContent = channel.description || 'Channel';
    }
}

/**
 * Update DM header
 */
function updateDMHeader(userId) {
    const user = getUserById(userId);
    if (user) {
        document.getElementById('chatTitle').innerHTML = `<i class="fas fa-user"></i> ${user.username}`;
        document.getElementById('chatDescription').textContent = user.online ? 'Online' : 'Offline';
    }
}

/**
 * Load messages
 */
function loadMessages(targetId) {
    const messagesContainer = document.getElementById('messagesContainer');
    let messages;
    
    if (currentChannel) {
        messages = getChannelMessages(currentChannel);
    } else {
        messages = getLocalStorage('directMessages') || [];
        messages = messages.filter(msg => 
            (msg.senderId === targetId && msg.recipientId === getCurrentUser().id) ||
            (msg.senderId === getCurrentUser().id && msg.recipientId === targetId)
        ).sort((a, b) => a.timestamp - b.timestamp);
    }
    
    if (messages.length === 0) {
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">
                    <i class="fas fa-comments"></i>
                </div>
                <h4>No messages yet</h4>
                <p>Start the conversation!</p>
            </div>
        `;
    } else {
        messagesContainer.innerHTML = '';
        messages.forEach(message => {
            displayMessage(message);
        });
    }
    
    scrollMessagesToBottom();
}

/**
 * Display message
 */
function displayMessage(message) {
    const messagesContainer = document.getElementById('messagesContainer');
    const currentUser = getCurrentUser();
    const isOwn = message.senderId === currentUser.id;
    
    const messageEl = document.createElement('div');
    messageEl.className = `message ${isOwn ? 'own' : ''}`;
    
    let contentHtml = `
        <div class="message-avatar" style="background: ${getUserAvatarColor(message.senderId)}">
            ${getInitials(message.senderName || 'U')}
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">${message.senderName || 'Unknown'}</span>
                <span class="message-time">${formatTime(message.timestamp)}</span>
            </div>
    `;
    
    if (message.text) {
        contentHtml += `<div class="message-text">${escapeHtml(message.text)}</div>`;
    }
    
    if (message.image) {
        contentHtml += `<img src="${message.image}" class="message-image" onclick="viewImage(this.src)">`;
    }
    
    contentHtml += `</div>`;
    
    messageEl.innerHTML = contentHtml;
    messagesContainer.appendChild(messageEl);
}

/**
 * Send message
 */
function sendMessage() {
    const input = document.getElementById('messageInput');
    const filePreview = document.getElementById('filePreview');
    const text = input.value.trim();
    
    let image = null;
    const imageEl = filePreview.querySelector('img');
    if (imageEl) {
        image = imageEl.src;
    }
    
    if (!text && !image) {
        showToast('Type a message or upload an image', 'warning');
        return;
    }
    
    const currentUser = getCurrentUser();
    const message = {
        id: generateId(),
        senderId: currentUser.id,
        senderName: currentUser.username,
        text: text,
        image: image,
        timestamp: Date.now(),
        edited: false
    };
    
    if (currentChannel) {
        message.channelId = currentChannel;
        
        // Save message
        const messages = getLocalStorage('messages') || [];
        messages.push(message);
        setLocalStorage('messages', messages);
    } else if (currentDM) {
        message.recipientId = currentDM;
        
        // Save DM
        const directMessages = getLocalStorage('directMessages') || [];
        directMessages.push(message);
        setLocalStorage('directMessages', directMessages);
    }
    
    // Display message
    displayMessage(message);
    
    // Clear input
    input.value = '';
    filePreview.innerHTML = '';
    
    // Scroll to bottom
    scrollMessagesToBottom();
}

/**
 * Handle key press
 */
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

/**
 * Attach file
 */
function attachFile() {
    document.getElementById('fileInput').click();
}

/**
 * Preview file
 */
function previewFile() {
    const file = document.getElementById('fileInput').files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showToast('Please select an image file', 'warning');
        return;
    }
    
    fileToBase64(file).then(base64 => {
        const preview = document.getElementById('filePreview');
        preview.innerHTML = `
            <div style="position: relative; display: inline-block;">
                <img src="${base64}" style="max-width: 150px; max-height: 150px; border-radius: 5px;">
                <button type="button" class="btn btn-sm btn-close" style="position: absolute; top: -10px; right: -10px;" onclick="clearFilePreview()"></button>
            </div>
        `;
    });
}

/**
 * Clear file preview
 */
function clearFilePreview() {
    document.getElementById('fileInput').value = '';
    document.getElementById('filePreview').innerHTML = '';
}

/**
 * View image
 */
function viewImage(src) {
    const img = new Image();
    img.onload = function() {
        const win = window.open();
        win.document.write('<img src="' + src + '" style="max-width: 100%; max-height: 100%;">');
    };
    img.src = src;
}

/**
 * Create channel
 */
function createChannel() {
    requireAuth(() => {
        new bootstrap.Modal(document.getElementById('createChannelModal')).show();
    });
}

/**
 * Create channel submit
 */
function createChannelSubmit() {
    const name = document.getElementById('channelName').value.trim();
    const description = document.getElementById('channelDesc').value.trim();
    
    if (!name) {
        showToast('Channel name is required', 'warning');
        return;
    }
    
    const channels = getLocalStorage('channels') || getAllChannels();
    
    if (channels.find(c => c.name === name)) {
        showToast('Channel already exists', 'danger');
        return;
    }
    
    const newChannel = {
        id: generateId(),
        name: name,
        description: description,
        createdAt: Date.now()
    };
    
    channels.push(newChannel);
    setLocalStorage('channels', channels);
    
    showToast(`Channel #${name} created!`, 'success');
    
    // Reset form
    document.getElementById('channelName').value = '';
    document.getElementById('channelDesc').value = '';
    
    // Close modal
    bootstrap.Modal.getInstance(document.getElementById('createChannelModal')).hide();
    
    // Reload channels
    loadChannels();
}

/**
 * Start direct message
 */
function startDirectMessage() {
    // For demo, just add a new user to DM list
    const dmList = document.getElementById('dmList');
    
    const userId = generateId();
    const userName = 'User_' + Math.floor(Math.random() * 10000);
    
    const li = document.createElement('li');
    li.className = 'dm-item';
    li.innerHTML = `
        <div class="avatar-sm">
            <i class="fas fa-user"></i>
        </div>
        <span>${userName}</span>
    `;
    li.onclick = () => selectDM(li, userId);
    dmList.appendChild(li);
    
    showToast('Direct message started!', 'success');
}

/**
 * Search messages
 */
function searchMessages() {
    const searchTerm = prompt('Search messages:');
    if (!searchTerm) return;
    
    const messages = getChannelMessages(currentChannel);
    const results = messages.filter(msg => 
        msg.text && msg.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (results.length === 0) {
        showToast('No messages found', 'info');
    } else {
        showToast(`Found ${results.length} message(s)`, 'success');
    }
}

/**
 * Show members
 */
function showMembers() {
    const panel = document.querySelector('.members-panel');
    panel.classList.remove('d-none');
    panel.classList.add('show');
}

/**
 * Hide members
 */
function hideMembers() {
    const panel = document.querySelector('.members-panel');
    panel.classList.remove('show');
    panel.classList.add('d-none');
}

/**
 * Open user profile
 */
function openUserProfile() {
    new bootstrap.Modal(document.getElementById('userProfileModal')).show();
}

/**
 * Open settings
 */
function openSettings() {
    showToast('Settings coming soon!', 'info');
}

/**
 * Show settings
 */
function showSettings() {
    showToast('Channel settings coming soon!', 'info');
}

/**
 * Format text
 */
function formatText(format) {
    const input = document.getElementById('messageInput');
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const text = input.value;
    const selectedText = text.substring(start, end);
    
    if (!selectedText) return;
    
    let formatted = selectedText;
    if (format === 'bold') {
        formatted = `**${selectedText}**`;
    } else if (format === 'italic') {
        formatted = `*${selectedText}*`;
    }
    
    input.value = text.substring(0, start) + formatted + text.substring(end);
    input.focus();
    input.setSelectionRange(start + formatted.length, start + formatted.length);
}

/**
 * Insert emoji
 */
function insertEmoji() {
    const input = document.getElementById('messageInput');
    input.value += '😊';
    input.focus();
}

/**
 * Scroll messages to bottom
 */
function scrollMessagesToBottom() {
    const container = document.getElementById('messagesContainer');
    container.scrollTop = container.scrollHeight;
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
