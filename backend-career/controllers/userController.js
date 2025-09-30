import User from "../models/studentModel.js";
import catchAsyncError from "../utils/catchAsyncError.js";
import ErrorHandler from "../utils/errorHandler.js";

export const updateProfile = catchAsyncError(async (req, res, next) => {
  const { firstname, lastname, mobile, extraCurricularActivities } = req.body;
  if (
    !firstname ||
    !lastname ||
    !mobile ||
    !extraCurricularActivities === undefined
  ) {
    return next(new ErrorHandler("Please provide all required fields", 400));
  }

  const updateObj = { firstname, lastname, mobile, extraCurricularActivities };

  if (req.files && req.files.certificate10) {
    updateObj.certificate10 = req.files.certificate10[0].filename;
  }
  if (req.files && req.files.certificate12) {
    updateObj.certificate12 = req.files.certificate12[0].filename;
  }

  const updatedUser = await User.findByIdAndUpdate(req.user._id, updateObj, {
    new: true,
  });
  if (!updatedUser) {
    return next(new ErrorHandler("User not found", 404));
  }
  res.status(200).json({
    success: true,
    user: updatedUser,
  });
});
