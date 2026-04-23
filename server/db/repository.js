import Board from "../models/board.js";
import Card from "../models/card.js";
import Column from "../models/column.js";
import BoardInvite from "../models/boardInvite.js";
import Label from "../models/label.js";

export const boardRepository = {
  createBoard: async (data) => {
    return Board.query().insert(data).withGraphFetched("columns.cards");
  },
  getBoard: async (boardId) => {
    return Board.query()
      .findById(boardId)
      .withGraphFetched("[columns.cards.labels, labels]")
      .modifyGraph("columns", (builder) => {
        builder.orderBy("Position");
      })
      .modifyGraph("columns.cards", (builder) => {
        builder.orderBy("Position");
      });
  },
  editBoard: async (boardId, title) => {
    return Board.query().patchAndFetchById(boardId, { Title: title });
  },
  deleteBoard: async (boardId) => {
    return Board.query().deleteById(boardId);
  },
  getUserBoards: async (userId) => {
    return Board.query()
      .withGraphFetched("members")
      .where("Owner_Id", userId)
      .orWhereExists(Board.relatedQuery("members").where("members.Id", userId));
  },
  findBoardById: async (boardId) => {
    return Board.query().findById(boardId);
  },
};

export const cardRepository = {
  createCard: async (data) => {
    return Card.query().insert(data);
  },
  moveCard: async (cardId, toColumnId, toPositionIndex) => {
    await Card.query().patchAndFetchById(cardId, {
      Column_Id: toColumnId,
      Position: toPositionIndex,
    });
  },
  deleteCard: async (cardId) => {
    return Card.query().deleteById(cardId);
  },
  editCard: async (cardId, data) => {
    return Card.query().patchAndFetchById(cardId, data);
  },
  getLastInColumn: async (columnId) => {
    return Card.query()
      .where("Column_Id", columnId)
      .orderBy("Position", "desc")
      .first();
  },
  getCards: async (columnId) => {
    return Card.query().where("Column_Id", columnId).orderBy("Position");
  },
};

export const columnRepository = {
  createColumn: async (data) => {
    return Column.query().insert(data);
  },
  editColumn: async (columnId, data) => {
    return Column.query().patchAndFetchById(columnId, data);
  },
  deleteColumn: async (columnId) => {
    return Column.query().deleteById(columnId);
  },
  getLastInBoard: async (boardId) => {
    return Column.query()
      .where("Board_Id", boardId)
      .orderBy("Position", "desc")
      .first();
  },
};

export const membersRepository = {
  addMember: async (userId, boardId, role = "editor") => {
    return Board.relatedQuery("members")
      .for(boardId)
      .relate({ Id: userId, Role: role });
  },
  deleteMember: async (userId, boardId) => {
    return Board.relatedQuery("members")
      .for(boardId)
      .unrelate()
      .where("Users.Id", userId);
  },
};

export const labelRepository = {
  addLabelToBoard: async (boardId, data) => {
    return Board.relatedQuery("labels").for(boardId).insert(data);
  },
  addLabelToCard: async (cardId, labelId) => {
    return Card.relatedQuery("labels").for(cardId).relate(labelId);
  },
  editLabel: async (labelId, data) => {
    return Label.query().patchAndFetchById(labelId, data);
  },
  deleteLabel: async (labelId) => {
    return Label.query().deleteById(labelId);
  },
  removeLabelFromCard: async (cardId, labelId) => {
    return Card.relatedQuery("labels")
      .for(cardId)
      .unrelate()
      .where("Card_Labels.Label_Id", labelId);
  },
  getLabelsFromCard: async (cardId) => {
    return Card.relatedQuery("labels").for(cardId);
  },
};

export const inviteRepository = {
  createLink: async (data) => {
    return BoardInvite.query().insert(data);
  },
  findInvite: async (token) => {
    return BoardInvite.query().findOne({ Token: token });
  },
};
