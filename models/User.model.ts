import mongoose, { Schema, Document } from "mongoose";

// Interface for TypeScript type safety
export interface IUser  {
  fullname: string;
  email: string;
  password: string;
  contact: number;
  address?: string;
  city?: string;
  country?: string;
  profilePicture?: string;
  admin: boolean;
  lastLogin?: Date;
  isVerified?: boolean;
  resetPasswordToken?: string;
  resetPasswordExpiresAt?: Date;
  verificationToken?: string;
  verificationTokenExpiresAt?: Date;
}

export interface IuserSchema extends IUser, Document{
    createdAt:Date,
    updatedAt:Date,


}

// Mongoose Schema definition
const UserSchema: Schema<IuserSchema> = new Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    contact: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      default: "update your address",
    },
    city: {
      type: String,
      default: "update your city",
    },
    country: {
      type: String,
      default: "update your country",
    },
    profilePicture: {
      type: String,
      default: "",
    },
    admin: {
      type: Boolean,
      default: false,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Advanced Auth Fields
    resetPasswordToken: {
      type: String,
      default: null,
    },
    resetPasswordExpiresAt: {
      type: Date,
      default: null,
    },
    verificationToken: {
      type: String,
      default: null,
    },
    verificationTokenExpiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Exporting model
export const User = mongoose.model<IuserSchema>("User", UserSchema);
