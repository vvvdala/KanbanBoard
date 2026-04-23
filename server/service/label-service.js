import { labelRepository } from "../db/repository.js";

class LabelService {
  async setLabelsForCard(cardId, labelIds) {
    const currentLabels = await labelRepository.getLabelsFromCard(cardId);
    const currentIds = currentLabels.map((l) => l.Id);

    const toDelete = currentIds.filter((id) => !labelIds.includes(id));
    const toAdd = labelIds.filter((id) => !currentIds.includes(id));

    await Promise.all([
      ...toAdd.map((labelId) =>
        labelRepository.addLabelToCard(cardId, labelId),
      ),
      ...toDelete.map((labelId) =>
        labelRepository.removeLabelFromCard(cardId, labelId),
      ),
    ]);

    return await labelRepository.getLabelsFromCard(cardId);
  }

  async addLabelToCard(cardId, labelId) {
    await labelRepository.addLabelToCard(cardId, labelId);
    return await labelRepository.getLabelsFromCard(cardId);
  }

  async addLabelToBoard(boardId, name, color) {
    return await labelRepository.addLabelToBoard(boardId, {
      Name: name,
      Color: color,
    });
  }

  async editLabel(labelId, name = null, color = null) {
    const data = {};

    if (name !== undefined) data.Name = name;
    if (color !== undefined) data.Color = color;

    return await labelRepository.editLabel(labelId, data);
  }

  async removeLabelFromCard(labelId, cardId) {
    await labelRepository.removeLabelFromCard(cardId, labelId);
    const labels = await labelRepository.getLabelsFromCard(cardId);
    return labels;
  }

  async deleteLabel(labelId) {
    return await labelRepository.deleteLabel(labelId);
  }
}

export default new LabelService();
