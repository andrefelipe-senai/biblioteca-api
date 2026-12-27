export async function seed(knex) {
  
  await knex('books').del()
  await knex('books').insert([
    {
      id: 1,
      user_id: 1, 
      title: 'This is a good book.',
      pages: 300,
      quantity: 1,
      is_available: true
    },
  ]);
}
