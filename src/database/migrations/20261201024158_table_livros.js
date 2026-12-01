export function up(knex) {
    return knex.schema.createTable('livros', function(table) {
        table.increments();
        table.string('titulo', 30);
        table.string('autor', 50);
        table.integer('paginas', 5);
        table.timestamps();
    });
};


export function down(knex) {
    return knex.schema.dropTable('livros');
};
