export function up(knex) {
    return knex.schema.createTable('book_authors', (table) => {
        table.increments();

        table.integer('id_book').unsigned().notNullable();
        table.foreign('id_book').references('id').inTable('books').onDelete('CASCADE');

        table.integer('id_author').unsigned().notNullable();
        table.foreign('id_author').references('id').inTable('authors').onDelete('CASCADE');

        table.timestamps(true, true);
    });
};

export function down(knex) {
    return knex.schema.dropTableIfExists('book_authors');
};
