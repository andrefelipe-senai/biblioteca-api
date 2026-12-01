export async function seed(knex) {
  
  await knex('livros').del()
  await knex('livros').insert([
    {
      id: 1,
      titulo: 'este é um livro bom.',
      autor: 'Leonardo DiCaprio',
      paginas: 300
    },
  ]);
};
