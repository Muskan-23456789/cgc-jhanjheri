import { NextResponse } from 'next/server';
import { CHATBOT_DATA } from '@/lib/chatbot-data';

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        if (!message) {
            return NextResponse.json({ response: "Kuch boliye toh sahi!  / Say something! " });
        }

        const normalizedMessage = message.toLowerCase().trim();
        const numberMatch = normalizedMessage.match(/\d+/);
        if (numberMatch) {
            const amount = parseInt(numberMatch[0]);
            if (amount > 100 && amount < 100000) {

                const isJustNumber = /^\d+$/.test(normalizedMessage);
                const budgetIntent = CHATBOT_DATA.find(d => d.intent === 'room_budget');

                if (budgetIntent) {
                    if (normalizedMessage.includes('hazar') || normalizedMessage.includes('ka') || normalizedMessage.includes('chahiye')) {
                        return NextResponse.json({ response: budgetIntent.responses.hi });
                    }
                    return NextResponse.json({ response: budgetIntent.responses.en });
                }
            }
        }

        let bestMatch = {
            intent: 'fallback',
            response: "I didn't get that. Could you simplify?\nOptions: Rent, Location, Rules, Contact.",
            score: 0
        };

        CHATBOT_DATA.forEach((data) => {
            data.phrases.forEach((phraseObj) => {
                const phrase = phraseObj.text;
                const normalizedPhrase = phrase.toLowerCase();
                let score = 0;
                if (normalizedMessage === normalizedPhrase) score += 50;
                if (normalizedMessage.length > 3 && normalizedPhrase.includes(normalizedMessage)) score += 10;
                if (normalizedMessage.includes(normalizedPhrase)) score += 10;
                const messageWords = normalizedMessage.split(/[\s,?.-]+/);
                const phraseWords = normalizedPhrase.split(/[\s,?.-]+/);
                const STOPWORDS = ['ka', 'ki', 'ke', 'se', 'me', 'mein', 'ko', 'aur', 'hai', 'h', 'ho', 'tha', 'the', 'kya', 'kaise', 'kab', 'kyon', 'is', 'are', 'am', 'was', 'were', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'kaun'];

                const intersection = messageWords.filter((word: string) => {
                    if (word.length < 3 || STOPWORDS.includes(word)) return false;
                    if (phraseWords.includes(word)) return true;
                    return phraseWords.some(pw => {
                        if (pw.length < 4 || STOPWORDS.includes(pw)) return false;
                        return (pw.includes(word) || word.includes(pw)) && Math.abs(pw.length - word.length) <= 2;
                    });
                });
                score += intersection.length * 10;

                if (score > bestMatch.score) {
                    bestMatch = {
                        intent: data.intent,
                        // @ts-ignore - Dynamic key access based on language of matched phrase
                        response: data.responses[phraseObj.lang] || data.responses.en,
                        score: score
                    };
                }
            });
        });
        if (bestMatch.score < 5) {
            const isHindi = normalizedMessage.match(/\b(hai|kya|kaise|milega|chahiye|kitna|kaun|kaha)\b/);
            if (isHindi) {
                bestMatch.response = "Maaf kijiye, main samajh nahi paaya. Kripya room, rent ya location ke baare mein puchein.";
            } else {
                bestMatch.response = "I didn't quite catch that. Please ask about Room details, Rent, or Location.";
            }
        }
        console.log(`User: "${message}" -> Intent: ${bestMatch.intent} (Score: ${bestMatch.score})`);
        return NextResponse.json({ response: bestMatch.response });
    } 
    catch (error) {
        console.error('Chatbot Error:', error);
        return NextResponse.json({ response: "Technical issue. Please try again." }, { status: 500 });
    }
}
