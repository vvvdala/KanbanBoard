import { Model } from "objection";
import Column from "./column.js";
import User from "./user.js";
import Label from "./label.js";

class Card extends Model {
  static get tableName() {
    return "Cards";
  }

  static get idColumn() {
    return "Id";
  }

  static get relationMappings() {
    return {
      column: {
        relation: Model.BelongsToOneRelation,
        modelClass: Column,
        join: {
          from: "Cards.Column_Id",
          to: "Columns.Id",
        },
      },
      assignee: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "Cards.Assignee_Id",
          to: "Users.Id",
        },
      },
      labels: {
        relation: Model.ManyToManyRelation,
        modelClass: Label,
        join: {
          from: "Cards.Id",
          through: {
            from: "Card_Labels.Card_Id",
            to: "Card_Labels.Label_Id",
          },
          to: "Labels.Id",
        },
      },
    };
  }
}

export default Card;
