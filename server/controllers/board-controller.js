import boardService from "../service/board-service.js";

class BoardController {
  async createBoard(req, res, next) {
    try {
      const userId = req.user.id;
      const { title } = req.body;
      const result = await boardService.createBoard(userId, title);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getBoard(req, res, next) {
    try {
      const boardId = req.params.id;
      const result = await boardService.getBoard(boardId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getUserBoard(req, res, next) {
    try {
      const userId = req.user.id;
      const result = await boardService.getUserBoards(userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editBoard(req, res, next) {
    try {
      const boardId = req.params.id;
      const { title } = req.body;
      const result = await boardService.editBoard(boardId, title);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteBoard(req, res, next) {
    try {
      const boardId = req.params.id;
      const result = await boardService.deleteBoard(boardId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new BoardController();
