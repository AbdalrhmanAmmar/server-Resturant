import mongoose, { Document, Schema, Types } from "mongoose";
import { IUser } from "./User.model";
import { IMenu } from "./Menu.model";

interface IRestaurant {
  user: mongoose.Schema.Types.ObjectId;  // مجرد ID مرجع للمستخدم
  restaurantName: string;
  city: string;
  country: string;
  deliveryTime: number;
  cuisines: string[];
  menu: mongoose.Schema.Types.ObjectId[];  // مصفوفة مراجع للـ Menu
  imageUrl: string;
}

interface IRestaurantSchema extends IRestaurant, Document {
  createdAt: Date;
  updatedAt: Date;
}

const restaurantSchema = new Schema<IRestaurantSchema>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    restaurantName: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    deliveryTime: {
      type: Number,
      required: true,
      trim: true,
    },
    cuisines: [{
      type: String,
      required: true,
      trim: true,
    }],
    menu: [
      {
        type: Schema.Types.ObjectId,
        ref: "Menu",
      },
    ],
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Restaurant = mongoose.model<IRestaurantSchema>("Restaurant", restaurantSchema);
