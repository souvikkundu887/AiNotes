
import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true

    },
    topic: {
        type: String,
        require: true,
    },
    classLevel: String,

    examType: String,

    revisionMode: {
        type: Boolean,
        default: false
    },

    includeDiagram: Boolean,

    includeChart: Boolean,
    content: {
        type: mongoose.Schema.Types.Mixed,//Ai response can be string or object so we use mixed
        required: true
    }
}, { timestamps: true })

const Notes = mongoose.model("Notes", notesSchema)

export default Notes