import { Router } from "express";
import userController from "../controllers/user-controller.js";
import boardController from "../controllers/board-controller.js";
import cardController from "../controllers/card-controller.js";
import columnController from "../controllers/column-controller.js";
import inviteController from "../controllers/invite-controller.js";
import authMiddleware from "../middlewares/auth-middleware.js";
import { body } from "express-validator";
import userService from "../service/user-service.js";
import labelController from "../controllers/label-controller.js";

const router = new Router();

// auth
router.post(
  "/registration",
  body("email").isEmail(),
  body("password").isLength({ min: 3, max: 32 }),
  userController.registration,
);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/refresh", userController.refresh);
router.get("/users", userService.getAllUsers);

// board
router.get("/board/:id", authMiddleware, boardController.getBoard);
router.post("/board", authMiddleware, boardController.createBoard);
router.patch("/board/:id", authMiddleware, boardController.editBoard);
router.delete("/board/:id", authMiddleware, boardController.deleteBoard);
router.get("/boards", authMiddleware, boardController.getUserBoard);

// label
router.post(
  "/board/:id/labels",
  authMiddleware,
  labelController.addLabelToBoard,
);
router.patch("/labels/:id", authMiddleware, labelController.editLabel);
router.delete("/labels/:id", authMiddleware, labelController.deleteLabel);
router.put(
  "/card/:id/labels",
  authMiddleware,
  labelController.setLabelsForCard,
);
router.delete(
  "/cards/:cardId/labels/:labelId",
  authMiddleware,
  labelController.removeLabelFromCard,
);

// card
router.post("/card", authMiddleware, cardController.createCard);
router.patch("/card/:id", authMiddleware, cardController.editCard);
router.delete("/card/:id", authMiddleware, cardController.deleteCard);
router.get("/cards/:columnId", authMiddleware, cardController.getCards);

// column
router.post("/column", authMiddleware, columnController.createColumn);
router.patch("/column/:id", authMiddleware, columnController.editColumn);
router.delete("/column/:id", authMiddleware, columnController.deleteColumn);

// invites
router.post(
  "/boards/:id/invite-link",
  authMiddleware,
  inviteController.createLink,
);
router.get("/invite/:token", authMiddleware, inviteController.acceptInvite);

export default router;
