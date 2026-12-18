export function up(knex) {
    return knex.schema.createTable('users', (table) => {
        table.increments();

        table.string('name', 255).notNullable();
        table.string('email', 255).notNullable().unique();
        table.string('password', 255).notNullable();
        
        table.string('role').notNullable().defaultTo('user');

        table.timestamps(true, true);
    });
};

export function down(knex) {
  return knex.schema.dropTableIfExists('users')
};
