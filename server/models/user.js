import { Model } from "objection";

class User extends Model {
  static get tableName() {
    return "Users";
  }

  static get idColumn() {
    return "Id";
  }
}

export default User;
