import mongoose from "mongoose";

const aptitudeQuestionSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  question: {
    type: String,
    required: true
  },
  options: {
    type: [String],
    required: true
  },
  answer: {
    type: Number,
    required: true
  }
});

export default mongoose.model("AptitudeQuestion", aptitudeQuestionSchema);