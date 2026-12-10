import { Injectable } from '@nestjs/common';
import { KnexService } from '../../common/database/knex.service';
import User from './users.model';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UserAlreadyExistsError } from '../../common/errors/user-already-exists.error';
import { isPostgresUniqueViolation } from '../../common/utils/postgres-error.utils';
import { RegisterResponse } from './types/register-response';
import { Knex } from 'knex';

@Injectable()
export class UsersRepository {
  constructor(private knexService: KnexService) {}

  async register(data: CreateUserDto): Promise<RegisterResponse> {
    try {
      const sql = `
        INSERT INTO users(email, password, username)
        VALUES(?, ?, ?)
        RETURNING id, email, username, is_active, is_premium, created_at, updated_at
      `;

      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(data.password, salt);

      const params = [data.email, hashedPassword, data.username];

      const { rows } = await this.knexService.knex.raw<{ rows: User[] }>(
        sql,
        this.knexService.normalizeBindings(params),
      );

      return rows[0];
    } catch (error) {
      if (isPostgresUniqueViolation(error)) {
        throw new UserAlreadyExistsError();
      }

      throw error;
    }
  }

  async getAll(): Promise<User[]> {
    const sql = `SELECT * FROM users ORDER BY created_at DESC`;
    const { rows } = await this.knexService.knex.raw<{ rows: User[] }>(sql);

    return rows;
  }

  async findByEmail(email: string): Promise<User> {
    const sql = `SELECT * FROM users WHERE email = ?`;
    const { rows } = await this.knexService.knex.raw<{ rows: User[] }>(sql, [
      email,
    ]);

    return rows[0];
  }

  async updatePassword(
    userId: string,
    password: string,
    trx: Knex.Transaction,
  ): Promise<void> {
    const updatePasswordSql = `UPDATE users SET password = ? WHERE id = ?`;
    await trx.raw(updatePasswordSql, [password, userId]);
  }
}
