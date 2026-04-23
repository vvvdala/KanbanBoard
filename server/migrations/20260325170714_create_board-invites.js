/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
  return knex.schema.createTable("Board_Invites", (table) => {
    table.increments("Id").primary();
    table
      .integer("Board_Id")
      .unsigned()
      .references("Id")
      .inTable("Boards")
      .onDelete("CASCADE");
    table.string("Token").unique().notNullable();
    table.string("Role").defaultTo("editor");
    table.timestamp("Expires_At").notNullable();
    table
      .integer("Created_By")
      .unsigned()
      .references("Id")
      .inTable("Users")
      .onDelete("SET NULL");
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
  return knex.schema.dropTableIfExists("Board_Invites");
}
