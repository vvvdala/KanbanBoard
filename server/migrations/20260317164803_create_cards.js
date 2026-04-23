/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.createTable("Cards", (table) => {
    table.increments("Id").primary();
    table
      .integer("Column_Id")
      .unsigned()
      .references("Id")
      .inTable("Columns")
      .onDelete("CASCADE");
    table
      .integer("Assignee_Id")
      .unsigned()
      .references("Id")
      .inTable("Users")
      .onDelete("SET NULL");
    table.string("Title").notNullable();
    table.string("Description");
    table.string("Position").notNullable();
    table.date("Due_Date");
    table.timestamp("Created_At").defaultTo(knex.fn.now());
    table.index(["Column_Id", "Position"]);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  return knex.schema.dropTableIfExists("Cards");
}
