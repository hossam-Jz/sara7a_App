import mongoose from "mongoose";
import {
  genderEnum,
  providerEnum,
  roleEnum,
} from "../../Utils/enums/user.enum.js";

export const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: function () {
        return this.provider === providerEnum.SYSTEM;
      },
    },
    provider: {
      type: Number,
      enum: Object.values(providerEnum),
      default: providerEnum.SYSTEM,
    },
    role: {
      type: Number,
      enum: Object.values(roleEnum),
      default: roleEnum.USER,
    },
    gender: {
      type: Number,
      enum: Object.values(genderEnum),
      default: genderEnum.MALE,
    },
    DOB: Date,
    confirmEmail: Date,
    confirmEmailOTP: String,
    confirmEmailOTPExpiresAt: Date,
    confirmEmailOTPAttempts: { type: Number, default: 0 },
    frogetPasswordOtp: String,
    frogetPasswordOtpExpiresAt: Date,
    frogetPasswordOtpAttempts: { type: Number, default: 0 },
    profilePic: String,
    coverPic: [String],
    ProfileVideo: [String],
    phone: String,
    changeCredindialsTime: Date,
    freezedBy: { type: mongoose.Types.ObjectId, ref: "user" },
    frezzedAt: Date,
    frezzedRole: { type: Number, enum: Object.values(roleEnum) },
    restoredBy: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    restoresAt: Date,
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
      virtuals: true,
      // never serialize secrets, whatever endpoint returns the document
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.confirmEmailOTP;
        delete ret.confirmEmailOTPExpiresAt;
        delete ret.confirmEmailOTPAttempts;
        delete ret.frogetPasswordOtp;
        delete ret.frogetPasswordOtpExpiresAt;
        delete ret.frogetPasswordOtpAttempts;
        return ret;
      },
    },
  },
);

userSchema
  .virtual("userName")
  .set(function (value) {
    const [firstName, lastName] = value?.split(" ") || [];
    this.set({ firstName, lastName });
  })
  .get(function () {
    return `${this.firstName} ${this.lastName} `;
  });

export const userModel = mongoose.model("user", userSchema);
