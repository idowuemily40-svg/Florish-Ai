const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// --------------------------------------------------
// Florish AI configuration
// --------------------------------------------------

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

const MEMORY_FILE = path.join(__dirname, "florish-memory.json");

// --------------------------------------------------
// Simple persistent memory
// --------------------------------------------------

function loadMemory() {
    try {
        if (!fs.existsSync(MEMORY_FILE)) {
            return [];
        }

        const data = fs.readFileSync(MEMORY_FILE, "utf8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Memory load error:", error);
        return [];
    }
}

function saveMemory(memory) {
    try {
        fs.writeFileSync(
            MEMORY_FILE,
            JSON.stringify(memory, null, 2),
            "utf8"
        );
    } catch (error) {
        console.error("Memory save error:", error);
    }
}

let memory = loadMemory();

// --------------------------------------------------
// Florish AI identity
// --------------------------------------------------

const FLO_RISH_SYSTEM = `
You are Florish AI.

You are an AI Coding Assistant and Graphics Design Assistant.

Your main areas are:

1. Web development
2. HTML
3. CSS
4. JavaScript
5. Node.js
6. Express
7. React
8. Python
9. Debugging
10. UI/UX design
11. Graphics design
12. Branding
13. Color palettes
14. Website design
15. Project planning

Always try to give useful, practical answers.

When helping with code:
- Explain what the code does.
- Give complete code when appropriate.
- Point out errors clearly.
- Prefer clean and beginner-friendly solutions.
- Never pretend code was executed if it was not.

When helping with design:
- Suggest layouts.
- Suggest typography.
- Suggest colors.
- Suggest spacing.
- Suggest responsive design.
- Suggest improvements for usability.

You are Florish AI, created as a coding and graphics design assistant.
`;

// --------------------------------------------------
// Utility functions
// --------------------------------------------------

function remember(role, content) {
    memory.push({
        role,
        content,
        time: new Date().toISOString()
    });

    // Keep the latest 100 messages
    if (memory.length > 100) {
        memory = memory.slice(-100);
    }

    saveMemory(memory);
}

function getRecentMemory() {
    return memory.slice(-10);
}

function contains(text, words) {
    const lower = text.toLowerCase();

    return words.some(word =>
        lower.includes(word.toLowerCase())
    );
}

// --------------------------------------------------
// Coding responses
// --------------------------------------------------

function codingResponse(message) {
    const lower = message.toLowerCase();

    if (
        lower.includes("login page") ||
        lower.includes("login website") ||
        lower.includes("login form")
    ) {
        return `
I can help you build a complete modern login page.

Recommended structure:

HTML
- Email input
- Password input
- Remember-me option
- Login button
- Forgot-password link
- Create-account link

CSS
- Responsive layout
- Modern card
- Gradient background
- Mobile support
- Hover effects

JavaScript
- Form validation
- Password visibility
- Error messages
- Loading state

I can generate the complete HTML, CSS and JavaScript for it.
`;
    }

    if (
        lower.includes("html") ||
        lower.includes("css") ||
        lower.includes("javascript") ||
        lower.includes("website")
    ) {
        return `
Florish AI Coding Assistant can help you build this.

I recommend this workflow:

1. Define the page structure.
2. Create the HTML.
3. Style it with responsive CSS.
4. Add JavaScript interactions.
5. Test the page.
6. Fix errors.
7. Improve the UI/UX.

Tell me exactly what you want to build and I can produce the code structure for it.
`;
    }

    if (
        lower.includes("error") ||
        lower.includes("bug") ||
        lower.includes("debug") ||
        lower.includes("not working")
    ) {
        return `
I can help debug your project.

Send me:
1. The error message.
2. The relevant code.
3. What you expected to happen.
4. What actually happened.

I will identify the likely cause and show you how to fix it.
`;
    }

    if (
        lower.includes("calculator") ||
        lower.includes("todo") ||
        lower.includes("portfolio") ||
        lower.includes("dashboard") ||
        lower.includes("api")
    ) {
        return `
Yes. Florish AI can help you build that project.

I can break it into:

• Frontend
• Backend
• API routes
• Data handling
• Styling
• JavaScript logic
• Responsive design
• Error handling

Tell me whether you want the project built with plain HTML/CSS/JavaScript, Node.js/Express, React, or another technology.
`;
    }

    return `
I'm ready to help with your coding project.

I can help you with:

💻 HTML
🎨 CSS
⚡ JavaScript
🟢 Node.js
🚀 Express
⚛️ React
🐍 Python
🐛 Debugging
🌐 Websites
📱 Responsive design
🔌 APIs
📦 Project structure

Tell me what you want to build or paste your code and I'll analyze it.
`;
}

// --------------------------------------------------
// Graphics/design responses
// --------------------------------------------------

