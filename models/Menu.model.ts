import mongoose, { Document } from "mongoose"

export interface IMenu{
    name:string,
    description:string,
    price:number,
    image:string
}

interface IMenuSchema extends IMenu, Document{
        createdAt:Date,
    updatedAt:Date,

}

const menuSchema= new mongoose.Schema<IMenuSchema>({
name:{
    type:String,
    required:true
},
description:{
    type:String,
    required:true
},
price:{
    type:Number,
    required:true
},
image:{
    type:String,
    required:true
},
}, 
{
    timestamps:true,
}
)

export const Menu= mongoose.model<IMenuSchema>("menu",menuSchema )