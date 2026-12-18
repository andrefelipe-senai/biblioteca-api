export function up(knex) {
    return knex.schema.createTable('books', (table) => {
        table.increments();
        table.integer('user_id').unsigned().notNullable();
        table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');

        table.string('title', 255).notNullable();
        table.integer('pages', 5).notNullable();
        table.integer('quantity').unsigned().notNullable().defaultTo(1);
        
        table.boolean('is_available').notNullable().defaultTo(true);

        table.timestamps(true, true);
    });
};


export function down(knex) {
    return knex.schema.dropTableIfExists('books');
};
