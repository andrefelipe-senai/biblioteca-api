export function up(knex) {
    return knex.schema.createTable('books', function(table) {
        table.increments();
        table.string('title', 30).notNullable();
        table.string('author', 50).notNullable();
        table.integer('pages', 5).notNullable();
        table.timestamps();
    });
};


export function down(knex) {
    return knex.schema.dropTableIfExists('books');
};
