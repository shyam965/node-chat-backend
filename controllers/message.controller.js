import { Convesation } from "../models/conversation.model.js"
import { Message } from "../models/message.model.js"
import { getReceiverSocketId } from "../server.js"
import { io } from "../socket.js"

export const messageController=async(req,res)=>{
    try {
        const senderId=req.id 
        const receiverId=req.params.id
        const {message}=req.body

        let gotConversation=await Convesation.findOne({
            participent:{$all:[senderId,receiverId]},
        })

        if(!gotConversation){
            gotConversation=await Convesation.create({
                participent:[senderId,receiverId]
            })
        }
        
        const newMessage=await Message.create({
            senderId,
            receiverId,
            message
        })
        if(newMessage){
            gotConversation.messages.push(newMessage._id)
        }
        await gotConversation.save()
         
        // socket io 

        const receiverSocketId=getReceiverSocketId(receiverId)
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage",newMessage)
        }

        return res.status(201).json({
            message:"message successfully"
        })
    } catch (error) {
        return res.status(500).json({
            error:error.message,
            success:false
        })
    }
}

export const getMessageController=async(req,res)=>{
    try {
        const receiverId=req.params.id
        const senderId=req.id

        const conversation=await Convesation.findOne({
            participent:{$all:[senderId,receiverId]}
        }).populate("messages")
        console.log(conversation,"pppp____")

        return res.status(200).json(conversation.messages)
        
    } catch (error) {
        res.status(500).json({
            error:error.message,
            success:false
        })
    }
}