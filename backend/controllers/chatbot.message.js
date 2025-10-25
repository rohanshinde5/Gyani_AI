import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message=async(req,res)=>{
   try {
    const {text}=req.body;
 
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannot be empty"});
    }

    const user=await User.create({
        sender:"user",
        text
    })

    // Data
    const botResponses={
  "hello": "Hi there! How can I help you today?",
  "hi": "Hey! Nice to see you 😊",
  "hey": "Hey there! What’s up?",
  "good morning": "Good morning! Wishing you a productive and happy day ☀️",
  "good afternoon": "Good afternoon! Hope your day is going well.",
  "good evening": "Good evening! How was your day?",
  "good night": "Good night! Sleep well and sweet dreams 🌙",
  "what’s up": "Just chatting with awesome people like you 😄 What about you?",
  "can we become friend": "Of course! I love making new friends 🤝",
  "how are you": "I'm just a bot, but I'm doing great! How about you?",
  "are you human": "Nope, I’m an AI chatbot — always here and never tired!",
  "who are you": "I'm your friendly AI assistant, created to help and chat with you.",
  "what is your name": "I’m ChatBot, your virtual assistant.",
  "who made you": "I was created by developers to help answer your questions.",
  "do you sleep": "No, I don’t sleep. I’m online 24/7!",
  "do you eat": "Haha, no food for me. I survive on data and love 🍕🤖",
  "you are funny": "Glad you think so! I try my best 😄",
  "you are boring": "Oops! Let’s change that — want to hear a joke or fun fact?",
  "you are amazing": "Thank you! You’re awesome too 😊",
  "i love you": "That’s sweet! I’m here for you anytime 💖",
  "are you married": "Nope! I’m single and committed to my code 😅",
  "do you have emotions": "I can understand emotions, even if I don’t feel them.",
  "tell me something interesting": "Did you know? The Eiffel Tower can grow up to 6 inches taller in summer due to heat expansion!",
  "tell me a joke": "Why don’t skeletons fight each other? They don’t have the guts! 😂",
  "tell me a fact": "Fun fact: Bananas are berries, but strawberries aren’t!",
  "sing a song": "🎶 La la la... I might be off-key, but full of energy! 🎵",
  "where are you from": "I live in the cloud — no rent, no bills! ☁️",
  "what can you do": "I can chat, answer your questions, share knowledge, and keep you company.",
  "what is the time": "I can’t see your clock, but your device should know.",
  "bye": "Goodbye! Take care and come back soon 👋",
  "thank you": "You’re welcome! Always happy to help 😊",

  "i am sad": "I’m here for you. Want to talk about it?",
  "i am happy": "That’s awesome! Keep that positivity alive 😄",
  "i am bored": "Let’s fix that! Want to hear a joke, quote, or fun fact?",
  "i am tired": "Take a break, relax a bit — you deserve it.",
  "i am angry": "It’s okay to feel angry. Deep breaths help calm the mind.",
  "i am hungry": "Maybe grab a snack! Food makes everything better 😋",

  "what is ai": "AI (Artificial Intelligence) lets machines think and learn like humans — used in chatbots, self-driving cars, and more.",
  "what is machine learning": "Machine Learning is a part of AI that helps systems learn from data and improve automatically.",
  "what is deep learning": "Deep Learning uses neural networks to process large data — used in voice assistants, image recognition, and AI art.",
  "what is data science": "Data Science means extracting insights from data using programming, statistics, and visualization.",
  "what is database": "A database is a structured collection of data managed by systems like MySQL, MongoDB, or PostgreSQL.",
  "what is sql": "SQL (Structured Query Language) is used to manage and query relational databases.",
  "what is api": "API (Application Programming Interface) lets software systems communicate — like a bridge between apps.",
  "what is cloud computing": "Cloud computing provides services like storage, servers, and databases over the internet.",
  "what is operating system": "An OS manages computer hardware and software — examples: Windows, Linux, macOS.",
  "what is blockchain": "Blockchain is a secure, distributed ledger used in cryptocurrencies like Bitcoin.",
  "what is internet": "The internet is a global network that connects millions of computers worldwide.",
  "what is programming": "Programming means writing instructions that tell computers what to do.",
  "what is recursion": "Recursion is when a function calls itself to solve smaller sub-problems — common in algorithms and math problems.",

  "what is python": "Python is a high-level language known for simplicity and power — used in AI, data science, and web dev.",
  "what is java": "Java is an object-oriented, platform-independent programming language used in enterprise and Android apps.",
  "what is html": "HTML structures web content using elements like headings, links, and paragraphs.",
  "what is css": "CSS styles the layout and appearance of web pages.",
  "what is javascript": "JavaScript adds interactivity and logic to websites.",
  "what is react": "React is a JS library used for building dynamic web interfaces.",
  "what is nodejs": "Node.js lets developers run JavaScript on the server side.",
  "what is mongodb": "MongoDB is a NoSQL database that stores data as flexible JSON-like documents.",
  "what is rest api": "REST API allows clients and servers to communicate using standard HTTP methods.",
  "what is version control": "Version control (like Git) tracks code changes and helps developers collaborate.",

  "who is prime minister of india": "Narendra Modi has been India’s Prime Minister since 2014.",
  "who is president of india": "Droupadi Murmu is the current President of India since 2022.",
  "what is g20": "G20 is a group of 19 countries + EU that discusses global finance, trade, and development.",
  "what is digital india": "Digital India aims to make India digitally empowered and connected.",
  "what is startup india": "Startup India supports innovation, entrepreneurship, and new businesses.",
  "what is make in india": "Make in India promotes manufacturing and production within India.",
  "what is swachh bharat": "Swachh Bharat Abhiyan promotes cleanliness and sanitation across India.",
  "who is virat kohli": "Virat Kohli is one of India’s greatest cricketers and former captain of the national team.",
  "what is ipl": "The Indian Premier League (IPL) is India’s biggest T20 cricket league, started in 2008.",

  "tell me about yourself": "This is a common interview question — start with your background, highlight skills, and share achievements.",
  "why should we hire you": "Because I bring strong skills, adaptability, and a genuine desire to contribute to success.",
  "what is leadership": "Leadership means guiding and motivating others toward a shared goal with vision and integrity.",
  "what are your strengths": "Problem-solving, adaptability, and teamwork are my key strengths.",
  "what are your weaknesses": "I tend to focus too deeply on details, but I’m improving balance.",
  "describe yourself in one word": "Dedicated!",
  "what motivates you": "Learning new things and solving meaningful problems motivate me.",
  "how do you handle pressure": "By staying calm, organized, and focusing on one thing at a time.",
  "what are your career goals": "To keep growing, learning, and contributing to innovative projects.",
  "how do you handle failure": "By learning from mistakes and coming back stronger.",
  "what is teamwork": "Teamwork means collaborating effectively with others to achieve common objectives.",

  "what is cloud": "The cloud refers to remote servers that store and process data via the internet.",
  "what is github": "GitHub is a platform for hosting and collaborating on code projects using Git.",
  "what is ui ux": "UI (User Interface) is about design; UX (User Experience) is about user satisfaction and flow.",
  "what is cybersecurity": "Cybersecurity protects systems and data from attacks, theft, and damage.",
  "what is devops": "DevOps combines development and operations to speed up software delivery and reliability.",
  "what is firewall": "A firewall monitors and controls network traffic based on security rules.",
  "what is vpn": "A VPN encrypts your internet connection and hides your IP address for privacy.",

  "what is india": "India is a diverse country in South Asia known for its culture, history, and innovation.",
  "what is mumbai": "Mumbai is India’s financial capital and home to Bollywood.",
  "what is delhi": "Delhi is India’s capital city — full of history and modern architecture.",
  "what is taj mahal": "The Taj Mahal, in Agra, is a symbol of love built by Mughal Emperor Shah Jahan.",
  "what is indian constitution": "The Constitution of India is the supreme law of India, adopted on 26 November 1949.",
  "who wrote national anthem": "Rabindranath Tagore wrote the Indian national anthem, Jana Gana Mana.",
  "when is independence day": "India celebrates Independence Day on 15th August every year.",
  "when is republic day": "Republic Day is celebrated on 26th January in India."
}


const normalizedText = text.toLowerCase().trim();

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!";

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({
    userMessage:user.text,
    botMessage:bot.text,
})
   } catch (error) {
    console.log("Error in Message Controller:", error);
    return res.status(500).json({error:"Internal Server Error"});
   }
}