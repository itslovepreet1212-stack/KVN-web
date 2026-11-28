import type { Fact } from "@/content/site";
import { confirmed } from "@/content/site";

type ConfirmGuardProps<T> = {
  /** The fact to check — from content/site.ts. */
  fact: Fact<T>;
  /** Rendered only when the fact is confirmed and has a value. */
  children: (value: T) => React.ReactNode;
  /** Rendered when the fact is hidden (nothing by default). */
  fallback?: React.ReactNode;
};

/**
 * Renders children only when the owner has confirmed the fact.
 * This is how every unconfirmed value stays off the site.
 */
export function ConfirmGuard<T>({ fact, children, fallback = null }: ConfirmGuardProps<T>) {
  const value = confirmed(fact);
  if (value === null) return <>{fallback}</>;
  return <>{children(value)}</>;
}
