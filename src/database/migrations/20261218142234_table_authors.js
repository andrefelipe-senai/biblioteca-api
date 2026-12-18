export function up(knex) {
    return knex.schema.createTable('authors', (table) => {
        table.increments();
        table.string('name', 255).notNullable();
        table.string('nationality', 60).nullable();
        table.timestamps(true, true);
    });
};

export function down(knex) {
    return knex.schema.dropTableIfExists('authors')
};
