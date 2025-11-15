// src/auth/jwt-auth.guard.ts
import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  // optionally we can override handleRequest to customize errors
  handleRequest(err, user, info) {
    if (err || !user) {
      return null; // Nest will transform to 401 via thrown AuthGuard if you throw here
    }
    return user;
  }
}
