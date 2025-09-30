import mongoose from "mongoose";

const careerAdviceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    tenthMarks: { type: Number },
    twelfthMarks: { type: Number },
    tenthEnglish: { type: Number },
    tenthScienceTech: { type: Number },
    tenthMathematics: { type: Number },
    tenthSocialScience: { type: Number },
    twelfthEnglish: { type: Number },
    twelfthPhysics: { type: Number },
    twelfthChemistry: { type: Number },
    twelfthMathematics: { type: Number },
    logicalScore: { type: Number },
    quantitativeScore: { type: Number },
    opennessScore: { type: Number },
    emotionalStabilityScore: { type: Number },
    extraCurricularActivities: { type: String },
    geminiResponse: {
      recommendedCareers: [String],
      poll: Object,
      chartsData: {
        bar: Object,
        pie: Object,
      },
    },
  },
  { timestamps: true }
);

const CareerAdvice = mongoose.model("CareerAdvice", careerAdviceSchema);

export default CareerAdvice;
