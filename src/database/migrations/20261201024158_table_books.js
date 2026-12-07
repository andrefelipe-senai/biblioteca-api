export function up(knex) {
    return knex.schema.createTable('books', function(table) {
        table.increments();
        table.string('title', 30);
        table.string('author', 50);
        table.integer('pages', 5);
        table.timestamps();
    });
};


export function down(knex) {
    return knex.schema.dropTable('books');
};
