import mongoose from "mongoose";

export class Message {

    constructor(id, title, content, createdAt) {

        this.id = id;
        this.title = title;
        this.content = content;
        this.createdAt = createdAt;
    }
}

const messageSchema = new mongoose.Schema({
    title: { type: String, required: true, },
    content: String,
}, { timestamps: true }); // createdAt et updatedAt geres automatiquement

export default mongoose.model("Message", messageSchema);