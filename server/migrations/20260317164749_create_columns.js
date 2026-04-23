/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Columns", (table) => {
    table.increments("Id").primary();
    table
      .integer("Board_Id")
      .unsigned()
      .references("Id")
      .inTable("Boards")
      .onDelete("CASCADE");
    table.string("Title").notNullable();
    table.string("Position").notNullable();
    table.string("Color");
    table.index(["Board_Id", "Position"]);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Columns");
}
