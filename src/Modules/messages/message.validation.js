import { generalFileds } from "../../Middlewares/validation.middleware.js";
import joi from "joi";

export const sendMessageSchema = {
    body:joi.object({
      content: generalFileds.content.required()
    }),
    params:joi.object({
        receiverId: generalFileds.receiverId
     })

}

export const toggleReadSchema = {
    params:joi.object({
        messageId:generalFileds.messageId
    })
}
export const toggleFavotiteSchema = {
    params:joi.object({
        messageId:generalFileds.messageId
    })
}

export const getMessagesSchema = {
    // without this a page or limit that is not a number reached skip() as NaN
    // and the query blew up with a 500
    query: joi.object({
        page: joi.number().integer().min(1).default(1),
        limit: joi.number().integer().min(1).max(50).default(10)
    })
}
