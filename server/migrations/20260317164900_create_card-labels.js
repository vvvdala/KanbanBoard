/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Card_Labels", (table) => {
    table
      .integer("Card_Id")
      .unsigned()
      .references("Id")
      .inTable("Cards")
      .onDelete("CASCADE");
    table
      .integer("Label_Id")
      .unsigned()
      .references("Id")
      .inTable("Labels")
      .onDelete("CASCADE");
    table.primary(["Card_Id", "Label_Id"]);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Card_Labels");
}
