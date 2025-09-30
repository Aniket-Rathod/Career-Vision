import CareerAdvice from "../models/careerAdviceModel.js";
import { getCareerAdvice } from "../services/geminiService.js";
import catchAsyncError from "../utils/catchAsyncError.js";

export const adviseCareerPath = catchAsyncError(async (req, res, next) => {
  const {
    tenthMarks,
    twelfthMarks,
    tenthEnglish,
    tenthScienceTech,
    tenthMathematics,
    tenthSocialScience,
    twelfthEnglish,
    twelfthPhysics,
    twelfthChemistry,
    twelfthMathematics,
    logicalScore,
    quantitativeScore,
    opennessScore,
    emotionalStabilityScore,
    extraCurricularActivities,
  } = req.body;

  let certificate10 = null;
  let certificate12 = null;
  if (req.files && req.files.certificate10) {
    certificate10 = req.files.certificate10[0].filename;
  }
  if (req.files && req.files.certificate12) {
    certificate12 = req.files.certificate12[0].filename;
  }

  const geminiData = {
    tenthMarks,
    twelfthMarks,
    tenthEnglish,
    tenthScienceTech,
    tenthMathematics,
    tenthSocialScience,
    twelfthEnglish,
    twelfthPhysics,
    twelfthChemistry,
    twelfthMathematics,
    logicalScore,
    quantitativeScore,
    opennessScore,
    emotionalStabilityScore,
    extraCurricularActivities,
    certificate10,
    certificate12,
  };

  const geminiResponse = await getCareerAdvice(geminiData);

  const careerAdvice = new CareerAdvice({
    user: req.user._id,
    tenthMarks,
    twelfthMarks,
    tenthEnglish,
    tenthScienceTech,
    tenthMathematics,
    tenthSocialScience,
    twelfthEnglish,
    twelfthPhysics,
    twelfthChemistry,
    twelfthMathematics,
    logicalScore,
    quantitativeScore,
    opennessScore,
    emotionalStabilityScore,
    extraCurricularActivities,
    geminiResponse,
  });
  await careerAdvice.save();

  res.status(200).json({
    message: "Career advice retrieved successfully",
    data: geminiResponse,
  });
});
