import Card from "../models/card.js";
import { cardRepository } from "../db/repository.js";
import { generateNextPosition } from "../utils/position.js";

class CardService {
  async createCard(columnId, userId, title, description, dueDate) {
    const lastCard = await cardRepository.getLastInColumn(columnId);
    const position = generateNextPosition(lastCard?.Position);

    return await cardRepository.createCard({
      Column_Id: columnId,
      Assignee_Id: userId,
      Title: title,
      Description: description,
      Due_Date: dueDate,
      Position: position,
    });
  }

  async deleteCard(cardId) {
    return await cardRepository.deleteCard(cardId);
  }

  async editCard(cardId, title = null, description = null, dueData = null) {
    const data = {};

    if (title !== undefined) data.Title = title;
    if (description !== undefined) data.Description = description;
    if (dueData !== undefined) data.Due_Data = dueData;

    return await cardRepository.editCard(cardId, data);
  }

  async getCards(columnId) {
    return await cardRepository.getCards(columnId);
  }
}

export default new CardService();
