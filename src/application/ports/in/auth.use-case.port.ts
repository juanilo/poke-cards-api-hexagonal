import { LoginInputDTO, LoginOutputDTO } from '../../dtos/auth.dto';

export interface LoginUseCasePort {
  execute(input: LoginInputDTO): Promise<LoginOutputDTO>;
}
