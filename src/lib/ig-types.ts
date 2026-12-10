export type GemmaArmKey = "base" | "prompted" | "ck12" | "e2";
export type CodeArmKey = "base" | "prompted" | "e2" | "deepseek";

export interface Meta {
  title: string;
  subtitle: string;
  teamLead: string;
  baseModel: string;
  adapterRepo: string;
  datasetRepo: string;
  writeupSpace: string;
  forkRepo: string;
  xPost: string;
  totalSpendUsd: number;
  promptTokensSaved: number;
}

export interface Comparison {
  pp: number;
  ci95: number[];
  p: number;
  n?: number;
  wins?: number;
  losses?: number;
  ties?: number;
}

export interface StageEArm {
  kill: number;
  perSeed: number[];
  valid?: number;
  compile?: number;
  firstPass?: number;
  turns?: number;
  note?: string;
}

export interface MeanSeeds {
  mean: number;
  per_seed: number[];
}

export interface StageFArm {
  kill: number;
  per_seed: number[];
  valid: number;
  compile: number;
  first_pass: number;
}

export interface StageFBlock {
  n: number;
  arms: Record<string, StageFArm>;
  comparisons: Record<string, Comparison>;
}

export interface Summary {
  stageE: {
    targets: number;
    episodesPerArm: number;
    arms: Record<string, StageEArm>;
    comparisons: Record<string, Comparison>;
    byFamily: Record<string, { n: number; base: number; prompted: number; ck12: number; e2_ep1: number }>;
  };
  defaultSplit: {
    targets: number;
    episodesPerArm: number;
    arms: Record<string, { kill: MeanSeeds; valid?: MeanSeeds; compile?: MeanSeeds; first_turn_valid?: MeanSeeds }>;
    paired: Record<string, { diff_pp: number; ci95: number[]; contracts_better: number; contracts_worse: number; [k: string]: unknown }>;
  };
  stageF: { totalTargets: number; allTargets: StageFBlock; thirdParty: StageFBlock; [k: string]: unknown };
  retrains: {
    runs: { name: string; killS0: number; validS0: number; compileS0: number; kill3Seed: number | null }[];
    meanAllFourS0: number;
    meanThreeRetrainsS0: number;
  };
  generalCheck: {
    thinkingOff: { bench: string; base: number; ck12?: number; e2_ep1: number; diff: number }[];
    mmluFull14k: { n: number; acc: number };
    thinkingOnWarning: { bench: string; base: number; e2_ep1: number; diff: number }[];
    note: string;
  };
  whiteCircle: {
    totalPassingAudited: number;
    clean: number;
    onePolicyFlagged: number;
    twoPolicyFlagged: number;
    zeroStatusErrors: number;
    excludedAfterCuts: number;
    smpoCleanVsHollowPairs: number;
    totalSmpoPairs: number;
    policies: string[];
  };
}

export interface CodeArm {
  killed: number;
  graded: number;
  kill_pct: number;
  compiled: boolean;
  passed: boolean;
  turns: number;
  stages: string[];
  code: string;
}

export interface MutantDiff {
  mutant_id: string;
  file: string;
  function: string;
  before: string;
  after: string;
  context_above: string;
  context_below: string;
  explanation: string;
}

export interface WorkedExample {
  id: string;
  split: string;
  title: string;
  subtitle: string;
  category: string;
  seed_shown: number;
  graded: number;
  per_seed_killed: Record<GemmaArmKey, number[]>;
  mutant_diff?: MutantDiff | null;
  note?: string;
  arms: Partial<Record<CodeArmKey, CodeArm | null>>;
}

export interface GemmaCell {
  k: number[];
  m: number;
  v: number;
  c: number;
  t: number;
  st0: string[];
}

export interface DsCell {
  m: number;
  v: number;
  c: number;
  t: number;
  st0: string[];
}

export interface ContractRow {
  id: string;
  sp: "stageE" | "stageF";
  fam: string;
  mut: number;
  base: GemmaCell;
  prompted: GemmaCell;
  ck12: GemmaCell;
  e2: GemmaCell;
  ds?: DsCell;
}

export interface IgData {
  meta: Meta;
  summary: Summary;
  workedExamples: WorkedExample[];
  contracts: ContractRow[];
}
