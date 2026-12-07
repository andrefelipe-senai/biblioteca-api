export async function seed(knex) {
  
  await knex('books').del()
  await knex('books').insert([
    {
      id: 1,
      title: 'This is a good book.',
      author: 'Leonardo DiCaprio',
      pages: 300
    },
  ]);
};
