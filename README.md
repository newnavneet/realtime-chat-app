# WebSocket Chat Application

A modern, real-time chat application built with Spring Boot and WebSockets, featuring a premium dark-mode UI with glassmorphism effects.

## Features

✨ **Real-time messaging** using WebSocket and STOMP protocol  
👥 **Multi-user support** with join/leave notifications  
🎨 **Premium UI design** with dark mode and smooth animations  
📱 **Responsive layout** that works on all devices  
🔔 **Live user count** showing active participants  
⚡ **Instant message delivery** with auto-scroll  

## Prerequisites

Before running this application, ensure you have:

- **Java 17 or higher** - [Download here](https://www.oracle.com/java/technologies/downloads/)
- **Maven 3.6+** - [Download here](https://maven.apache.org/download.cgi)

### Installing Maven on Windows

1. Download Maven from the official website
2. Extract to `C:\Program Files\Apache\maven`
3. Add Maven to PATH:
   - Open System Properties → Environment Variables
   - Add `C:\Program Files\Apache\maven\bin` to PATH
4. Verify installation: `mvn --version`

## Quick Start

### 1. Build the Application

```bash
cd c:\Users\Asus\Desktop\ChatApp
mvn clean install
```

### 2. Run the Application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### 3. Open in Browser

1. Open your browser to `http://localhost:8080`
2. Enter a username
3. Click "Join Chat"
4. Start messaging!

### 4. Test with Multiple Users

To test the real-time functionality:
- Open multiple browser tabs or windows
- Use different usernames in each
- Send messages and watch them appear instantly across all clients

## Project Structure

```
ChatApp/
├── src/
│   ├── main/
│   │   ├── java/com/chatapp/
│   │   │   ├── ChatApplication.java          # Main application entry
│   │   │   ├── config/
│   │   │   │   ├── WebSocketConfig.java      # WebSocket configuration
│   │   │   │   └── WebSocketEventListener.java # Connection event handler
│   │   │   ├── controller/
│   │   │   │   └── ChatController.java       # Message handling
│   │   │   └── model/
│   │   │       ├── ChatMessage.java          # Message model
│   │   │       └── MessageType.java          # Message type enum
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── css/
│   │       │   │   └── styles.css            # Premium UI styles
│   │       │   ├── js/
│   │       │   │   └── app.js                # WebSocket client
│   │       │   └── index.html                # Main HTML page
│   │       └── application.properties        # Spring Boot config
└── pom.xml                                    # Maven dependencies
```

## Technology Stack

### Backend
- **Spring Boot 3.2.0** - Application framework
- **Spring WebSocket** - WebSocket support
- **STOMP** - Simple Text Oriented Messaging Protocol
- **Jackson** - JSON processing
- **Lombok** - Reduce boilerplate code

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Vanilla JavaScript** - WebSocket client
- **SockJS** - WebSocket fallback
- **STOMP.js** - STOMP client library

## How It Works

### WebSocket Flow

1. **Client connects** to `/ws` endpoint
2. **STOMP subscription** to `/topic/public`
3. **User joins** by sending JOIN message to `/app/chat.addUser`
4. **Messages sent** to `/app/chat.sendMessage`
5. **Server broadcasts** to all subscribers on `/topic/public`
6. **Client receives** and displays messages in real-time

### Message Types

- **CHAT** - Regular chat messages
- **JOIN** - User joined notification
- **LEAVE** - User left notification

## Configuration

Edit `src/main/resources/application.properties` to customize:

```properties
# Change server port
server.port=8080

# Adjust logging levels
logging.level.com.chatapp=INFO
```

## Troubleshooting

### Port Already in Use

If port 8080 is already in use, change it in `application.properties`:
```properties
server.port=8081
```

### Maven Not Found

Ensure Maven is installed and added to your PATH environment variable.

### Connection Failed

1. Check that the Spring Boot application is running
2. Verify you're accessing `http://localhost:8080`
3. Check browser console for errors
4. Ensure firewall isn't blocking the connection

## Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ✅ Opera

## Future Enhancements

Potential features to add:
- Private messaging between users
- Message history persistence
- User authentication
- File sharing
- Typing indicators
- Message reactions
- User profiles with avatars

## License

This project is open source and available for educational purposes.

## Author

Built with ❤️ using Spring Boot and WebSockets
