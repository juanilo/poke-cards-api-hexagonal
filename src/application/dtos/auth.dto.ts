export interface LoginInputDTO {
  username: string;
}

export interface LoginOutputDTO {
  accessToken: string;
}

export interface TokenPayload {
  name: string;
  [key: string]: unknown;
}
