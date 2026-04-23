import { Model } from "objection";
import Board from "./board.js";
import User from "./user.js";

class BoardInvite extends Model {
  static get tableName() {
    return "Board_Invites";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      board: {
        relation: Model.BelongsToOneRelation,
        model: Board,
        join: {
          from: "Board_Invites.Board_Id",
          to: "Boards.Id",
        },
      },
      creator: {
        relation: Model.BelongsToOneRelation,
        model: User,
        join: {
          from: "Board_Invites.Created_By",
          to: "Users.Id",
        },
      },
    };
  }
}

export default BoardInvite;
