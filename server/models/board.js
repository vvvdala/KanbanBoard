import { Model } from "objection";
import User from "./user.js";
import Column from "./column.js";
import Label from "./label.js";

class Board extends Model {
  static get tableName() {
    return "Boards";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      owner: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "Boards.Owner_Id",
          to: "Users.Id",
        },
      },
      columns: {
        relation: Model.HasManyRelation,
        modelClass: Column,
        join: {
          from: "Boards.Id",
          to: "Columns.Board_Id",
        },
      },
      members: {
        relation: Model.ManyToManyRelation,
        modelClass: User,
        join: {
          from: "Boards.Id",
          through: {
            from: "Board_Members.Board_Id",
            to: "Board_Members.User_Id",
            extra: ["Role"],
          },
          to: "Users.Id",
        },
      },
      labels: {
        relation: Model.HasManyRelation,
        modelClass: Label,
        join: {
          from: "Boards.Id",
          to: "Labels.Board_Id",
        },
      },
    };
  }
}

export default Board;
