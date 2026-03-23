import mongoose, { Schema, Document } from "mongoose";

export interface IProgress extends Document {
  userId: string;
  problemId: string;
  solved: boolean;
}

const ProgressSchema: Schema = new Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem"
  },

  solved: {
    type: Boolean,
    default: false
  }

});

export default mongoose.model<IProgress>("Progress", ProgressSchema);