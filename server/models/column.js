import { Model } from "objection";
import Board from "./board.js";
import Card from "./card.js";

class Column extends Model {
  static get tableName() {
    return "Columns";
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
          from: "Columns.Board_Id",
          to: "Boards.Id",
        },
      },
      cards: {
        relation: Model.HasManyRelation,
        modelClass: Card,
        join: {
          from: "Columns.Id",
          to: "Cards.Column_Id",
        },
      },
    };
  }
}

export default Column;
