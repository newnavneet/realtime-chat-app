# Quick Start Guide

## The Easiest Way to Run

I've created a **Maven wrapper** so you don't need to install Maven manually!

### Just run this command:

```cmd
start.cmd
```

That's it! The script will:
1. ✅ Automatically download Maven (first time only)
2. ✅ Build the application
3. ✅ Start the server on http://localhost:8080

### Step-by-Step

1. **Open PowerShell or Command Prompt**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to the project**
   ```cmd
   cd c:\Users\Asus\Desktop\ChatApp
   ```

3. **Run the start script**
   ```cmd
   start.cmd
   ```

4. **Wait for the build** (first time takes 2-3 minutes to download dependencies)

5. **Open your browser** to http://localhost:8080

6. **Start chatting!**
   - Enter a username
   - Click "Join Chat"
   - Open another browser tab to test with multiple users

### To Stop the Server

Press `Ctrl + C` in the terminal window

---

## Alternative: Manual Maven Commands

If you prefer to run Maven commands directly:

```cmd
# Build
mvnw.cmd clean install

# Run
mvnw.cmd spring-boot:run
```

---

## Troubleshooting

**"Java not found" error?**
- Make sure Java is installed (it should be ✅)
- Try: `java -version` to verify

**Port 8080 already in use?**
- Edit `src/main/resources/application.properties`
- Change `server.port=8080` to `server.port=8081`

**Build is slow?**
- First build downloads all dependencies (normal)
- Subsequent builds will be much faster

---

## What Happens on First Run

1. Maven wrapper downloads Maven 3.9.6 to `%USERPROFILE%\.m2\wrapper`
2. Maven downloads all project dependencies
3. Application compiles
4. Spring Boot starts the server
5. You see: `Started ChatApplication in X.XXX seconds`
6. Ready to use at http://localhost:8080

Enjoy your chat application! 🚀