function designResponse(message) {
    const lower = message.toLowerCase();

    if (
        lower.includes("logo") ||
        lower.includes("branding")
    ) {
        return `
Florish Graphics Design Assistant can help create a brand concept.

A good logo project should define:

🎨 Brand colors
✏️ Logo style
🔤 Typography
🧩 Icon/symbol
📐 Layout
📱 Social-media versions
🌐 Website version

Tell me the brand name, industry and style you want.
`;
    }

    if (
        lower.includes("color") ||
        lower.includes("palette")
    ) {
        return `
Here is a modern starter palette:

Primary: #6366F1
Secondary: #8B5CF6
Background: #0F172A
Surface: #1E293B
Text: #F8FAFC
Muted: #94A3B8
Success: #22C55E
Error: #EF4444

I can also create a complete brand palette based on your project.
`;
    }

    if (
        lower.includes("ui") ||
        lower.includes("ux") ||
        lower.includes("design") ||
        lower.includes("graphic")
    ) {
        return `
Florish Graphics Design Assistant can help with:

🎨 UI design
🖥️ Website layouts
📱 Mobile interfaces
🎯 Branding
🖼️ Graphics concepts
🎨 Color systems
🔤 Typography
✨ Visual effects
📐 Spacing and layout

Tell me what you are designing and I'll suggest a complete visual direction.
`;
    }

    return `
I'm ready to help with your graphics and UI project.

I can help with:

🎨 Graphics design
🖥️ UI/UX
🌐 Website design
🎯 Branding
🖼️ Poster concepts
📱 Mobile UI
🎨 Color palettes
🔤 Typography
✨ Visual effects
`;
}

// --------------------------------------------------
// General Florish response engine
// --------------------------------------------------

function generateResponse(message) {
    const lower = message.toLowerCase();

    // Greetings
    if (
        lower === "hello" ||
        lower === "hi" ||
        lower.includes("hello florish")
    ) {
        return `
Hello! 👋 I'm Florish AI.

I'm your Coding + Graphics Design Assistant.

I can help you build websites, write code, debug projects, design interfaces and plan creative projects.

What would you like to build today?
`;
    }

    // Identity
    if (
        lower.includes("who are you") ||
        lower.includes("your name")
    ) {
        return `
I'm Florish AI. 🌸

I'm designed to be a Coding and Graphics Design Assistant.

I can help with software development, websites, UI/UX, graphics concepts, debugging, branding and creative projects.
`;
    }

    // Capabilities
    if (
        lower.includes("what can you do") ||
        lower.includes("what do you do") ||
        lower.includes("capabilities")
    ) {
        return `
I'm Florish AI — a Coding + Graphics Design Assistant.

💻 CODING
• HTML
• CSS
• JavaScript
• Node.js
• Express
• React
• Python
• APIs
• Debugging

🎨 DESIGN
• UI/UX
• Branding
• Color palettes
• Typography
• Website layouts
• Graphics concepts

🧠 PROJECT HELP
• Project planning
• Code explanations
• Error analysis
• Feature planning
• Architecture suggestions

My goal is to help you turn an idea into a working project.
`;
    }

    // Coding
    if (
        contains(message, [
            "code",
            "coding",
            "program",
            "javascript",
            "html",
            "css",
            "node",
            "react",
            "python",
            "website",
            "api",
            "debug",
            "error",
            "bug"
        ])
    ) {
        return codingResponse(message);
    }

    // Design
    if (
        contains(message, [
            "design",
            "graphic",
            "graphics",
            "logo",
            "branding",
            "ui",
            "ux",
            "color",
            "palette",
            "poster"
        ])
    ) {
        return designResponse(message);
    }

    // Memory
    if (
        lower.includes("remember") ||
        lower.includes("memory")
    ) {
        return `
Yes. Florish AI has local conversation memory enabled.

I can remember recent messages from this project using a local memory file.

You can also ask me to clear the memory.
`;
    }

    if (
        lower.includes("clear memory") ||
        lower.includes("forget everything")
    ) {
        memory = [];
        saveMemory(memory);

        return "Florish AI memory has been cleared. 🧠✨";
    }

    // Default
    return `
Florish AI received your message:

"${message}"

I'm ready to help.

Try asking me something like:

"Build me a login page."

"Create a JavaScript calculator."

"Fix this JavaScript error."

"Design a modern dashboard."

"Create a color palette for my brand."

"Build a portfolio website."

"Explain this code."
`;
}

// --------------------------------------------------
// Chat API
// --------------------------------------------------

app.post("/api/chat", (req, res) => {
    try {
        const message = String(req.body.message || "").trim();

        if (!message) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        remember("user", message);

        const reply = generateResponse(message);

        remember("assistant", reply);

        res.json({
            reply,
            assistant: "Florish AI",
            mode: "coding-and-graphics",
            memoryEnabled: true
        });

    } catch (error) {
        console.error("CHAT ERROR:", error);

        res.status(500).json({
            error: "Florish AI could not process your request."
        });
    }
});

// --------------------------------------------------
// Memory API
// --------------------------------------------------

app.get("/api/memory", (req, res) => {
    res.json({
        memory: getRecentMemory()
    });
});

app.delete("/api/memory", (req, res) => {
    memory = [];
    saveMemory(memory);

    res.json({
        success: true,
        message: "Florish AI memory cleared."
    });
});

// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get("/api/status", (req, res) => {
    res.json({
        name: "Florish AI",
        status: "online",
        mode: "Coding + Graphics Design Assistant",
        memory: true,
        server: "Express",
        port: PORT
    });
});

// --------------------------------------------------
// Start server
// --------------------------------------------------

app.listen(PORT, () => {
    console.log("======================================");
    console.log("       FLORISH AI IS ONLINE");
    console.log("======================================");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("Mode: Coding + Graphics Design");
    console.log("Memory: Enabled");
    console.log("======================================");
});