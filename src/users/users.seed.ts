import { DataSource } from 'typeorm';
import { User } from './user.entity';

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);

  const existing = await userRepo.findOne({ where: { email: 'juan@email.com' } });
  if (existing) return;

  await userRepo.save({
    name: 'Juan Valencia',
    email: 'juan@email.com',
    password: '1234',
  });

  console.log('Seed: usuario creado');
}
  