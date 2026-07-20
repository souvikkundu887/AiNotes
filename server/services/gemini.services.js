const Gemini_URl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent"


export const geneateGeminiResponse = async (prompt) => {
    try {
        const response = await fetch(`${Gemini_URl}?key=${process.env.GEMINI_API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
            , body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: prompt }
                        ]
                    }
                ]
            })
        })

        if (!response.ok) {
            const err = await response.text();
            throw new Error(`Gemini API error: ${err}`);
        } 

        const data = await response.json();
        const text = data.candidates[0]?.content?.parts[0]?.text;
        if (!text) {
            throw new Error(" No text content in response");
        }
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanText);
    } catch (err) {
        console.error("Error generating Gemini response:", err);
        throw err;
    }
}