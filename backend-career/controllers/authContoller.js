import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Student from "../models/studentModel.js";
import ErrorHandler from "../utils/errorHandler.js";
import catchAsyncError from "../utils/catchAsyncError.js";




export const usrRegister = catchAsyncError(async (req, res, next) => {
  const usrExists = await Student.findOne({ email: req.body.email });
  if (usrExists) {
    return next(new ErrorHandler("User already exists", 409));
  }

  const password = req.body.password;
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(password, salt);
  req.body.password = hashedPassword;

  // If certificate files were uploaded, store the filenames
  if (req.files) {
    if (req.files.certificate10 && req.files.certificate10.length > 0) {
      req.body.certificate10 = req.files.certificate10[0].filename;
    }
    if (req.files.certificate12 && req.files.certificate12.length > 0) {
      req.body.certificate12 = req.files.certificate12[0].filename;
    }
  }


  const newusr = new Student(req.body);

  const token = jwt.sign({ id: newusr._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  const savedusr = await newusr.save();

  res.status(200).send({
    message: "User account created successfully",
    success: true,
    token: token,
    user: savedusr,
  });
});

export const usrLogin = catchAsyncError(async (req, res, next) => {
  const student = await Student.findOne({ email: req.body.email });

  if (!student) {
    return next(new ErrorHandler("User does not exist", 404));
  }

  const isMatch = bcrypt.compareSync(req.body.password, student.password);

  if (!isMatch) {
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.status(200).send({
    message: "Login successful",
    success: true,
    token: token,
    user: student,
  });
});



