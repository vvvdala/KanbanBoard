import cardService from "../service/card-service.js";

class CardController {
  async createCard(req, res, next) {
    try {
      const userId = req.user.id;
      const { columnId, title, description, dueDate } = req.body;
      const result = await cardService.createCard(
        columnId,
        userId,
        title,
        description,
        dueDate,
      );
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editCard(req, res, next) {
    try {
      const cardId = req.params.id;
      const { title, description, dueData } = req.body;
      const result = await cardService.editCard(title, description, dueData);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteCard(req, res, next) {
    try {
      const cardId = req.params.id;
      const result = await cardService.deleteCard(cardId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getCards(req, res, next) {
    try {
      const columnId = req.params.columnId;
      const result = await cardService.getCards(columnId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new CardController();
