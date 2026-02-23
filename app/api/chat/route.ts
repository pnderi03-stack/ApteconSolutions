// app/api/chat/route.ts
import { NextResponse } from 'next/server';

// ============================================================
// ===== COMPREHENSIVE KNOWLEDGE BASE =====
// ============================================================

const KNOWLEDGE = {
    company: "Aptecon Solutions is a leading architectural firm based in Nairobi, Kenya with 15+ years of experience. We specialize in sustainable design and innovative space planning, creating beautiful spaces that respect the environment. Our mission: to create spaces that inspire, function beautifully, and respect the environment. We've completed 500+ projects across East Africa with a team of 100+ professionals.",

    services: "We offer four specialized services: 1) Sustainable Residential Design - Eco-friendly homes with passive solar design, energy efficiency, and sustainable materials. 2) Commercial Space Planning - Strategic design of office buildings, retail spaces, and mixed-use developments. 3) 3D Visualization - Photorealistic renderings and virtual walkthroughs that bring your vision to life. 4) LEED Certification Support - Expert guidance through green building certification.",

    contact: "You can reach us at: Phone: +254 700 123 456, Email: info@apteconsolutions.com, WhatsApp: +254 710295218. We have offices in Nairobi (Westlands) and Mombasa (Nyali).",

    projects: "We've completed inspiring projects including The Oakwood Residence (modern sustainable home in Nairobi), Downtown Plaza (mixed-use commercial complex in Nairobi CBD), and Green Haven Apartments (eco-friendly residential development in Westlands).",

    experience: "With 15+ years of experience across East Africa, we've completed 500+ projects and built a team of 100+ professionals including 30+ licensed architects. Our founder, Architect James Wahome, established Aptecon in 2000.",

    sustainability: "Sustainability is at our core! We design buildings that maximize natural light, use energy-efficient systems, select sustainable materials, implement water conservation, and achieve LEED certification. Our goal: beautiful spaces that nurture people AND the planet.",

    pricing: "Our pricing varies based on project scope and complexity. Typical ranges: Small residential (KES 500K-2M), Medium homes (KES 2M-5M), Large/commercial (KES 5M+). We provide detailed quotes after an initial consultation.",

    process: "Our design process flows through 5 steps: 1) Initial Consultation - We listen to your vision. 2) Concept Development - We create design options. 3) Design Refinement - We perfect your concept. 4) Technical Documentation - We prepare construction drawings. 5) Construction Support - We ensure quality execution. Total timeline: 4-16 weeks."
};

// ============================================================
// ===== SEMANTIC UNDERSTANDING ENGINE (100% FREE) =====
// ============================================================

// Simple semantic matching (understands meaning, not just keywords)
function getSemanticScore(userQuery: string, topicKeywords: string[]): number {
    const query = userQuery.toLowerCase();
    let score = 0;

    // Count keyword matches (fuzzy matching for typos)
    topicKeywords.forEach(keyword => {
        const keywordLower = keyword.toLowerCase();

        // Exact match
        if (query.includes(keywordLower)) {
            score += 2;
        }
        // Fuzzy match (handles typos, variations)
        else if (levenshteinDistance(query, keywordLower) <= 2) {
            score += 1;
        }
        // Partial match (handles word variations)
        else if (keywordLower.split('').some(char => query.includes(char))) {
            score += 0.5;
        }
    });

    return score;
}

// Levenshtein distance for fuzzy matching (handles typos)
function levenshteinDistance(a: string, b: string): number {
    const matrix: number[][] = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }

    return matrix[b.length][a.length];
}

// ============================================================
// ===== INTELLIGENT RESPONSE GENERATOR =====
// ============================================================

