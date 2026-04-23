import { makeAutoObservable } from "mobx";
import BoardService from "../services/BoardService";

export default class BoardStore {
  board = {};
  userBoards = [];
  isLoading = false;

  deleteItemsService = {
    card: async (cardId) => {
      await BoardService.deleteCard(cardId);
    },
    column: async (columnId) => {
      await BoardService.deleteColumn(columnId);
    },
    board: async (boardId) => {
      await BoardService.deleteBoard(boardId);
    },
    label: async (labelId) => {
      console.log("DELETE LABEL API CALL", labelId);
      await BoardService.deleteLabel(labelId);
    },
  };

  deleteItemsUpdate = {
    card: (cardId) => {
      this.setBoard({
        ...this.board,
        columns: this.board.columns.map((col) => ({
          ...col,
          cards: col.cards.filter((card) => card.Id !== cardId),
        })),
      });
    },
    column: (columnId) => {
      this.setBoard({
        ...this.board,
        columns: this.board.columns.filter((col) => col.Id !== columnId),
      });
    },
    board: (boardId) => {
      this.userBoards = this.userBoards.filter((board) => board.Id !== boardId);
    },
    label: (labelId) => {
      this.setBoard({
        ...this.board,
        labels: this.board.labels.filter((label) => label.Id !== labelId),
      });
    },
  };

  constructor() {
    makeAutoObservable(this);
  }

  setBoard(data) {
    this.board = data;
  }

  setUserBoards(data) {
    this.userBoards = data;
  }

  setLoading(bool) {
    this.isLoading = bool;
  }

  updateCard(cardId, updater) {
    this.setBoard({
      ...this.board,
      columns: this.board.columns.map((col) => ({
        ...col,
        cards: col.cards.map((card) =>
          card.Id === cardId ? updater(card) : card,
        ),
      })),
    });
  }

  async fetchBoard(boardId) {
    try {
      this.setLoading(true);
      const { data } = await BoardService.getBoard(boardId);
      console.log(data);
      this.setBoard(data);
    } catch (error) {
      console.log(error.response?.data?.message);
    } finally {
      this.setLoading(false);
    }
  }

  async fetchUserBoards() {
    try {
      this.setLoading(true);
      const { data } = await BoardService.getUserBoards();
      console.log(data);
      this.setUserBoards(data);
    } catch (error) {
      console.log(error.response?.data?.message || error);
    } finally {
      this.setLoading(false);
    }
  }

  async createBoard(title) {
    try {
      const { data } = await BoardService.addBoard(title);
      console.log(data);
      this.setUserBoards([...this.userBoards, data]);
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async editBoard(title, boardId) {
    try {
      const { data } = await BoardService.editBoard(boardId, title);
      console.log(data);
      this.setUserBoards(
        this.userBoards.map((board) => (board.Id === boardId ? data : board)),
      );
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async createColumn(boardId, title, color) {
    try {
      const { data } = await BoardService.createColumn(boardId, title, color);
      console.log(data);
      this.setBoard({
        ...this.board,
        columns: [...(this.board.columns || []), { ...data, cards: [] }],
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async editColumn(columnId, title, color) {
    try {
      const { data } = await BoardService.editColumn(columnId, title, color);
      this.setBoard({
        ...this.board,
        columns: this.board.columns.map((col) =>
          col.Id === columnId
            ? { ...col, ...data, cards: col.cards || [] }
            : col,
        ),
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async createCard(columnId, title, description, dueDate) {
    try {
      const { data } = await BoardService.createCard(
        columnId,
        title,
        description,
        dueDate,
      );
      this.setBoard({
        ...this.board,
        columns: this.board.columns.map((col) =>
          col.Id === columnId
            ? {
                ...col,
                cards: [...(col.cards || []), { ...data, labels: [] }],
              }
            : col,
        ),
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async editCard(cardId, title, description, dueDate) {
    try {
      const { data } = await BoardService.editBoard(
        cardId,
        title,
        description,
        dueDate,
      );
      this.setBoard({
        ...this.board,
        columns: this.board.columns.map((col) => ({
          ...col,
          cards: col.cards.map((card) =>
            card.Id === cardId ? { ...card, ...data } : card,
          ),
        })),
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async createLink(boardId, role = "editor") {
    try {
      const { data } = await BoardService.createLink(boardId, role);
      console.log(data);
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async addLabelToBoard(boardId, name, color) {
    try {
      const { data } = await BoardService.addLabelToBoard(boardId, name, color);
      console.log(data);
      this.setBoard({
        ...this.board,
        labels: [...(this.board.labels || []), data],
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async editLabel(labelId, name, color) {
    try {
      const { data } = await BoardService.editLabel(labelId, name, color);
      console.log(data);
      this.setBoard({
        ...this.board,
        labels: this.board.labels.map((label) =>
          label.Id === labelId ? data : label,
        ),
      });
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  async setLabelsForCard(labelIds, cardId) {
    try {
      const { data } = await BoardService.setLabelsForCard(labelIds, cardId);
      console.log(data);
      this.updateCard(cardId, (card) => ({ ...card, labels: data }));
      return data;
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }

  // async addLabelToCard(labelId, cardId) {
  //   try {
  //     const { data } = await BoardService.addLabelToCard(labelId, cardId);
  //     console.log(data);
  //     this.updateCard(cardId, (card) => ({
  //       ...card,
  //       labels: data,
  //     }));
  //     return data;
  //   } catch (error) {
  //     console.log(error.response?.data?.message || error);
  //   }
  // }

  // async removeLabelFromCard(labelId, cardId) {
  //   try {
  //     const { data } = await BoardService.removeLabelFromCard(labelId, cardId);
  //     console.log(data);
  //     this.updateCard(cardId, (card) => ({ ...card, labels: data }));
  //     return data;
  //   } catch (error) {
  //     console.log(error.response?.data?.message || error);
  //   }
  // }

  async deleteItem(id, type) {
    try {
      await this.deleteItemsService[type](id);
      this.deleteItemsUpdate[type](id);
    } catch (error) {
      console.log(error.response?.data?.message || error);
    }
  }
}
