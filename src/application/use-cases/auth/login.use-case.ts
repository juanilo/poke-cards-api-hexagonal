import { LoginInputDTO, LoginOutputDTO } from '../../dtos/auth.dto';
import { LoginUseCasePort } from '../../ports/in/auth.use-case.port';
import { TokenServicePort } from '../../ports/out/token-service.port';

export class LoginUseCase implements LoginUseCasePort {
  constructor(private readonly tokenService: TokenServicePort) {}

  public async execute(input: LoginInputDTO): Promise<LoginOutputDTO> {
    const accessToken = this.tokenService.sign({ name: input.username || '' });
    return { accessToken };
  }
}
