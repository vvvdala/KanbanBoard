import slugify from "slugify";
import { boardRepository, membersRepository } from "../db/repository.js";

class BoardService {
  async createBoard(userId, title) {
    const baseSlug = slugify(title, { lower: true });
    const slug = `${baseSlug}-${Math.random().toString(36).slice(2, 6)}`;

    const board = await boardRepository.createBoard({
      Title: title,
      Owner_Id: userId,
      Slug: slug,
    });

    await membersRepository.addMember(userId, board.Id);

    return board;
  }

  async getBoard(boardId) {
    return await boardRepository.getBoard(boardId);
  }

  async getUserBoards(userId) {
    return await boardRepository.getUserBoards(userId);
  }

  async editBoard(boardId, title) {
    return await boardRepository.editBoard(boardId, title);
  }

  async deleteBoard(boardId) {
    return await boardRepository.deleteBoard(boardId);
  }
}

export default new BoardService();
