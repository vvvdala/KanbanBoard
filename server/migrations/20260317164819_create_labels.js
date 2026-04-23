/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Labels", (table) => {
    table.increments("Id").primary();
    table
      .integer("Board_Id")
      .unsigned()
      .references("Id")
      .inTable("Boards")
      .onDelete("CASCADE");
    table.string("Name").notNullable();
    table.string("Color").notNullable();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Labels");
}
