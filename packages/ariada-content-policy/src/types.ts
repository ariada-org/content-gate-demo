// SPDX-FileCopyrightText: 2026 Agonist Development AB
// SPDX-License-Identifier: EUPL-1.2

// Content-policy types. A profile composes one or more rule-packs and evaluates
// a piece of text destined for a target surface, producing a GateDecision-shaped
// verdict (pass / warn / fail + reasons). The output contract mirrors the
// accessibility GateDecision so consumers and the dashboard read one shape.

/** Action taken when a rule matches — mirrors the a11y PolicyAction. */
export type PolicyAction = 'fail' | 'warn' | 'info';

/** Aggregate verdict — mirrors the a11y GateDecision result. */
export type GateResult = 'pass' | 'warn' | 'fail';

/**
 * One content rule. `patterns` are anchored case-insensitive regular-expression
 * sources tested against each line of content (deterministic tier). The optional
 * `semantic` flag marks a rule whose real detection is the semantic tier
 * (pgvector similarity + subscription gauntlet) — wired in a later phase; the
 * deterministic patterns then act as a cheap pre-filter only.
 */
export interface ContentRule {
  id: string;
  description: string;
  action: PolicyAction;
  category: string;
  /** Regex sources (tested case-insensitive). */
  patterns: string[];
  /** Reserved for the semantic tier (phase 1b/2). */
  semantic?: boolean;
}

/** A reusable, composable set of rules (e.g. `no-secrets`, `oss-surface`). */
export interface RulePack {
  id: string;
  description: string;
  rules: ContentRule[];
}

/**
 * A profile selects which packs apply to a target surface and carries a
 * class-level allow-list of literal strings that are never flagged (e.g.
 * widely-known abbreviations). Allow-list wins over any rule match.
 */
export interface ContentProfile {
  id: string;
  surface: string;
  /** Pack ids composed in order; later packs can only add, not remove. */
  packs: string[];
  /** Literal strings exempt from all rules (case-insensitive). */
  allowlist?: string[];
}

/** One matched rule occurrence. */
export interface ContentFinding {
  ruleId: string;
  packId: string;
  action: PolicyAction;
  category: string;
  matchedText: string;
  line: number;
  /** Stable content-span fingerprint (used by the reverter regression baseline). */
  fingerprint: string;
}

/** GateDecision-shaped verdict (the reused output contract). */
export interface ContentGateDecision {
  result: GateResult;
  profileId: string;
  surface: string;
  findings: ContentFinding[];
  counts: { fail: number; warn: number; info: number; allowlisted: number };
}
