import mongoose from "mongoose";

const conversationSchema=new mongoose.Schema({
    participent:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",

        }
    ],
    messages:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Message",
        }
    ]
},{timestamps:true})

export const Convesation=mongoose.model("Conversation",conversationSchema)