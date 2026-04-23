import { columnRepository } from "../db/repository.js";
import { generateNextPosition } from "../utils/position.js";

class ColumnService {
  async createColumn(boardId, title, color) {
    const lastColumn = await columnRepository.getLastInBoard(boardId);
    const position = generateNextPosition(lastColumn?.Position ?? null);
    console.log(position);
    return await columnRepository.createColumn({
      Board_Id: boardId,
      Position: position,
      Title: title,
      Color: color,
    });
  }

  async editColumn(columnId, title, color) {
    const data = {};

    if (title !== undefined) data.Title = title;
    if (color !== undefined) data.Color = color;

    return await columnRepository.editColumn(columnId, data);
  }

  async deleteColumn(columnId) {
    return await columnRepository.deleteColumn(columnId);
  }
}

export default new ColumnService();
