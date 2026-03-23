import mongoose, { Schema, Document } from "mongoose";

export interface ITopic extends Document {
  name: string;
  difficulty: string;
  totalQuestions: number;
}

const TopicSchema: Schema = new Schema({
  name: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  }
});

export default mongoose.model<ITopic>("Topic", TopicSchema);