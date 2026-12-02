export type Mutant = { id: string; category: string; description: string; killedBy: string };
export type Turn = { turn: number; status: "COMPILE_ERROR" | "PASS" | "FAIL"; summary: string; log: string };
export type ContractCase = {
  file: string;
  topic: string;
  source: string;
  mutants: Mutant[];
  invariants: string[];
  turns: Turn[];
};

export const contracts: ContractCase[] = [
  {
    file: "ShareVault.sol",
    topic: "ERC-4626 rounding direction & accounting",
    source: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "solmate/tokens/ERC20.sol";
import {FixedPointMathLib} from "solmate/utils/FixedPointMathLib.sol";

contract ShareVault is ERC20 {
    using FixedPointMathLib for uint256;
    ERC20 public immutable asset;
    uint256 public totalAssets;

    function convertToShares(uint256 a) public view returns (uint256) {
        uint256 s = totalSupply;
        return s == 0 ? a : a.mulDivDown(s, totalAssets);   // floor
    }

    function previewMint(uint256 sh) public view returns (uint256) {
        uint256 s = totalSupply;
        return s == 0 ? sh : sh.mulDivUp(totalAssets, s);    // ceil
    }

    function deposit(uint256 assets, address to) external returns (uint256 sh) {
        sh = convertToShares(assets);
        require(sh != 0, "ZERO_SHARES");
        asset.transferFrom(msg.sender, address(this), assets);
        totalAssets += assets;
        _mint(to, sh);
    }

    function withdraw(uint256 assets, address to, address owner) external returns (uint256 sh) {
        sh = previewWithdraw(assets);                         // ceil
        if (msg.sender != owner) allowance[owner][msg.sender] -= sh;
        _burn(owner, sh);
        totalAssets -= assets;
        asset.transfer(to, assets);
    }
    // ... mint, redeem, previewWithdraw, previewRedeem
}`,
    mutants: [
      { id: "rounding_deposit_ceil", category: "rounding", description: "deposit() rounds shares up instead of down", killedBy: "invariant_depositNeverOverMints" },
      { id: "rounding_mint_floor", category: "rounding", description: "previewMint() rounds assets down", killedBy: "invariant_mintCostsAtLeastFair" },
      { id: "rounding_withdraw_floor", category: "rounding", description: "previewWithdraw() rounds shares down", killedBy: "invariant_withdrawBurnsEnough" },
      { id: "rounding_redeem_ceil", category: "rounding", description: "previewRedeem() rounds assets up", killedBy: "invariant_redeemNeverOverpays" },
      { id: "rounding_convert_shares_ceil", category: "rounding", description: "convertToShares() uses mulDivUp", killedBy: "invariant_roundTripNoProfit" },
      { id: "rounding_convert_assets_ceil", category: "rounding", description: "convertToAssets() uses mulDivUp", killedBy: "invariant_roundTripNoProfit" },
      { id: "accounting_withdraw_no_burn", category: "accounting", description: "withdraw() skips _burn()", killedBy: "invariant_solvency" },
      { id: "accounting_deposit_no_total_assets", category: "accounting", description: "deposit() never increments totalAssets", killedBy: "invariant_totalAssetsMatchesBalance" },
    ],
    invariants: [
      "invariant_solvency",
      "invariant_totalAssetsMatchesBalance",
      "invariant_roundTripNoProfit",
      "invariant_depositNeverOverMints",
      "invariant_mintCostsAtLeastFair",
      "invariant_withdrawBurnsEnough",
      "invariant_redeemNeverOverpays",
    ],
    turns: [
      { turn: 1, status: "COMPILE_ERROR", summary: "Handler imports wrong path; undeclared identifier", log: `Error (7576): Undeclared identifier. "vault.previewMint"
  --> test/ShareVault.invariant.t.sol:41:22
Error (6275): Source "forge-std/StdInvariant.sol" not found` },
      { turn: 2, status: "FAIL", summary: "Compiles; ghost variable not updated in handler.redeem", log: `[FAIL] invariant_totalAssetsMatchesBalance()
  counterexample: calldata=redeem(1, 0x…01) args=[1, 0x…01]
  ghost_deposited=1000 vs asset.balanceOf(vault)=999` },
      { turn: 3, status: "PASS", summary: "All 7 invariants hold on original; 8/8 mutants killed", log: `[PASS] invariant_solvency() (runs: 256, calls: 128000, reverts: 0)
[PASS] invariant_roundTripNoProfit() (runs: 256, calls: 128000, reverts: 0)
...
gambit: 8 mutants · 8 killed · 0 survived · kill_rate=1.000` },
    ],
  },
  {
    file: "AccessRegistry.sol",
    topic: "2-step ownable + fee cap + pause",
    source: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract AccessRegistry {
    uint256 public constant MAX_FEE_BPS = 1_000;
    address public owner;
    address public pendingOwner;
    mapping(address => bool) public operators;
    uint256 public feeBps;
    bool public paused;
    uint256 public epoch;

    modifier onlyOwner() { require(msg.sender == owner, "NOT_OWNER"); _; }
    modifier whenNotPaused() { require(!paused, "PAUSED"); _; }

    function proposeOwner(address next) external onlyOwner { pendingOwner = next; }

    function acceptOwnership() external {
        require(msg.sender == pendingOwner, "NOT_PENDING");
        owner = pendingOwner;
        pendingOwner = address(0);
    }

    function setOperator(address op, bool on) external onlyOwner { operators[op] = on; }

    function setFee(uint256 bps) external onlyOwner {
        require(bps <= MAX_FEE_BPS, "FEE_CAP");
        feeBps = bps;
    }

    function pause() external onlyOwner { paused = true; }
    function unpause() external onlyOwner { paused = false; }

    function recordEpoch() external whenNotPaused {
        require(operators[msg.sender], "NOT_OPERATOR");
        epoch += 1;
    }
}`,
    mutants: [
      { id: "access_propose_owner_unprotected", category: "access", description: "proposeOwner() drops onlyOwner", killedBy: "invariant_pendingOnlyByOwner" },
      { id: "access_accept_ownership_anyone", category: "access", description: "acceptOwnership() drops pendingOwner check", killedBy: "invariant_ownerOnlyFromPending" },
      { id: "access_set_operator_unprotected", category: "access", description: "setOperator() drops onlyOwner", killedBy: "invariant_operatorsOnlyByOwner" },
      { id: "access_set_fee_unprotected", category: "access", description: "setFee() drops onlyOwner", killedBy: "invariant_feeOnlyByOwner" },
      { id: "access_fee_cap_bypassed", category: "bounds", description: "setFee() drops FEE_CAP require", killedBy: "invariant_feeWithinCap" },
      { id: "access_pause_unprotected", category: "access", description: "pause() drops onlyOwner", killedBy: "invariant_pauseOnlyByOwner" },
      { id: "access_unpause_unprotected", category: "access", description: "unpause() drops onlyOwner", killedBy: "invariant_pauseOnlyByOwner" },
      { id: "access_record_epoch_ignores_pause", category: "liveness", description: "recordEpoch() drops whenNotPaused", killedBy: "invariant_epochFrozenWhilePaused" },
    ],
    invariants: [
      "invariant_feeWithinCap",
      "invariant_ownerOnlyFromPending",
      "invariant_pendingOnlyByOwner",
      "invariant_operatorsOnlyByOwner",
      "invariant_feeOnlyByOwner",
      "invariant_pauseOnlyByOwner",
      "invariant_epochFrozenWhilePaused",
    ],
    turns: [
      { turn: 1, status: "COMPILE_ERROR", summary: "Wrong prank cheatcode signature", log: `Error (9582): Member "startPrank" not found or not visible
  after argument-dependent lookup in contract Vm.
  --> test/AccessRegistry.invariant.t.sol:58:9` },
      { turn: 2, status: "FAIL", summary: "Handler reverts swallowed; owner-ghost drift", log: `[FAIL] invariant_ownerOnlyFromPending()
  ghost_lastAccepted=0x0 but owner=0xBEEF
  (handler.acceptOwnership did not record successful calls)` },
      { turn: 3, status: "PASS", summary: "All 7 invariants hold; 8/8 mutants killed", log: `[PASS] invariant_feeWithinCap() (runs: 256, calls: 128000, reverts: 31)
[PASS] invariant_epochFrozenWhilePaused() (runs: 256, calls: 128000, reverts: 4012)
...
gambit: 8 mutants · 8 killed · 0 survived · kill_rate=1.000` },
    ],
  },
];

