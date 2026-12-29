import type { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from "rxjs";

export interface ProblemDetailPayload {
  title?: string;
  detail?: string;
  status?: number;
  errors?: Record<string, string>;
}

/** Extract a concise human-readable message from an RFC 7807 ProblemDetail response. */
export function extractProblemMessage(status: number, body: unknown): string {
  if (body && typeof body === "object") {
    const pd = body as ProblemDetailPayload;
    if (pd.errors && typeof pd.errors === "object") {
      const first = Object.entries(pd.errors)[0];
      if (first) {
        return `${first[0]}: ${first[1]}`;
      }
    }
    if (pd.detail) {
      return pd.detail;
    }
    if (pd.title) {
      return pd.title;
    }
  }
  return `HTTP ${status} error`;
}

/** Attach X-Request-Id correlation header and normalize ProblemDetail errors. */
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const correlationId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}`;

  const cloned = req.clone({
    setHeaders: {
      "X-Request-Id": correlationId,
    },
  });

  return next(cloned).pipe(
    catchError((err: HttpErrorResponse) => {
      const message = extractProblemMessage(err.status, err.error);
      return throwError(() => new Error(message));
    }),
  );
};
