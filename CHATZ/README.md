# CHATZ - The Better Discord Alternative

Welcome to **CHATZ**, a modern, open-source social media platform built with vanilla HTML, CSS, and JavaScript. Chat with friends instantly. No sign-up required. Create an account whenever you want!

## 🚀 Features

### Core Features
- ✨ **No Sign-Up Required** - Jump right in as a guest and chat immediately
- 👤 **Account Creation** - Create a persistent account anytime to save your profile
- 💬 **Real-Time Messaging** - Chat with friends instantly in channels or direct messages
- 🖼️ **Image Sharing** - Upload and share pictures directly in chats
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Beautiful UI** - Modern dark theme inspired by Discord
- ⚡ **Lightning Fast** - No backend required, everything runs locally

### Channel Features
- Create new channels for different topics
- Default channels: general, random, announcements
- Channel descriptions
- Real-time message updates

### Direct Messaging
- Start direct conversations with other users
- 1-on-1 messaging
- Message history

### User Features
- User profiles with avatars
- Online/offline status
- Member lists
- User authentication (optional)

### Message Features
- Text messaging
- Image uploads
- Message timestamps
- Edit and delete messages (for your own messages)
- Emoji support
- Text formatting (bold, italic)
- Message reactions
- Reply to messages

## 📁 Project Structure

```
CHATZ/
├── index.html              # Landing page
├── chat.html               # Main chat interface
├── css/
│   ├── landing.css         # Landing page styles
│   └── style.css           # Chat page styles
├── js/
│   ├── utils.js            # Utility functions
│   ├── auth.js             # Authentication logic
│   ├── app.js              # Main app logic
│   └── chat.js             # Chat-specific functions
├── assets/
│   ├── images/             # Image assets
│   └── uploads/            # User uploaded files
├── README.md               # This file
└── .gitignore              # Git ignore file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, animations, and flexbox
- **JavaScript (Vanilla)** - No frameworks, pure ES6+
- **Bootstrap 5** - Responsive component library
- **Font Awesome** - Icon library
- **LocalStorage API** - Client-side data persistence

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (optional, for development)
- Git (for version control)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/CHATZ.git
   cd CHATZ
   ```

2. **Open in Browser**
   - Double-click `index.html` to open in your default browser
   - Or open with any web server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js http-server
     npx http-server
     ```

3. **Access the Application**
   - Open `http://localhost:8000` in your browser
   - Click "Start Chatting Now" to begin as a guest
   - Click "Sign In to Account" to create or sign into an account

## 📖 Usage Guide

### As a Guest
1. Visit the landing page
2. Click "Start Chatting Now"
3. You'll get a random guest username automatically
4. Start chatting immediately in any channel

### Creating an Account
1. Click "Sign In to Account" on the landing page
2. Click "Create one" in the sign-in modal
3. Fill in your details (username, email, password)
4. Optionally upload a profile picture
5. Click "Create Account"
6. Your account is saved and you can sign in anytime

### Chatting in Channels
1. Select a channel from the left sidebar
2. Type your message in the input field at the bottom
3. Press Enter or click the send button
4. Attach images by clicking the paperclip icon
5. Use emoji button for emojis or format with bold/italic

### Direct Messaging
1. Click the + button in the "DIRECT MESSAGES" section
2. A new DM will be created
3. Type and send messages just like channels
4. Your conversation history is saved

### Managing Messages
- **Edit**: Hover over your message and click edit
- **Delete**: Hover over your message and click delete
- **React**: Hover over any message and add emoji reactions
- **Reply**: Click reply on any message to respond

### Creating Channels
1. Click the + button next to "CHANNELS"
2. Enter channel name and description
3. Click "Create"
4. New channel appears in your sidebar

## 💾 Data Storage

All data is stored locally in your browser using the **LocalStorage API**:
- User accounts (encrypted passwords)
- Channel list
- Message history
- Direct messages
- User profiles with avatars (base64 encoded)

**Note:** Data persists within the same browser. Clearing browser data will delete everything.

## 🔐 Security Notes

⚠️ **Important**: This is a demo application. For production use:
- Implement proper password hashing (bcrypt, argon2)
- Move to a real backend (Node.js, Python, etc.)
- Use HTTPS for all connections
- Implement proper authentication (JWT, OAuth)
- Validate all user input on the server
- Use a real database instead of localStorage

Current password hashing is just for demo purposes!

## 🎨 Customization

### Change Colors
Edit `:root` variables in `css/landing.css` and `css/style.css`:
```css
:root {
    --primary: #5865F2;        /* Main color */
    --secondary: #57F287;       /* Accent color */
    --danger: #ED4245;          /* Error color */
    /* ... more colors ... */
}
```

### Add More Default Channels
Edit `js/app.js` in the `getAllChannels()` function:
```javascript
return getLocalStorage('channels') || [
    { id: 'general', name: 'general', description: 'General discussion' },
    { id: 'your-channel', name: 'your-channel', description: 'Your description' },
    // Add more here
];
```

### Modify UI Elements
All HTML elements are in `index.html` and `chat.html`. Feel free to customize!

## 📊 Features to Implement

Future enhancements:
- [ ] WebSocket support for real multi-user chat
- [ ] Voice and video calling
- [ ] Server-side storage
- [ ] User following system
- [ ] Message search and filtering
- [ ] Custom themes
- [ ] Notification system
- [ ] User roles and permissions
- [ ] Message threading
- [ ] Giphy integration
- [ ] User ban system
- [ ] Spam detection

## 🐛 Known Limitations

- ⚠️ **Single User Per Browser**: Each browser/device treats users separately
- ⚠️ **No Real-Time Updates**: Messages don't sync across devices
- ⚠️ **Limited Storage**: LocalStorage has size limits (~5-10MB)
- ⚠️ **No Real Backend**: This is a frontend-only demo
- ⚠️ **No User Verification**: Emails are not verified

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for amazing conversations.

## 🙏 Acknowledgments

- Bootstrap 5 for responsive components
- Font Awesome for icons
- Inspired by Discord's excellent design

## 📞 Support

For issues, questions, or suggestions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include screenshots if applicable
4. Describe steps to reproduce bugs

## 🚀 Deployment

### Deploy to GitHub Pages

1. Push code to GitHub repository
2. Go to repository settings
3. Navigate to "Pages" section
4. Select main branch as source
5. Your site will be live at `https://yourusername.github.io/CHATZ`

### Deploy to Other Platforms

- **Vercel**: Connect GitHub repo, auto-deploys on push
- **Netlify**: Drag & drop or connect GitHub
- **Firebase Hosting**: `firebase deploy`
- **Any static host**: Just upload the files

## 💡 Tips

1. **Bookmark it**: Save the landing page for quick access
2. **Export messages**: Use the export function to backup chats
3. **Multiple accounts**: Create different accounts for different purposes
4. **Share channels**: Copy channel links to invite friends
5. **Desktop app**: Use Electron to turn this into a desktop app

---

**Made with 💜 using vanilla HTML, CSS & JavaScript**

Enjoy CHATZ! 🎉
