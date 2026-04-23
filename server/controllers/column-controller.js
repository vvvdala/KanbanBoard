import columnService from "../service/column-service.js";

class ColumnController {
  async createColumn(req, res, next) {
    try {
      const { boardId, title, color } = req.body;
      const result = await columnService.createColumn(
        boardId,
        title,
        color,
      );
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editColumn(req, res, next) {
    try {
      const columnId = req.params.id;
      const { title, color } = req.body;
      const result = await columnService.editColumn(columnId, title, color);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteColumn(req, res, next) {
    try {
      const columnId = req.params.id;
      const result = await columnService.deleteColumn(columnId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new ColumnController();
