import User from "../models/user.model.js"
import { buildPrompt } from "../utils/promptBuilder.js";
import { geneateGeminiResponse } from "../services/gemini.services.js";
import Notes from "../models/notes.model.js";
export const generateNotes = async (req, res) => {
    try {
        const { topic, classLevel, examType, revisionMode = false, includeDiagram = false, includeChart = false } = req.body;
        if (!topic) {
            return res.status(400).json({ message: "Topic is required" });
        }
        console.log(req.userId)
        const user = await User.findById(req.userId)
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.credits <= 10) {
            user.isCreditAvailable = false;
            await user.save();
            return res.status(403).json({ message: "Not enough credits to generate notes" });
        }

        const prompt = buildPrompt({ topic, classLevel, examType, revisionMode, includeDiagram, includeChart })
        const aiRsponse = await geneateGeminiResponse(prompt)
        const notes = await Notes.create({
            user: req.userId,
            topic,
            classLevel,
            examType,
            revisionMode,
            includeDiagram,
            includeChart,
            content: aiRsponse
        })
        user.credits -= 10;

        if (user.credits <= 10)
            user.isCreditAvailable = false;

        if (!Array.isArray(user.notes)) user.notes = []

        user.notes.push(notes._id);
        await user.save();

        res.status(201).json({
            message: "Notes generated successfully",
            data: aiRsponse,
            notesId: notes._id,
            remainingCredits: user.credits
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error generating notes" });
    }
}

export const deleteNote = async (req, res) => {
    try {
        const userId = req.userId
        const noteId = req.params.id

        await User.findByIdAndUpdate(userId, {
            $pull: {
                notes: noteId
            }
        }, { new: true })

        await Notes.findByIdAndDelete(noteId)
        const notes = await Notes.find({ user: userId }).select("topic classLevel examType revisionMode includeDiagram includeChart createdAt").sort(
            { createdAt: -1 }
        )
        return res.status(200).json(notes);
    } catch (err) {
        return res.status(500).json({
            message:"error in deleting note."
        })
    }
}