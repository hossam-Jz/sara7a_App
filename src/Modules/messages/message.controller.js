import { Router } from "express";
import { validation } from "../../Middlewares/validation.middleware.js";
import * as messageValidation from "./message.validation.js";
import * as messageService from "./message.service.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { tokenTypeEnum } from "../../Utils/enums/user.enum.js";

const router = Router();

router.post(
  "/send-message/:receiverId",
  authentication({ tokenType: tokenTypeEnum.ACCESS }),
  validation(messageValidation.sendMessageSchema),
  messageService.sendMessage,
);

router.get(
  "/",
  authentication({ tokenType: tokenTypeEnum.ACCESS }),
  validation(messageValidation.getMessagesSchema),
  messageService.getMessages,
);
router.patch("/:messageId/read",authentication({ tokenType: tokenTypeEnum.ACCESS }),
validation(messageValidation.toggleReadSchema),
  messageService.toggleRead);
  
router.patch("/:messageId/favorite",authentication({ tokenType: tokenTypeEnum.ACCESS }),
validation(messageValidation.toggleFavoriteSchema),
  messageService.toggleFavorites);

export default router;
