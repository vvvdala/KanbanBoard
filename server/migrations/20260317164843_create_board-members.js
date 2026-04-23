/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Board_Members", (table) => {
    table
      .integer("User_Id")
      .unsigned()
      .references("Id")
      .inTable("Users")
      .onDelete("CASCADE");
    table
      .integer("Board_Id")
      .unsigned()
      .references("Id")
      .inTable("Boards")
      .onDelete("CASCADE");
    table
      .string("Role")
      .notNullable()
      .defaultTo("editor")
      .checkIn(["viewer", "editor"]);
    table.primary(["User_Id", "Board_Id"]);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Board_Members");
}
