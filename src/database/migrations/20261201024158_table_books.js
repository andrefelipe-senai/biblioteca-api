export function up(knex) {
    return knex.schema.createTable('books', (table) => {
        table.increments();
        table.string('title', 255).notNullable();
        table.string('author', 255).notNullable();
        table.integer('pages', 5).notNullable();
        table.boolean('is_available').notNullable().defaultTo(true);
        table.integer('quantity').unsigned().notNullable().defaultTo(1);
        table.integer('user_id').unsigned().notNullable();
        table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.timestamps(true, true);
    });
};


export function down(knex) {
    return knex.schema.dropTableIfExists('books');
};
