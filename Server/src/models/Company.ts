import mongoose, { Schema, Document } from "mongoose";

export interface ICompany extends Document {
  name: string;
  type: string;
  questions: number;
}

const CompanySchema: Schema = new Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  questions: {
    type: Number,
    required: true
  }
});

export default mongoose.model<ICompany>("Company", CompanySchema);