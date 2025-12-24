import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
  } from '@nestjs/common';
  import { Observable } from 'rxjs';
  
  @Injectable()
  export class StripDeletedAtInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
      const request = context.switchToHttp().getRequest();
  
      if (request.body && request.body.deletedAt) {
        delete request.body.deletedAt; // 🚫 eliminamos la propiedad
      }
  
      return next.handle();
    }
  }