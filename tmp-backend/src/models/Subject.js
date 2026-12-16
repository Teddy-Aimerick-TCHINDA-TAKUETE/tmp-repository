import mongoose from "mongoose";

export class Subject {

    constructor(id, code, title, hours, description, teacherId, teacher) {

        this.id = id;
        this.code = code;
        this.title = title;
        this.hours = hours;
        this.description = description;
        this.teacherId = teacherId;
        this.teacher = teacher;
    }
}

const subjectSchema = new mongoose.Schema({
    code: { type: String, unique: true, required: true, },
    title: String,
    hours: Number,
    description: String,
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }, // reference vers un document Teacher
}, { timestamps: true }); // createdAt et updatedAt geres automatiquement

export default mongoose.model("Subject", subjectSchema);