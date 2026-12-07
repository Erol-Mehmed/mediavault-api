/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('app_reviews',  (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));

    table
      .uuid('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE')
      .unique();
    table.specificType('rating', 'SMALLINT').notNullable();

    table.timestamp('created_at', true).defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated_at', true).defaultTo(knex.fn.now()).notNullable();
  });

  await knex.raw(`
    ALTER TABLE app_reviews
    ADD CONSTRAINT app_reviews_rating_check
    CHECK (rating BETWEEN 1 AND 5)
  `);
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('app_reviews');
};
