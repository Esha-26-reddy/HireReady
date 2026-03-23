import mongoose, { Schema, Document } from "mongoose";

export interface IProblem extends Document {
  title: string;
  difficulty: string;
  link: string;
  topic: string;
  subtopic: string;
  company: string;
}

const ProblemSchema: Schema = new Schema({

  title: String,

  difficulty: String,

  link: String,

  topic: String,

  subtopic: String,

  company: String

});

export default mongoose.model<IProblem>("Problem", ProblemSchema);