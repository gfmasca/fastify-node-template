import { PrismaUsersRepository } from '../../infra/repositories/prisma-users-repository';
import { CreateUserService } from '../services/create-user-service';

export function makeCreateUser() {
  const userRepository = new PrismaUsersRepository();
  const createUserService = new CreateUserService(userRepository);

  return createUserService;
}
