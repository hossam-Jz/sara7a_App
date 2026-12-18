import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true,"content is Required"],
      minLength: [1,"message must be at least 1 character "],
      maxLength: [500,"message cannot exceed 500 characters"],
      trim:true
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    isRead:{
        type:Boolean,
        default:false
    },
    isFavorite:{
        type:Boolean,
         default:false
    }
  },
  {
    timestamps: true,
    toJSON: {
      // anonymity: the receiver must never see who sent a message
      transform: (doc, ret) => {
        delete ret.senderId;
        return ret;
      },
    },
  },
);
    messageSchema.index({receiverId:1})
    messageSchema.index({senderId:1})
const messageModel = mongoose.model("message", messageSchema);

export default messageModel;
