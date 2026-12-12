/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.raw(`
    ALTER table media
    ADD CONSTRAINT media_type_check
    CHECK (media_type IN ('movie', 'tv', 'book', 'comic', 'game'))
  `);
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.raw(`
    ALTER TABLE media
    DROP CONSTRAINT media_type_check
  `);
};
