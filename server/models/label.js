import { Model } from "objection";
import Board from "./board.js";

class Label extends Model {
  static get tableName() {
    return "Labels";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      board: {
        relation: Model.BelongsToOneRelation,
        modelClass: Board,
        join: {
          from: "Labels.Board_Id",
          to: "Boards.Id",
        },
      },
    };
  }
}

export default Label;
