import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}


export interface JwtPayload {
  sub: string;
  email: string;
  jti: string;
  role: string;
}
