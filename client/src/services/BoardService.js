import $api from "../http";

export default class BoardService {
  static async getBoard(boardId) {
    return $api.get(`/board/${boardId}`);
  }

  static async getUserBoards() {
    return $api.get("/boards");
  }

  static async addBoard(title) {
    return $api.post("/board", { title });
  }

  static async createLink(boardId, role = "editor") {
    return $api.post(`/boards/${boardId}/invite-link`, { role });
  }

  static async acceptInvite(token) {
    return $api.get(`/invite/${token}`);
  }

  static async editBoard(boardId, title) {
    return $api.patch(`/board/${boardId}`, { title });
  }

  static async deleteBoard(boardId) {
    return $api.delete(`/board/${boardId}`);
  }

  static async createColumn(boardId, title, color) {
    return $api.post("/column", { boardId, title, color });
  }

  static async deleteColumn(columnId) {
    $api.delete(`/column/${columnId}`);
  }

  static async editColumn(columnId, title, color) {
    return $api.patch(`/column/${columnId}`, { title, color });
  }

  static async createCard(columnId, title, description, dueDate) {
    return $api.post("/card", { columnId, title, description, dueDate });
  }

  static async editCard(cardId, title, description, dueData) {
    return $api.patch(`/card/${cardId}`, { title, description, dueData });
  }

  static async deleteCard(cardId) {
    return $api.delete(`/card/${cardId}`);
  }

  static async addLabelToBoard(boardId, name, color) {
    return $api.post(`/board/${boardId}/labels`, { name, color });
  }

  static async editLabel(labelId, name, color) {
    return $api.patch(`/labels/${labelId}`, { name, color });
  }

  static async deleteLabel(labelId) {
    return $api.delete(`/labels/${labelId}`);
  }

  static async setLabelsForCard(labelIds, cardId) {
    return $api.put(`/card/${cardId}/labels`, { labelIds });
  }

  // static async addLabelToCard(labelId, cardId) {
  //   return $api.put(`/card/${cardId}/labels`, { labelId });
  // }

  // static async removeLabelFromCard(labelId, cardId) {
  //   return $api.delete(`/cards/${cardId}/labels/${labelId}`);
  // }
}
