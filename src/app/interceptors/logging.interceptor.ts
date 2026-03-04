import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs';

// Logs outgoing HTTP requests and incoming responses
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const started = Date.now();
  console.log(`→ ${req.method} ${req.url}`);

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event.type !== 0) { // Skip the initial "sent" event
          const elapsed = Date.now() - started;
          console.log(`← ${req.method} ${req.url} (${elapsed}ms)`);
        }
      },
      error: (error) => {
        const elapsed = Date.now() - started;
        console.error(`✗ ${req.method} ${req.url} failed (${elapsed}ms)`, error);
      },
    })
  );
};
