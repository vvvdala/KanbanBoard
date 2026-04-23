/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Boards", (table) => {
    table.increments("Id").primary();
    table
      .integer("Owner_Id")
      .unsigned()
      .references("Id")
      .inTable("Users")
      .onDelete("CASCADE");
    table.string("Title").notNullable();
    table.string("Slug").unique().notNullable();
    table.timestamp("Created_At").defaultTo(knex.fn.now());
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Boards");
}
