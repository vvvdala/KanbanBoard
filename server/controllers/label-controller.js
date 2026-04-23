import labelService from "../service/label-service.js";

class LabelController {
  async addLabelToBoard(req, res, next) {
    try {
      const boardId = req.params.id;
      const { name, color } = req.body;
      const result = await labelService.addLabelToBoard(boardId, name, color);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async editLabel(req, res, next) {
    try {
      const labelId = req.params.id;
      const { name, color } = req.body;
      const result = await labelService.editLabel(labelId, name, color);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteLabel(req, res, next) {
    try {
      const labelId = req.params.id;
      const result = await labelService.deleteLabel(labelId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async setLabelsForCard(req, res, next) {
    try {
      const cardId = req.params.id;
      const { labelIds } = req.body;
      const result = await labelService.setLabelsForCard(cardId, labelIds);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async addLabelToCard(req, res, next) {
    try {
      const cardId = req.params.id;
      const { labelId } = req.body;
      const result = await labelService.addLabelToCard(cardId, labelId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async removeLabelFromCard(req, res, next) {
    try {
      const { cardId, labelId } = req.params;
      const result = await labelService.removeLabelFromCard(labelId, cardId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default new LabelController();
