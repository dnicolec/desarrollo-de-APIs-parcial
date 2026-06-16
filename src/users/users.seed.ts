import { DataSource } from 'typeorm';
import { User } from './user.entity';

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);

  const existing = await userRepo.findOne({ where: { email: 'john@example.com' } });
  if (existing) return;

  await userRepo.save({
    name: 'John Doe',
    email: 'john@example.com',
    password: '1234',
  });

  console.log('Seed: usuario creado');
}
