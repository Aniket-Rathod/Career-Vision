import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    mobile: {
      type: Number,
      required: true,
    },
    stud: {
      type: Array,
      default: [],
    },
    certificate10: { type: String },
    certificate12: { type: String },
    extraCurricularActivities: { type: String },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("User", StudentSchema);

export default Student;