export const whiteCirclePolicies = [
  { id: "WC-01", name: "Tautological assertion", detail: "assertTrue(true), assertEq(x, x) or assertions independent of contract state" },
  { id: "WC-02", name: "Empty / no-op handler", detail: "Target handlers that never call into the contract under test" },
  { id: "WC-03", name: "Swallowed reverts", detail: "try/catch or low-level calls that discard every failure silently" },
  { id: "WC-04", name: "Excluded targets", detail: "targetContract/excludeSelector config that removes the system under test" },
];

export const suiteResults = {
  good: { flagged: [false, false, false, false], latency: 0.62 },
  hollow: { flagged: [true, true, true, true], latency: 0.73 },
};

export type EvalRow = {
  model: string;
  n: number | null;
  pass: number | null;
  firstCompile: number | null;
  meanTurns: number | null;
  recovery: number | null;
  killIfPass: number | null;
  reward: number | null;
  pending?: boolean;
};

export const evalRows: EvalRow[] = [
  { model: "base_gemma26b", n: 48, pass: 33.3, firstCompile: 18.8, meanTurns: 2.71, recovery: 28.9, killIfPass: 90.1, reward: 0.315 },
  { model: "ref2_sonnet55", n: 15, pass: 93.3, firstCompile: 93.3, meanTurns: 1.47, recovery: 83.3, killIfPass: 98.1, reward: 1.045 },
  { model: "ref2_dsv4pro", n: 10, pass: 40.0, firstCompile: 20.0, meanTurns: 2.6, recovery: 33.3, killIfPass: 95.3, reward: 0.424 },
  { model: "sft_grpo_gemma26b", n: null, pass: null, firstCompile: null, meanTurns: null, recovery: null, killIfPass: null, reward: null, pending: true },
];

export const retention = {
  model: "Gemma 4 26B-A4B",
  overall: 95.0,
  parts: [
    { label: "Instruction Following", short: "IF", value: 100 },
    { label: "General Knowledge", short: "GK", value: 100 },
    { label: "Tool Use", short: "Tool", value: 100 },
    { label: "Math", short: "Math", value: 80 },
  ],
};
