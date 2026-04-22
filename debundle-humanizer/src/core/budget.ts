import type { BudgetState } from "./types.js";

export function parseBudget(raw?: string): BudgetState | undefined {
  if (!raw) {
    return undefined;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return undefined;
  }

  if (trimmed.startsWith("$")) {
    const limit = Number(trimmed.slice(1));
    if (!Number.isFinite(limit) || limit <= 0) {
      throw new Error(`Invalid USD budget: ${raw}`);
    }
    return {
      kind: "usd",
      limit,
      consumed: 0,
    };
  }

  const match = trimmed.match(/^(\d+(?:\.\d+)?)([kKmM])?$/);
  if (!match) {
    throw new Error(`Invalid token budget: ${raw}`);
  }

  const base = Number(match[1]);
  const suffix = match[2]?.toLowerCase();
  const multiplier = suffix === "m" ? 1_000_000 : suffix === "k" ? 1_000 : 1;

  return {
    kind: "tokens",
    limit: base * multiplier,
    consumed: 0,
  };
}

export function estimateTokens(text: string): number {
  return Math.max(1, Math.ceil(text.length / 4));
}

export function canSpendBudget(budget: BudgetState | undefined, units: number): boolean {
  if (!budget) {
    return true;
  }
  return budget.consumed + units <= budget.limit;
}

export function spendBudget(budget: BudgetState | undefined, units: number): void {
  if (!budget) {
    return;
  }
  budget.consumed += units;
}