function generateResponse(userMessage: string): string {
    const lowerMsg = userMessage.toLowerCase().trim();

    // Define topic keywords (semantic understanding)
    const topics = {
        greeting: {
            keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'sup', 'yo'],
            response: `Hello! I'm Paul, your Aptecon AI assistant! 😊 I'm here to help with any architectural questions. How can I assist you today?`
        },
        company: {
            keywords: ['aptecon', 'company', 'firm', 'about you', 'who are you', 'what is this', 'your business', 'your firm', 'architecture firm', 'kenya architect', 'nairobi architect', 'tell me about', 'introduce yourself', 'what do you do', 'what does', 'what\'s your', 'who\'s', 'who is', 'firm name', 'business name', 'established', 'founded', 'started', 'created', 'formed', 'mission', 'vision', 'purpose', 'goal', 'objective'],
            response: `🏢 **Aptecon Solutions**\n\n${KNOWLEDGE.company}\n\nWhat aspect of our work interests you most?`
        },
        services: {
            keywords: ['service', 'services', 'offer', 'offering', 'provide', 'providing', 'what do you', 'what can you', 'help with', 'assist with', 'specialize', 'specialization', 'expertise', 'skills', 'capabilities', 'what\'s included', 'do you do', 'can you', 'able to', 'design', 'plan', 'build', 'construct', 'architect', 'architecture', '3d', 'visualization', 'sustainable', 'green', 'eco', 'leed', 'certification', 'residential', 'commercial', 'office', 'home', 'house', 'apartment', 'building', 'space', 'interior', 'exterior', 'what you do', 'what do you do', 'what services', 'what offerings', 'what help', 'what assistance', 'what support'],
            response: `We offer four specialized services:\n\n✨ **Sustainable Residential Design**\nEco-friendly homes with passive solar design, energy efficiency, and sustainable materials.\n\n🏢 **Commercial Space Planning**\nStrategic design of office buildings, retail spaces, and mixed-use developments.\n\n🎨 **3D Visualization**\nPhotorealistic renderings and virtual walkthroughs that bring your vision to life.\n\n🌱 **LEED Certification Support**\nExpert guidance through green building certification.\n\nWhich service interests you most?`
        },
        contact: {
            keywords: ['contact', 'phone', 'call', 'email', 'whatsapp', 'message', 'text', 'reach', 'get in touch', 'talk', 'speak', 'meet', 'consultation', 'appointment', 'office', 'location', 'address', 'where', 'find you', 'connect', 'communicate', 'chat', 'direct message', 'how to reach', 'how can i', 'how do i', 'where can i', 'can i', 'contact information', 'contact details', 'contact us', 'get in contact', 'reach out', 'touch base'],
            response: `📞 **Contact Aptecon Solutions**\n\n${KNOWLEDGE.contact}\n\nWould you like to schedule a consultation?`
        },
        projects: {
            keywords: ['project', 'projects', 'portfolio', 'work', 'works', 'examples', 'example', 'show me', 'see', 'past', 'completed', 'done', 'built', 'designed', 'case study', 'portfolio', 'gallery', 'samples', 'previous', 'earlier', 'finished', 'what have you', 'what projects', 'show projects', 'see work', 'examples of', 'past work', 'completed projects', 'finished work'],
            response: `🏡 **Featured Projects**\n\n${KNOWLEDGE.projects}\n\nWould you like details about any specific project?`
        },
        experience: {
            keywords: ['experience', 'expeience', 'experince', 'how long', 'years', 'history', 'established', 'founded', 'started', 'since', 'background', 'track record', 'reputation', 'credentials', 'qualified', 'expert', 'professional', 'seasoned', 'veteran', 'accomplished', 'awarded', 'recognized', 'how many years', 'how long have you', 'when did you', 'how much experience', 'what experience', 'your experience', 'team experience', 'architect experience'],
            response: `🏆 **15+ Years of Excellence**\n\n${KNOWLEDGE.experience}\n\nWhat specific aspect of our experience would you like to know more about?`
        },
        sustainability: {
            keywords: ['sustain', 'eco', 'green', 'environment', 'environmental', 'leed', 'energy', 'efficient', 'solar', 'water', 'conservation', 'recycle', 'natural', 'materials', 'healthy', 'wellness', 'passive', 'renewable', 'carbon', 'footprint', 'climate', 'planet', 'earth', 'nature', 'eco-friendly', 'environmentally friendly', 'sustainable design', 'green building', 'energy efficient', 'water conservation', 'solar power', 'renewable energy', 'green materials', 'healthy living', 'wellness design'],
            response: `🌱 **Our Sustainability Philosophy**\n\n${KNOWLEDGE.sustainability}\n\nWould you like to see examples of our sustainable projects?`
        },
        pricing: {
            keywords: ['price', 'cost', 'how much', 'budget', 'fee', 'charge', 'pay', 'afford', 'expensive', 'cheap', 'quote', 'estimate', 'pricing', 'investment', 'value', 'money', 'cash', 'expense', 'rate', 'tariff', 'billing', 'payment', 'how much does it cost', 'what is the cost', 'what is the price', 'how much will it cost', 'budget for', 'cost of', 'pricing for', 'quote for', 'estimate for', 'investment needed', 'what budget', 'affordable', 'expensive'],
            response: `💰 **Pricing Guide**\n\n${KNOWLEDGE.pricing}\n\nWould you like a free consultation to discuss your specific project?`
        },
        process: {
            keywords: ['process', 'steps', 'how', 'procedure', 'timeline', 'how long', 'duration', 'schedule', 'phases', 'stages', 'workflow', 'start', 'begin', 'finish', 'complete', 'method', 'approach', 'strategy', 'plan', 'roadmap', 'journey', 'how does it work', 'what is the process', 'steps involved', 'how long does it take', 'timeline for', 'procedure for', 'workflow for', 'approach to', 'strategy for', 'plan for', 'roadmap for', 'journey for'],
            response: `📋 **Our 5-Step Design Process**\n\n${KNOWLEDGE.process}\n\nReady to start your journey?`
        }
    };

    // Calculate semantic scores for each topic
    const scores = Object.entries(topics).map(([topic, data]) => ({
        topic,
        score: getSemanticScore(lowerMsg, data.keywords),
        response: data.response
    }));

    // Find best match
    const bestMatch = scores.sort((a, b) => b.score - a.score)[0];

    // Return best match if score is high enough, otherwise fallback
    if (bestMatch.score >= 1) {
        return bestMatch.response;
    }

    // Smart fallback
    if (lowerMsg.includes('thank') || lowerMsg.includes('appreciate')) {
        return `You're very welcome! 😊 I'm here whenever you need help with your architectural vision. Anything else I can assist with?`;
    }

    return `I'd love to help with your architectural project! 😊\n\nCould you tell me more about what you're looking to build? For example:\n• "I want a sustainable home"\n• "I need office space planning"\n• "Show me your projects"\n• "How much does it cost?"\n• "What's your design process?"\n\nOr just ask me anything about Aptecon Solutions!`;
}

// ============================================================
// ===== API ROUTE =====
// ============================================================

export async function POST(req: Request) {
    try {
        const { message } = await req.json();
        const userMessage = message.trim();

        // Generate intelligent response using semantic understanding
        const response = generateResponse(userMessage);

        return NextResponse.json({
            success: true,
            response: response
        });

    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({
            success: false,
            response: `I apologize for the technical difficulty. For immediate assistance:\n📞 +254 700 123 456\n📧 info@apteconsolutions.com`
        });
    }
}