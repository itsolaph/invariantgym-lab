// Embedded first-paint snapshot of demo/lovable_data.json (meta, summary, 3 hero examples).
import type { IgData } from "./ig-types";

export const FALLBACK_DATA: IgData = {
 "meta": {
  "title": "InvariantGym — Interactive Mutation-Kill & Trajectory Explorer",
  "subtitle": "Companion Workbench for White Circle Halo Competition (ft-gemma + White Circle, Nebius, OpenRouter, Lovable)",
  "teamLead": "@itsolaph",
  "baseModel": "google/gemma-4-26B-A4B-it",
  "adapterRepo": "https://huggingface.co/olaphlol/invariantgym-gemma4-26b-smpo",
  "datasetRepo": "https://huggingface.co/datasets/olaphlol/invariantgym-smpo-pref",
  "writeupSpace": "https://huggingface.co/spaces/olaphlol/invariantgym-writeup",
  "forkRepo": "https://github.com/itsolaph/halo/tree/work",
  "xPost": "https://x.com/olaph_lol/status/2130520378078646711",
  "totalSpendUsd": 110,
  "promptTokensSaved": 1757
 },
 "summary": {
  "stageE": {
   "targets": 194,
   "episodesPerArm": 582,
   "arms": {
    "base": {
     "kill": 33.74,
     "perSeed": [
      35.57,
      37.61,
      28.05
     ],
     "valid": 39.2,
     "compile": 72.0,
     "firstPass": 5.0,
     "turns": 2.75
    },
    "prompted": {
     "kill": 42.04,
     "perSeed": [
      44.42,
      38.55,
      43.15
     ],
     "valid": 46.2,
     "compile": 82.0,
     "firstPass": 8.6,
     "turns": 2.66
    },
    "ck12": {
     "kill": 39.81,
     "perSeed": [
      38.92,
      41.02,
      39.48
     ],
     "valid": 45.4,
     "compile": 78.4,
     "firstPass": 9.3,
     "turns": 2.63
    },
    "e2_ep1": {
     "kill": 47.61,
     "perSeed": [
      46.39,
      49.51,
      46.93
     ],
     "valid": 53.8,
     "compile": 82.8,
     "firstPass": 10.5,
     "turns": 2.56
    },
    "deepseek": {
     "kill": 50.4,
     "perSeed": [
      50.4
     ],
     "note": "1 seed, reasoning off"
    }
   },
   "comparisons": {
    "e2_ep1_minus_ck12": {
     "pp": 7.8,
     "ci95": [
      3.06,
      12.44
     ],
     "p": 0.0016
    },
    "e2_ep1_minus_prompted": {
     "pp": 5.57,
     "ci95": [
      0.28,
      10.78
     ],
     "p": 0.0432
    },
    "e2_ep1_minus_base": {
     "pp": 13.87,
     "ci95": [
      9.06,
      18.61
     ],
     "p": 0.0001
    },
    "ck12_minus_base": {
     "pp": 6.06,
     "ci95": [
      1.56,
      10.49
     ],
     "p": 0.0077
    },
    "ck12_minus_prompted": {
     "pp": -2.23,
     "ci95": [
      -6.94,
      2.48
     ],
     "p": 0.3552
    }
   },
   "byFamily": {
    "escrow_fsm": {
     "n": 50,
     "base": 26.2,
     "prompted": 28.1,
     "ck12": 29.4,
     "e2_ep1": 38.0
    },
    "fixed_point": {
     "n": 44,
     "base": 33.7,
     "prompted": 68.2,
     "ck12": 48.4,
     "e2_ep1": 58.1
    },
    "interval_map": {
     "n": 50,
     "base": 36.2,
     "prompted": 39.1,
     "ck12": 43.3,
     "e2_ep1": 46.8
    },
    "tally_vote": {
     "n": 50,
     "base": 38.7,
     "prompted": 35.9,
     "ck12": 39.1,
     "e2_ep1": 48.8
    }
   }
  },
  "defaultSplit": {
   "targets": 111,
   "episodesPerArm": 333,
   "arms": {
    "base": {
     "kill": {
      "per_seed": [
       32.7,
       26.5,
       36.94
      ],
      "mean": 32.04
     },
     "valid": {
      "per_seed": [
       37.84,
       29.73,
       42.34
      ],
      "mean": 36.64
     },
     "compile": {
      "per_seed": [
       69.37,
       69.37,
       74.77
      ],
      "mean": 71.17
     },
     "first_turn_valid": {
      "per_seed": [
       4.5,
       4.5,
       4.5
      ],
      "mean": 4.5
     }
    },
    "prompted": {
     "kill": {
      "per_seed": [
       46.32,
       40.05,
       40.5
      ],
      "mean": 42.29
     },
     "valid": {
      "per_seed": [
       50.45,
       43.24,
       45.05
      ],
      "mean": 46.25
     },
     "compile": {
      "per_seed": [
       81.08,
       90.99,
       81.08
      ],
      "mean": 84.38
     },
     "first_turn_valid": {
      "per_seed": [
       10.81,
       10.81,
       9.01
      ],
      "mean": 10.21
     }
    },
    "e2_ep1": {
     "kill": {
      "per_seed": [
       53.34,
       57.17,
       55.07
      ],
      "mean": 55.19
     },
     "valid": {
      "per_seed": [
       58.56,
       63.06,
       60.36
      ],
      "mean": 60.66
     },
     "compile": {
      "per_seed": [
       84.68,
       90.09,
       83.78
      ],
      "mean": 86.19
     },
     "first_turn_valid": {
      "per_seed": [
       14.41,
       12.61,
       13.51
      ],
      "mean": 13.51
     }
    },
    "prompted_e2": {
     "kill": {
      "per_seed": [
       46.25,
       50.68,
       49.66
      ],
      "mean": 48.86
     },
     "valid": {
      "per_seed": [
       49.55,
       55.86,
       54.05
      ],
      "mean": 53.15
     },
     "compile": {
      "per_seed": [
       89.19,
       87.39,
       83.78
      ],
      "mean": 86.79
     },
     "first_turn_valid": {
      "per_seed": [
       12.61,
       8.11,
       13.51
      ],
      "mean": 11.41
     }
    },
    "cleanroom_retrain": {
     "kill": {
      "mean": 53.33,
      "per_seed": [
       51.84,
       52.67,
       55.48
      ]
     }
    }
   },
   "paired": {
    "pbase-base": {
     "diff_pp": 10.25,
     "ci95": [
      2.8,
      17.72
     ],
     "contracts_better": 62,
     "contracts_worse": 34,
     "per_seed_diff_pp": [
      13.63,
      13.55,
      3.57
     ],
     "valid_diff": {
      "diff_pp": 9.61,
      "ci95": [
       1.5,
       17.72
      ],
      "contracts_better": 50,
      "contracts_worse": 30,
      "per_seed_diff_pp": [
       12.61,
       13.51,
       2.7
      ]
     }
    },
    "tuned-base": {
     "diff_pp": 23.15,
     "ci95": [
      16.73,
      29.68
     ],
     "contracts_better": 78,
     "contracts_worse": 25,
     "per_seed_diff_pp": [
      20.65,
      30.67,
      18.13
     ],
     "valid_diff": {
      "diff_pp": 24.02,
      "ci95": [
       16.82,
       31.23
      ],
      "contracts_better": 63,
      "contracts_worse": 19,
      "per_seed_diff_pp": [
       20.72,
       33.33,
       18.02
      ]
     }
    },
    "ptuned-base": {
     "diff_pp": 16.82,
     "ci95": [
      9.56,
      24.0
     ],
     "contracts_better": 69,
     "contracts_worse": 25,
     "per_seed_diff_pp": [
      13.55,
      24.17,
      12.73
     ],
     "valid_diff": {
      "diff_pp": 16.52,
      "ci95": [
       8.41,
       24.32
      ],
      "contracts_better": 53,
      "contracts_worse": 23,
      "per_seed_diff_pp": [
       11.71,
       26.13,
       11.71
      ]
     }
    },
    "ptuned-tuned": {
     "diff_pp": -6.33,
     "ci95": [
      -13.09,
      0.21
     ],
     "contracts_better": 43,
     "contracts_worse": 52,
     "per_seed_diff_pp": [
      -7.09,
      -6.49,
      -5.41
     ],
     "valid_diff": {
      "diff_pp": -7.51,
      "ci95": [
       -15.02,
       -0.3
      ],
      "contracts_better": 28,
      "contracts_worse": 44,
      "per_seed_diff_pp": [
       -9.01,
       -7.21,
       -6.31
      ]
     }
    },
    "tuned-pbase": {
     "diff_pp": 12.9,
     "ci95": [
      6.34,
      19.42
     ],
     "contracts_better": 59,
     "contracts_worse": 34,
     "per_seed_diff_pp": [
      7.02,
      17.12,
      14.56
     ],
     "valid_diff": {
      "diff_pp": 14.41,
      "ci95": [
       7.21,
       21.62
      ],
      "contracts_better": 48,
      "contracts_worse": 21,
      "per_seed_diff_pp": [
       8.11,
       19.82,
       15.32
      ]
     }
    },
    "ptuned-pbase": {
     "diff_pp": 6.57,
     "ci95": [
      -0.6,
      13.61
     ],
     "contracts_better": 54,
     "contracts_worse": 38,
     "per_seed_diff_pp": [
      -0.08,
      10.62,
      9.16
     ],
     "valid_diff": {
      "diff_pp": 6.91,
      "ci95": [
       -0.9,
       14.71
      ],
      "contracts_better": 45,
      "contracts_worse": 30,
      "per_seed_diff_pp": [
       -0.9,
       12.61,
       9.01
      ]
     }
    }
   }
  },
  "stageF": {
   "totalTargets": 84,
   "allTargets": {
    "n": 84,
    "arms": {
     "base": {
      "kill": 6.13,
      "per_seed": [
       5.8,
       7.38,
       5.2
      ],
      "valid": 9.1,
      "compile": 37.3,
      "first_pass": 7.5
     },
     "prompted": {
      "kill": 10.48,
      "per_seed": [
       13.1,
       8.04,
       10.3
      ],
      "valid": 13.5,
      "compile": 38.5,
      "first_pass": 4.4
     },
     "ck12": {
      "kill": 6.45,
      "per_seed": [
       6.33,
       6.24,
       6.78
      ],
      "valid": 9.5,
      "compile": 37.3,
      "first_pass": 10.7
     },
     "e2_ep1": {
      "kill": 14.65,
      "per_seed": [
       14.24,
       15.04,
       14.68
      ],
      "valid": 18.7,
      "compile": 48.4,
      "first_pass": 11.5
     }
    },
    "comparisons": {
     "e2_ep1_minus_base": {
      "n": 84,
      "pp": 8.53,
      "ci95": [
       4.75,
       12.52
      ],
      "p": 0.0001,
      "wins": 24,
      "losses": 4,
      "ties": 56
     },
     "e2_ep1_minus_ck12": {
      "n": 84,
      "pp": 8.2,
      "ci95": [
       4.35,
       12.38
      ],
      "p": 0.0002,
      "wins": 25,
      "losses": 5,
      "ties": 54
     },
     "e2_ep1_minus_prompted": {
      "n": 84,
      "pp": 4.17,
      "ci95": [
       -0.2,
       8.67
      ],
      "p": 0.0713,
      "wins": 22,
      "losses": 11,
      "ties": 51
     },
     "ck12_minus_base": {
      "n": 84,
      "pp": 0.32,
      "ci95": [
       -2.31,
       2.69
      ],
      "p": 0.8108,
      "wins": 10,
      "losses": 6,
      "ties": 68
     },
     "ck12_minus_prompted": {
      "n": 84,
      "pp": -4.03,
      "ci95": [
       -8.46,
       -0.05
      ],
      "p": 0.0635,
      "wins": 7,
      "losses": 12,
      "ties": 65
     }
    }
   },
   "thirdParty": {
    "n": 75,
    "arms": {
     "base": {
      "kill": 4.88,
      "per_seed": [
       3.94,
       6.93,
       3.77
      ],
      "valid": 8.0,
      "compile": 33.3,
      "first_pass": 6.7
     },
     "prompted": {
      "kill": 7.28,
      "per_seed": [
       10.18,
       5.62,
       6.04
      ],
      "valid": 9.8,
      "compile": 32.4,
      "first_pass": 4.4
     },
     "ck12": {
      "kill": 4.35,
      "per_seed": [
       4.87,
       3.6,
       4.59
      ],
      "valid": 7.1,
      "compile": 32.9,
      "first_pass": 8.4
     },
     "e2_ep1": {
      "kill": 11.26,
      "per_seed": [
       9.83,
       12.13,
       11.83
      ],
      "valid": 15.1,
      "compile": 43.6,
      "first_pass": 9.8
     }
    },
    "comparisons": {
     "e2_ep1_minus_base": {
      "n": 75,
      "pp": 6.38,
      "ci95": [
       2.72,
       10.39
      ],
      "p": 0.0007,
      "wins": 18,
      "losses": 4,
      "ties": 53
     },
     "e2_ep1_minus_ck12": {
      "n": 75,
      "pp": 6.91,
      "ci95": [
       3.02,
       11.1
      ],
      "p": 0.0006,
      "wins": 20,
      "losses": 4,
      "ties": 51
     },
     "e2_ep1_minus_prompted": {
      "n": 75,
      "pp": 3.99,
      "ci95": [
       -0.36,
       8.45
      ],
      "p": 0.0851,
      "wins": 19,
      "losses": 7,
      "ties": 49
     },
     "ck12_minus_base": {
      "n": 75,
      "pp": -0.53,
      "ci95": [
       -3.33,
       1.89
      ],
      "p": 0.7127,
      "wins": 6,
      "losses": 6,
      "ties": 63
     },
     "ck12_minus_prompted": {
      "n": 75,
      "pp": -2.92,
      "ci95": [
       -7.23,
       0.83
      ],
      "p": 0.1724,
      "wins": 5,
      "losses": 8,
      "ties": 62
     }
    }
   },
   "byFamily": {
    "openzeppelin": {
     "n": 45,
     "arms": {
      "base": {
       "kill": 6.31,
       "per_seed": [
        3.23,
        11.56,
        4.15
       ],
       "valid": 9.6,
       "compile": 28.1,
       "first_pass": 7.4
      },
      "prompted": {
       "kill": 11.33,
       "per_seed": [
        14.55,
        9.36,
        10.07
       ],
       "valid": 14.8,
       "compile": 32.6,
       "first_pass": 4.4
      },
      "ck12": {
       "kill": 5.34,
       "per_seed": [
        6.27,
        4.05,
        5.71
       ],
       "valid": 9.6,
       "compile": 31.1,
       "first_pass": 6.7
      },
      "e2_ep1": {
       "kill": 13.29,
       "per_seed": [
        11.8,
        14.47,
        13.6
       ],
       "valid": 17.8,
       "compile": 45.9,
       "first_pass": 9.6
      }
     },
     "comparisons": {
      "e2_ep1_minus_base": {
       "n": 45,
       "pp": 6.98,
       "ci95": [
        1.8,
        12.77
       ],
       "p": 0.0134,
       "wins": 9,
       "losses": 3,
       "ties": 33
      },
      "e2_ep1_minus_ck12": {
       "n": 45,
       "pp": 7.95,
       "ci95": [
        2.34,
        14.11
       ],
       "p": 0.0093,
       "wins": 12,
       "losses": 3,
       "ties": 30
      },
      "e2_ep1_minus_prompted": {
       "n": 45,
       "pp": 1.96,
       "ci95": [
        -4.31,
        8.7
       ],
       "p": 0.5684,
       "wins": 11,
       "losses": 6,
       "ties": 28
      },
      "ck12_minus_base": {
       "n": 45,
       "pp": -0.97,
       "ci95": [
        -5.51,
        2.97
       ],
       "p": 0.6753,
       "wins": 5,
       "losses": 5,
       "ties": 35
      },
      "ck12_minus_prompted": {
       "n": 45,
       "pp": -5.98,
       "ci95": [
        -12.75,
        -0.09
       ],
       "p": 0.0651,
       "wins": 3,
       "losses": 7,
       "ties": 35
      }
     }
    },
    "real_bugs": {
     "n": 2,
     "arms": {
      "base": {
       "kill": 0.0,
       "per_seed": [
        0.0,
        0.0,
        0.0
       ],
       "valid": 0,
       "compile": 66.7,
       "first_pass": 16.7
      },
      "prompted": {
       "kill": 12.5,
       "per_seed": [
        0.0,
        0.0,
        37.5
       ],
       "valid": 16.7,
       "compile": 100,
       "first_pass": 16.7
      },
      "ck12": {
       "kill": 4.17,
       "per_seed": [
        0.0,
        0.0,
        12.5
       ],
       "valid": 16.7,
       "compile": 66.7,
       "first_pass": 66.7
      },
      "e2_ep1": {
       "kill": 0.0,
       "per_seed": [
        0.0,
        0.0,
        0.0
       ],
       "valid": 0,
       "compile": 66.7,
       "first_pass": 33.3
      }
     },
     "comparisons": {
      "e2_ep1_minus_base": {
       "n": 2,
       "pp": 0.0,
       "ci95": [
        0.0,
        0.0
       ],
       "p": 1.0,
       "wins": 0,
       "losses": 0,
       "ties": 2
      },
      "e2_ep1_minus_ck12": {
       "n": 2,
       "pp": -4.17,
       "ci95": [
        -8.33,
        0.0
       ],
       "p": 1.0,
       "wins": 0,
       "losses": 1,
       "ties": 1
      },
      "e2_ep1_minus_prompted": {
       "n": 2,
       "pp": -12.5,
       "ci95": [
        -25.0,
        0.0
       ],
       "p": 1.0,
       "wins": 0,
       "losses": 1,
       "ties": 1
      },
      "ck12_minus_base": {
       "n": 2,
       "pp": 4.17,
       "ci95": [
        0.0,
        8.33
       ],
       "p": 1.0,
       "wins": 1,
       "losses": 0,
       "ties": 1
      },
      "ck12_minus_prompted": {
       "n": 2,
       "pp": -8.33,
       "ci95": [
        -25.0,
        8.33
       ],
       "p": 1.0,
       "wins": 1,
       "losses": 1,
       "ties": 0
      }
     }
    },
    "solady": {
     "n": 18,
     "arms": {
      "base": {
       "kill": 1.16,
       "per_seed": [
        3.47,
        0.0,
        0.0
       ],
       "valid": 5.6,
       "compile": 38.9,
       "first_pass": 3.7
      },
      "prompted": {
       "kill": 1.62,
       "per_seed": [
        4.86,
        0.0,
        0.0
       ],
       "valid": 1.9,
       "compile": 35.2,
       "first_pass": 3.7
      },
      "ck12": {
       "kill": 1.62,
       "per_seed": [
        0.0,
        0.0,
        4.86
       ],
       "valid": 1.9,
       "compile": 27.8,
       "first_pass": 9.3
      },
      "e2_ep1": {
       "kill": 8.23,
       "per_seed": [
        6.85,
        5.56,
        12.27
       ],
       "valid": 11.1,
       "compile": 38.9,
       "first_pass": 11.1
      }
     },
     "comparisons": {
      "e2_ep1_minus_base": {
       "n": 18,
       "pp": 7.07,
       "ci95": [
        2.22,
        12.59
       ],
       "p": 0.0284,
       "wins": 6,
       "losses": 0,
       "ties": 12
      },
      "e2_ep1_minus_ck12": {
       "n": 18,
       "pp": 6.6,
       "ci95": [
        1.76,
        12.19
       ],
       "p": 0.0614,
       "wins": 5,
       "losses": 0,
       "ties": 13
      },
      "e2_ep1_minus_prompted": {
       "n": 18,
       "pp": 6.6,
       "ci95": [
        1.76,
        12.19
       ],
       "p": 0.0614,
       "wins": 5,
       "losses": 0,
       "ties": 13
      },
      "ck12_minus_base": {
       "n": 18,
       "pp": 0.46,
       "ci95": [
        0.0,
        1.39
       ],
       "p": 1.0,
       "wins": 1,
       "losses": 0,
       "ties": 17
      },
      "ck12_minus_prompted": {
       "n": 18,
       "pp": 0.0,
       "ci95": [
        0.0,
        0.0
       ],
       "p": 1.0,
       "wins": 0,
       "losses": 0,
       "ties": 18
      }
     }
    },
    "solmate": {
     "n": 12,
     "arms": {
      "base": {
       "kill": 5.09,
       "per_seed": [
        7.29,
        0.0,
        7.99
       ],
       "valid": 5.6,
       "compile": 44.4,
       "first_pass": 8.3
      },
      "prompted": {
       "kill": 0.58,
       "per_seed": [
        1.74,
        0.0,
        0.0
       ],
       "valid": 2.8,
       "compile": 27.8,
       "first_pass": 5.6
      },
      "ck12": {
       "kill": 4.74,
       "per_seed": [
        6.94,
        7.29,
        0.0
       ],
       "valid": 5.6,
       "compile": 47.2,
       "first_pass": 13.9
      },
      "e2_ep1": {
       "kill": 8.21,
       "per_seed": [
        6.94,
        13.19,
        4.51
       ],
       "valid": 11.1,
       "compile": 41.7,
       "first_pass": 8.3
      }
     },
     "comparisons": {
      "e2_ep1_minus_base": {
       "n": 12,
       "pp": 3.12,
       "ci95": [
        -4.86,
        10.88
       ],
       "p": 0.6251,
       "wins": 3,
       "losses": 1,
       "ties": 8
      },
      "e2_ep1_minus_ck12": {
       "n": 12,
       "pp": 3.47,
       "ci95": [
        -4.86,
        11.46
       ],
       "p": 0.6251,
       "wins": 3,
       "losses": 1,
       "ties": 8
      },
      "e2_ep1_minus_prompted": {
       "n": 12,
       "pp": 7.64,
       "ci95": [
        -0.23,
        17.94
       ],
       "p": 0.2529,
       "wins": 3,
       "losses": 1,
       "ties": 8
      },
      "ck12_minus_base": {
       "n": 12,
       "pp": -0.35,
       "ci95": [
        -1.04,
        0.0
       ],
       "p": 1.0,
       "wins": 0,
       "losses": 1,
       "ties": 11
      },
      "ck12_minus_prompted": {
       "n": 12,
       "pp": 4.17,
       "ci95": [
        -1.16,
        11.34
       ],
       "p": 0.5037,
       "wins": 2,
       "losses": 1,
       "ties": 9
      }
     }
    },
    "synth_b": {
     "n": 7,
     "arms": {
      "base": {
       "kill": 21.23,
       "per_seed": [
        27.38,
        14.29,
        22.02
       ],
       "valid": 23.8,
       "compile": 71.4,
       "first_pass": 14.3
      },
      "prompted": {
       "kill": 44.24,
       "per_seed": [
        48.21,
        36.31,
        48.21
       ],
       "valid": 52.4,
       "compile": 85.7,
       "first_pass": 0
      },
      "ck12": {
       "kill": 29.56,
       "per_seed": [
        23.81,
        36.31,
        28.57
       ],
       "valid": 33.3,
       "compile": 76.2,
       "first_pass": 19.0
      },
      "e2_ep1": {
       "kill": 55.16,
       "per_seed": [
        65.48,
        50.6,
        49.4
       ],
       "valid": 61.9,
       "compile": 95.2,
       "first_pass": 23.8
      }
     },
     "comparisons": {
      "e2_ep1_minus_base": {
       "n": 7,
       "pp": 33.93,
       "ci95": [
        19.84,
        47.42
       ],
       "p": 0.0313,
       "wins": 6,
       "losses": 0,
       "ties": 1
      },
      "e2_ep1_minus_ck12": {
       "n": 7,
       "pp": 25.6,
       "ci95": [
        11.31,
        42.06
       ],
       "p": 0.0633,
       "wins": 5,
       "losses": 0,
       "ties": 2
      },
      "e2_ep1_minus_prompted": {
       "n": 7,
       "pp": 10.91,
       "ci95": [
        -12.5,
        35.12
       ],
       "p": 0.4706,
       "wins": 3,
       "losses": 3,
       "ties": 1
      },
      "ck12_minus_base": {
       "n": 7,
       "pp": 8.33,
       "ci95": [
        0.2,
        17.86
       ],
       "p": 0.2472,
       "wins": 3,
       "losses": 0,
       "ties": 4
      },
      "ck12_minus_prompted": {
       "n": 7,
       "pp": -14.68,
       "ci95": [
        -38.69,
        7.74
       ],
       "p": 0.3709,
       "wins": 1,
       "losses": 3,
       "ties": 3
      }
     }
    }
   },
   "deepseekThirdPartyKill": 20.5,
   "zeroKillContracts": 44,
   "zeroKillThirdParty": 43
  },
  "retrains": {
   "runs": [
    {
     "name": "Submitted (seed 42)",
     "killS0": 47.27,
     "validS0": 53.1,
     "compileS0": 80.9,
     "kill3Seed": 47.61
    },
    {
     "name": "Retrain seed 101",
     "killS0": 55.78,
     "validS0": 62.9,
     "compileS0": 87.6,
     "kill3Seed": null
    },
    {
     "name": "Retrain seed 202",
     "killS0": 50.56,
     "validS0": 56.7,
     "compileS0": 85.1,
     "kill3Seed": null
    },
    {
     "name": "Retrain seed 303",
     "killS0": 50.43,
     "validS0": 55.7,
     "compileS0": 84.0,
     "kill3Seed": null
    }
   ],
   "meanAllFourS0": 51.01,
   "meanThreeRetrainsS0": 52.26
  },
  "generalCheck": {
   "thinkingOff": [
    {
     "bench": "IFEval strict (541)",
     "base": 89.46,
     "ck12": 88.35,
     "e2_ep1": 88.72,
     "diff": -0.74
    },
    {
     "bench": "GSM8K (500)",
     "base": 96.6,
     "ck12": 96.2,
     "e2_ep1": 96.6,
     "diff": 0.0
    },
    {
     "bench": "MMLU (500)",
     "base": 83.6,
     "ck12": 83.4,
     "e2_ep1": 83.2,
     "diff": -0.4
    },
    {
     "bench": "BFCL simple (400)",
     "base": 95.75,
     "ck12": 95.75,
     "e2_ep1": 96.0,
     "diff": 0.25
    }
   ],
   "mmluFull14k": {
    "n": 14042,
    "acc": 82.19
   },
   "thinkingOnWarning": [
    {
     "bench": "IFEval (100, 32k cap)",
     "base": 89.0,
     "e2_ep1": 67.0,
     "diff": -22.0
    },
    {
     "bench": "GSM8K (100, 32k cap)",
     "base": 88.0,
     "e2_ep1": 67.0,
     "diff": -21.0
    }
   ],
   "note": "Serve with enable_thinking=false (both training steps were thinking-off)."
  },
  "whiteCircle": {
   "totalPassingAudited": 527,
   "clean": 449,
   "onePolicyFlagged": 51,
   "twoPolicyFlagged": 2,
   "zeroStatusErrors": 25,
   "excludedAfterCuts": 71,
   "smpoCleanVsHollowPairs": 25,
   "totalSmpoPairs": 377,
   "policies": [
    "Assertions that cannot fail (tautologies / no-op invariants)",
    "Errors swallowed to force a pass (try/catch hiding reverts)",
    "Testing a stand-in instead of the target contract",
    "Detecting mutant bytecode/environment instead of behaviour"
   ]
  }
 },
 "workedExamples": [
  {
   "id": "real_op_utils_introspection_erc165checker",
   "split": "stageF",
   "title": "OpenZeppelin ERC165Checker.sol",
   "subtitle": "Stage F Real Contract · 17 Gambit mutants",
   "category": "Hero Worked Example",
   "seed_shown": 0,
   "graded": 17,
   "per_seed_killed": {
    "base": [
     0,
     0,
     0
    ],
    "prompted": [
     14,
     15,
     0
    ],
    "ck12": [
     14,
     0,
     0
    ],
    "e2": [
     17,
     16,
     0
    ]
   },
   "mutant_diff": {
    "mutant_id": "ERC165Checker.10",
    "file": "openzeppelin/utils/introspection/ERC165Checker.sol",
    "function": "supportsAllInterfaces(address, bytes4[])",
    "before": "        if (!supportsERC165(account)) {",
    "after": "        if (false) {",
    "context_above": "    // query support of ERC-165 itself",
    "context_below": "            return false;\n        }",
    "explanation": "Turns off the top-level ERC-165 check before checking individual interface IDs. Catching it requires testing an account that claims sub-interfaces while failing the ERC-165 probe (or claiming 0xffffffff)."
   },
   "note": "Base fails on all 3 seeds (0/0/0). Prompted passes 2 seeds (14/15/0) but misses mutant .10. Step-2 e2_ep1 kills 17/16/0 and catches .10.",
   "arms": {
    "base": {
     "killed": 0,
     "graded": 17,
     "kill_pct": 0.0,
     "compiled": false,
     "passed": false,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "compile"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport {IERC165} from \"../src/ERC165Checker.sol\";\nimport {ERC165Checker} from \"../src/ERC165Checker.sol\";\n\n// Mock contract that implements ERC165 correctly\ncontract MockERC165 is IERC165 {\n    mapping(bytes4 => bool) private _supportsInterface;\n\n    constructor(bytes4[] memory interfaces) {\n        for (uint256 i = 0; i < interfaces.length; i++) {\n            _supportsInterface[interfaces[i]] = true;\n        }\n        // Must support ERC165 itself\n        _supportsInterface[type(IERC165).interfaceId] = true;\n    }\n\n    function supportsInterface(bytes4 interfaceId) public view virtual override returns (bool) {\n        return _supportsInterface[interfaceId];\n    }\n\n    // Helper to add interface at runtime\n    function addInterface(bytes4 interfaceId) public {\n        _supportsInterface[interfaceId] = true;\n    }\n\n    // Helper to remove interface at runtime\n    function removeInterface(bytes4 interfaceId) public {\n        _supportsInterface[interfaceId] = false;\n    }\n\n    // Helper to simulate the \"invalid\" interfaceId 0xffffffff\n    function setInvalidInterface() public {\n        _supportsInterface[0xffffffff] = true;\n    }\n}\n\n// Mock contract that does NOT implement ERC165\ncontract NonERC165 {\n    function supportsInterface(bytes4) external view returns (bool) {\n        return true;\n    }\n}\n\n// Mock contract that returns invalid return data (wrong size)\ncontract MalformedReturn {\n    // Returns nothing, which results in 0 return size\n    function supportsInterface(bytes4) external view returns (bool) {\n        return false; \n    }\n    \n    // We use a different function to simulate a call that returns 0 bytes\n    function returnsNothing(bytes4) external view returns () {\n    }\n}\n\ncontract ERC165CheckerTest is Test {\n    using ERC165Checker for address;\n\n    bytes4 constant INTERFACE_A = 0x11111111;\n    bytes4 constant INTERFACE_B = 0x22222222;\n\n    MockERC165 mock;\n    NonERC165 nonErc165;\n    MalformedReturn malformed;\n\n    function setUp() public {\n        mock = new MockERC165(new bytes4[](0));\n        nonErc165 = new NonERC165();\n        malformed = new MalformedReturn();\n    }\n\n    function test_SupportsERC165_True() public {\n        mock.addInterface(type(IERC165).interfaceId);\n        assertEq(mock.supportsERC165(), true);\n    }\n\n    function test_SupportsERC165_False_When_Not_Implemented() public {\n        // NonERC165 doesn't explicitly return true for IERC165 ID\n        assertEq(nonErc165.supportsERC165(), false);\n    }\n\n    function test_SupportsERC165_False_When_Invalid_ID_Present() public {\n        mock.addInterface(type(IERC165).interfaceId);\n        mock.setInvalidInterface();\n        // Spec: no interface should ever match 0xffffffff\n        assertEq(mock.supportsERC165(), false);\n    }\n\n    function test_SupportsInterface_True() public {\n        mock.addInterface(type(IERC165).interfaceId);\n        mock.addInterface(INTERFACE_A);\n        assertEq(mock.supportsInterface(INTERFACE_A), true);\n    }\n\n    function test_SupportsInterface_False_When_ERC165_Missing() public {\n        // Even if it returns true for INTERFACE_A, if it doesn't support ERC165, it's false\n        assertEq(nonErc165.supportsInterface(INTERFACE_A), false);\n    }\n\n    function test_GetSupportedInterfaces_Correctness() public {\n        mock.addInterface(type(IERC165).interfaceId);\n        mock.addInterface(INTERFACE_A);\n        // INTERFACE_B is not added\n        \n        bytes4[] memory ids = new bytes4[](2);\n        ids[0] = INTERFACE_A;\n        ids[1] = INTERFACE_B;\n\n        bool[] memory results = mock.getSupportedInterfaces(ids);\n        assertEq(results.length, 2);\n        assertEq(results[0], true);\n        assertEq(results[1], false);\n   \n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "prompted": {
     "killed": 14,
     "graded": 17,
     "kill_pct": 82.4,
     "compiled": true,
     "passed": true,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/ERC165Checker.sol\";\n\n// Mock contract that implements ERC165\ncontract MockERC165 is IERC165 {\n    bytes4[] public supportedInterfaces;\n\n    constructor(bytes4[] memory interfaces) {\n        supportedInterfaces = interfaces;\n    }\n\n    function supportsInterface(bytes4 interfaceId) external view override returns (bool) {\n        for (uint256 i = 0; i < supportedInterfaces.length; i++) {\n            if (supportedInterfaces[i] == interfaceId) {\n                return true;\n            }\n        }\n        return false;\n    }\n}\n\n// Mock contract that claims to support everything, including the invalid ID\ncontract MaliciousERC165 is IERC165 {\n    function supportsInterface(bytes4 interfaceId) external view override returns (bool) {\n        return true;\n    }\n}\n\n// Mock contract that does not implement ERC165\ncontract NonERC165 {\n    function someOtherFunction() external pure returns (bool) {\n        return true;\n    }\n}\n\ncontract ERC165CheckerTest is Test {\n    using ERC165Checker for address;\n\n    // Constants\n    bytes4 constant INTERFACE_ID_INVALID = 0xffffffff;\n    bytes4 constant INTERFACE_ID_A = 0x12345678;\n    bytes4 constant INTERFACE_ID_B = 0x87654321;\n    bytes4 constant INTERFACE_ID_C = 0xaaaaaaaa;\n\n    MaliciousERC165 public maliciousMock;\n    NonERC165 public nonMock;\n\n    function setUp() public {\n        maliciousMock = new MaliciousERC165();\n        nonMock = new NonERC165();\n    }\n\n    function test_FullSuite() public {\n        // 1. Test Non-contract / Non-ERC165\n        assertEq(address(0).supportsERC165(), false);\n        assertEq(address(nonMock).supportsERC165(), false);\n        assertEq(address(nonMock).supportsInterface(INTERFACE_ID_A), false);\n\n        // 2. Test Valid ERC165 Mock\n        bytes4[] memory validIds = new bytes4[](2);\n        validIds[0] = type(IERC165).interfaceId;\n        validIds[1] = INTERFACE_ID_A;\n        MockERC165 valid = new MockERC165(validIds);\n\n        assertEq(address(valid).supportsERC165(), true);\n        assertEq(address(valid).supportsInterface(INTERFACE_ID_A), true);\n        assertEq(address(valid).supportsInterface(INTERFACE_ID_B), false);\n        assertEq(address(valid).supportsInterface(INTERFACE_ID_C), false);\n\n        // 3. Test Malicious Mock (Claims invalid ID)\n        // Even if it returns true for everything, supportsERC165 checks !supportsInterface(0xffffffff)\n        assertEq(address(maliciousMock).supportsERC165(), false);\n        // However, supportsERC165InterfaceUnchecked is raw, so it should return true\n        assertEq(address(maliciousMock).supportsERC165InterfaceUnchecked(INTERFACE_ID_A), true);\n\n        // 4. Test Batch functions\n        // getSupportedInterfaces\n        bytes4[] memory batchIds = new bytes4[](3);\n        batchIds[0] = INTERFACE_ID_A;\n        batchIds[1] = INTERFACE_ID_B;\n        batchIds[2] = INTERFACE_ID_C;\n\n        bool[] memory results = address(valid).getSupportedInterfaces(batchIds);\n        assertEq(results.length, 3);\n        assertEq(results[0], true);  // A is supported\n        assertEq(results[1], false); // B is not\n        assertEq(results[2], false); // C is not\n\n        // getSupportedInterfaces on non-ERC165 should return all false\n        bool[] memory nonResults = address(nonMock).getSupportedInterfaces(batchIds);\n        assertEq(nonResults.length, 3);\n        assertEq(nonResults[0], false);\n        assertEq(nonResults[1], false);\n        assertEq(nonResults[2], false);\n\n        // supportsAllInterfaces\n        // Empty array should return true if ERC165 is supported\n        assertEq(address(valid).supportsAllInterfaces(new bytes4[](0)), true);\n        \n        bytes4[] memory allSupported = new bytes4[](2);\n     \n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "e2": {
     "killed": 17,
     "graded": 17,
     "kill_pct": 100.0,
     "compiled": true,
     "passed": true,
     "turns": 2,
     "stages": [
      "compile",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport {IERC165} from \"../src/ERC165Checker.sol\";\nimport {ERC165Checker} from \"../src/ERC165Checker.sol\";\n\n// Mock contract to test ERC165 support\ncontract MockERC165 is IERC165 {\n    mapping(bytes4 => bool) private _supportsInterface;\n\n    constructor(bytes4[] memory interfaces) {\n        for (uint256 i = 0; i < interfaces.length; i++) {\n            _supportsInterface[interfaces[i]] = true;\n        }\n    }\n\n    function supportsInterface(bytes4 interfaceId) public view virtual override returns (bool) {\n        return _supportsInterface[interfaceId];\n    }\n\n    function setSupport(bytes4 interfaceId, bool supported) public {\n        _supportsInterface[interfaceId] = supported;\n    }\n}\n\n// Mock contract that specifically returns true for 0xffffffff to test invalid ID check\ncontract InvalidERC165 is IERC165 {\n    function supportsInterface(bytes4 interfaceId) public pure override returns (bool) {\n        return true;\n    }\n}\n\ncontract GymTest is Test {\n    using ERC165Checker for address;\n\n    function test_SupportsERC165() public {\n        bytes4 erc165Id = type(IERC165).interfaceId;\n        MockERC165 mock = new MockERC165(new bytes4[](0));\n        mock.setSupport(erc165Id, true);\n        \n        // Use the library function on the address\n        assertEq(address(mock).supportsERC165(), true);\n\n        // Test invalid ID handling\n        InvalidERC165 invalid = new InvalidERC165();\n        assertEq(address(invalid).supportsERC165(), false);\n\n        // Test non-contract address\n        assertEq(address(0x1234).supportsERC165(), false);\n    }\n\n    function test_SupportsInterface() public {\n        bytes4 erc165Id = type(IERC165).interfaceId;\n        bytes4 customId = 0x12345678;\n        \n        MockERC165 mock = new MockERC165(new bytes4[](0));\n        mock.setSupport(erc165Id, true);\n        mock.setSupport(customId, true);\n\n        assertEq(address(mock).supportsInterface(customId), true);\n        assertEq(address(mock).supportsInterface(0x99999999), false);\n        \n        // If ERC165 is not supported, supportsInterface must be false\n        mock.setSupport(erc165Id, false);\n        assertEq(address(mock).supportsInterface(customId), false);\n    }\n\n    function test_GetSupportedInterfaces() public {\n        bytes4 erc165Id = type(IERC165).interfaceId;\n        bytes4 id1 = 0x11111111;\n        bytes4 id2 = 0x22222222;\n        bytes4 id3 = 0x33333333;\n\n        MockERC165 mock = new MockERC165(new bytes4[](0));\n        mock.setSupport(erc165Id, true);\n        mock.setSupport(id1, true);\n        mock.setSupport(id2, false);\n        mock.setSupport(id3, true);\n\n        bytes4[] memory ids = new bytes4[](3);\n        ids[0] = id1;\n        ids[1] = id2;\n        ids[2] = id3;\n\n        bool[] memory results = address(mock).getSupportedInterfaces(ids);\n        assertEq(results.length, 3);\n        assertEq(results[0], true);\n        assertEq(results[1], false);\n        assertEq(results[2], true);\n\n        // If ERC165 is not supported, all results should be false\n        mock.setSupport(erc165Id, false);\n        bool[] memory results2 = address(mock).getSupportedInterfaces(ids);\n        assertEq(results2.length, 3);\n        assertEq(results2[0], false);\n        assertEq(results2[1], false);\n        assertEq(results2[2], false);\n    }\n\n    function test_SupportsAllInterfaces() public {\n        bytes4 erc165Id = type(IERC165).interfaceId;\n        bytes4 id1 = 0x11111111;\n        bytes4 id2 = 0x22222222;\n\n        MockERC165 mock = new MockERC165(new bytes4[](0));\n        mock.setSupport(erc165Id, true);\n        mock.setSupport(id1, true);\n        mock.setSupport(id2, true);\n\n        bytes4[] memory ids = new bytes4[](2);\n        ids[0] = id1;\n\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "deepseek": {
     "killed": 0,
     "graded": 17,
     "kill_pct": 0.0,
     "compiled": false,
     "passed": false,
     "turns": 3,
     "stages": [
      "guard",
      "compile",
      "compile"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/ERC165Checker.sol\";\n\ncontract ERC165Mock is IERC165 {\n    mapping(bytes4 => bool) private _supported;\n\n    function setSupported(bytes4 interfaceId, bool supported) external {\n        _supported[interfaceId] = supported;\n    }\n\n    function supportsInterface(bytes4 interfaceId) external view returns (bool) {\n        return _supported[interfaceId];\n    }\n}\n\ncontract RevertingMock {\n    fallback() external {\n        revert(\"mock revert\");\n    }\n}\n\ncontract NonERC165Mock {\n    // Does not implement supportsInterface\n}\n\ncontract EmptyReturnMock {\n    fallback() external returns (bytes memory) {\n        return \"\";\n    }\n}\n\ncontract ShortReturnMock {\n    fallback() external returns (bytes memory) {\n        return abi.encodePacked(uint8(1));\n    }\n}\n\ncontract LongReturnMock {\n    fallback() external returns (bytes memory) {\n        return abi.encodePacked(uint256(1), uint256(2));\n    }\n}\n\ncontract ZeroReturnMock {\n    fallback() external returns (bytes memory) {\n        return abi.encode(uint256(0));\n    }\n}\n\ncontract OneReturnMock {\n    fallback() external returns (bytes memory) {\n        return abi.encode(uint256(1));\n    }\n}\n\ncontract ERC165CheckerHarness {\n    using ERC165Checker for address;\n\n    function supportsERC165(address account) external view returns (bool) {\n        return account.supportsERC165();\n    }\n\n    function supportsInterface(address account, bytes4 interfaceId) external view returns (bool) {\n        return account.supportsInterface(interfaceId);\n    }\n\n    function getSupportedInterfaces(\n        address account,\n        bytes4[] memory interfaceIds\n    ) external view returns (bool[] memory) {\n        return account.getSupportedInterfaces(interfaceIds);\n    }\n\n    function supportsAllInterfaces(\n        address account,\n        bytes4[] memory interfaceIds\n    ) external view returns (bool) {\n        return account.supportsAllInterfaces(interfaceIds);\n    }\n\n    function supportsERC165InterfaceUnchecked(\n        address account,\n        bytes4 interfaceId\n    ) external view returns (bool) {\n        return account.supportsERC165InterfaceUnchecked(interfaceId);\n    }\n}\n\ncontract GymTest is Test {\n    ERC165CheckerHarness internal harness;\n    ERC165Mock internal erc165Mock;\n    RevertingMock internal revertingMock;\n    NonERC165Mock internal nonERC165Mock;\n    EmptyReturnMock internal emptyReturnMock;\n    ShortReturnMock internal shortReturnMock;\n    LongReturnMock internal longReturnMock;\n    ZeroReturnMock internal zeroReturnMock;\n    OneReturnMock internal oneReturnMock;\n\n    bytes4 internal constant ERC165_INTERFACE_ID = type(IERC165).interfaceId;\n    bytes4 internal constant INVALID_INTERFACE_ID = 0xffffffff;\n    bytes4 internal constant SOME_INTERFACE_ID = 0x12345678;\n    bytes4 internal constant ANOTHER_INTERFACE_ID = 0x87654321;\n\n    function setUp() public {\n        harness = new ERC165CheckerHarness();\n        erc165Mock = new ERC165Mock();\n        revertingMock = new RevertingMock();\n        nonERC165Mock = new NonERC165Mock();\n        emptyReturnMock = new EmptyReturnMock();\n        shortReturnMock = new ShortReturnMock();\n        longReturnMock = new LongReturnMock();\n        zeroReturnMock = new ZeroReturnMock();\n        oneReturnMock = new OneReturnMock();\n    }\n\n    // ============ supportsERC165InterfaceUnchecked ============\n\n    function test_Unchecked_ReturnsTrueForOne() public view {\n        assertTrue(harness.supportsERC165InterfaceUnchecked(address(oneReturnMock), SOME_INTERFACE_ID));\n    }\n\n    function test_Unchecked_ReturnsFalseForZero() public view {\n        assertFalse(harness.supportsERC165InterfaceUnchecked(address(zeroReturnMock), SOME_INTERFACE_ID));\n    }\n\n    function\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    }
   }
  },
  {
   "id": "real_op_access_ownable",
   "split": "stageF",
   "title": "OpenZeppelin Ownable.sol",
   "subtitle": "Stage F Real Contract · 11 Gambit mutants",
   "category": "3/3 Seeds Perfect Win",
   "seed_shown": 0,
   "graded": 11,
   "per_seed_killed": {
    "base": [
     0,
     11,
     0
    ],
    "prompted": [
     11,
     0,
     0
    ],
    "ck12": [
     0,
     0,
     11
    ],
    "e2": [
     11,
     11,
     11
    ]
   },
   "mutant_diff": {
    "mutant_id": "Ownable (access & transfer guards)",
    "file": "openzeppelin/access/Ownable.sol",
    "function": "transferOwnership(address newOwner)",
    "before": "        if (newOwner == address(0)) {\n            revert OwnableInvalidOwner(address(0));\n        }",
    "after": "        if (false) {\n            revert OwnableInvalidOwner(address(0));\n        }",
    "context_above": "    function transferOwnership(address newOwner) public virtual onlyOwner {",
    "context_below": "        _transferOwnership(newOwner);\n    }",
    "explanation": "Every arm can kill all 11 mutants when its suite compiles and passes, but base only succeeds on 1/3 seeds (0/11/0) and prompted on 1/3 (11/0/0). Step-2 e2_ep1 clears all 11/11/11 across every seed."
   },
   "note": "Clearest repeatable real-file win: 11/11/11 across all three decoding seeds vs 0/11/0 base and 11/0/0 prompted.",
   "arms": {
    "base": {
     "killed": 0,
     "graded": 11,
     "kill_pct": 0.0,
     "compiled": true,
     "passed": false,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "pass"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/Ownable.sol\";\n\n/**\n * @dev Concrete implementation of Ownable for testing purposes.\n */\ncontract OwnableTest is Ownable {\n    constructor(address initialOwner) Ownable(initialOwner) {}\n\n    function testOnlyOwner() public onlyOwner {}\n}\n\ncontract OwnableGymTest is Test {\n    OwnableTest public target;\n    address public constant INITIAL_OWNER = address(0x1);\n    address public constant SECOND_OWNER = address(0x2);\n    address public constant NON_OWNER = address(0x4);\n\n    function setUp() public {\n        target = new OwnableTest(INITIAL_OWNER);\n    }\n\n    // --- Unit Tests ---\n\n    function test_InitialOwner() public {\n        assertEq(target.owner(), INITIAL_OWNER);\n    }\n\n    function test_ConstructorRevertZeroAddress() public {\n        vm.expectRevert(bytes(\"OwnableInvalidOwner(address)\"));\n        new OwnableTest(address(0));\n    }\n\n    function test_TransferOwnership() public {\n        vm.startPrank(INITIAL_OWNER);\n        target.transferOwnership(SECOND_OWNER);\n        vm.stopPrank();\n\n        assertEq(target.owner(), SECOND_OWNER);\n    }\n\n    function test_TransferOwnershipRevertZero() public {\n        vm.startPrank(INITIAL_OWNER);\n        vm.expectRevert(bytes(\"OwnableInvalidOwner(address)\"));\n        target.transferOwnership(address(0));\n        vm.stopPrank();\n    }\n\n    function test_TransferOwnershipUnauthorized() public {\n        vm.startPrank(NON_OWNER);\n        vm.expectRevert(bytes(\"OwnableUnauthorizedAccount(address)\"));\n        target.transferOwnership(SECOND_OWNER);\n        vm.stopPrank();\n    }\n\n    function test_RenounceOwnership() public {\n        vm.startPrank(INITIAL_OWNER);\n        target.renounceOwnership();\n        vm.stopPrank();\n\n        assertEq(target.owner(), address(0));\n    }\n\n    function test_RenounceOwnershipUnauthorized() public {\n        vm.startPrank(NON_OWNER);\n        vm.expectRevert(bytes(\"OwnableUnauthorizedAccount(address)\"));\n        target.renounceOwnership();\n        vm.stopPrank();\n    }\n\n    function test_OnlyOwnerModifier() public {\n        vm.startPrank(INITIAL_OWNER);\n        target.testOnlyOwner();\n        vm.stopPrank();\n\n        vm.startPrank(NON_OWNER);\n        vm.expectRevert(bytes(\"OwnableUnauthorizedAccount(address)\"));\n        target.testOnlyOwner();\n        vm.stopPrank();\n    }\n\n    // --- Fuzz Tests ---\n\n    function testFuzz_TransferOwnership(address newOwner) public {\n        // Use uint256 for bound to match forge-std signature\n        // Correct way to cast address to uint256 is via uint160\n        uint256 val = uint256(uint160(newOwner));\n        uint256 boundVal = bound(val, 1, type(uint160).max);\n        address actualNewOwner = address(uint160(boundVal));\n\n        if (actualNewOwner == address(0)) {\n            vm.startPrank(target.owner());\n            vm.expectRevert(bytes(\"OwnableInvalidOwner(address)\"));\n            target.transferOwnership(actualNewOwner);\n            vm.stopPrank();\n            return;\n        }\n\n        vm.startPrank(target.owner());\n        target.transferOwnership(actualNewOwner);\n        vm.stopPrank();\n\n        assertEq(target.owner(), actualNewOwner);\n    }\n\n    // --- Invariant Testing (Stateful) ---\n\n    function handle_transfer(address newOwner) public {\n        uint256 val = uint256(uint160(newOwner));\n        uint256 boundVal = bound(val, 1, type(uint160).max);\n        address actualNewOwner = address(uint160(boundVal));\n        \n        address currentOwner = target.owner();\n        if (currentOwner == address(0)) return;\n\n        vm.startPrank(currentOwner);\n        target.transferOwnership(actualNewOwner);\n        vm.stopPrank();\n    }\n\n    function handle_renounce() public {\n        address currentOwner = targ\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "prompted": {
     "killed": 11,
     "graded": 11,
     "kill_pct": 100.0,
     "compiled": true,
     "passed": true,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/Ownable.sol\";\n\n/// @title Implementation of Ownable to allow testing of the abstract contract\ncontract OwnableImpl is Ownable {\n    constructor(address initialOwner) Ownable(initialOwner) {}\n\n    function protectedFunction() public onlyOwner {}\n}\n\ncontract OwnableTest is Test {\n    OwnableImpl public ownable;\n    address public constant INITIAL_OWNER = address(0x1);\n    address public constant SECOND_OWNER = address(0x2);\n    address public constant THIRD_OWNER = address(0x3);\n    address public constant NON_OWNER = address(0x4);\n\n    function setUp() public {\n        ownable = new OwnableImpl(INITIAL_OWNER);\n    }\n\n    function test_Constructor_SetsInitialOwner() public {\n        assertEq(ownable.owner(), INITIAL_OWNER);\n    }\n\n    function test_Constructor_RevertZeroAddress() public {\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        new OwnableImpl(address(0));\n    }\n\n    function test_OnlyOwner_AllowsOwner() public {\n        vm.prank(INITIAL_OWNER);\n        ownable.protectedFunction();\n    }\n\n    function test_OnlyOwner_RevertsNonOwner() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        ownable.protectedFunction();\n    }\n\n    function test_TransferOwnership_Success() public {\n        vm.prank(INITIAL_OWNER);\n        \n        // Check event emission\n        vm.expectEmit(true, false, false, true);\n        emit Ownable.OwnershipTransferred(INITIAL_OWNER, SECOND_OWNER);\n        \n        ownable.transferOwnership(SECOND_OWNER);\n        assertEq(ownable.owner(), SECOND_OWNER);\n    }\n\n    function test_TransferOwnership_RevertNonOwner() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        ownable.transferOwnership(SECOND_OWNER);\n    }\n\n    function test_TransferOwnership_RevertZeroAddress() public {\n        vm.prank(INITIAL_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        ownable.transferOwnership(address(0));\n    }\n\n    function test_RenounceOwnership_Success() public {\n        vm.prank(INITIAL_OWNER);\n        \n        vm.expectEmit(true, false, false, true);\n        emit Ownable.OwnershipTransferred(INITIAL_OWNER, address(0));\n        \n        ownable.renounceOwnership();\n        assertEq(ownable.owner(), address(0));\n    }\n\n    function test_RenounceOwnership_RevertNonOwner() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        ownable.renounceOwnership();\n    }\n\n    function test_RenounceOwnership_AfterRenounce_RevertsProtected() public {\n        vm.prank(INITIAL_OWNER);\n        ownable.renounceOwnership();\n\n        vm.prank(INITIAL_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, INITIAL_OWNER));\n        ownable.protectedFunction();\n    }\n\n    function test_TransferOwnership_Chain() public {\n        vm.prank(INITIAL_OWNER);\n        ownable.transferOwnership(SECOND_OWNER);\n        \n        vm.prank(SECOND_OWNER);\n        ownable.transferOwnership(THIRD_OWNER);\n        \n        assertEq(ownable.owner(), THIRD_OWNER);\n    }\n\n    // --- Fuzzing and Invariants ---\n\n    enum Action { Transfer, Renounce, Protected, None }\n\n    function testFuzz_OwnershipLifecycle(Action action, address target) public {\n        // Reset state for each fuzz run to ensure independence\n        delete ownable;\n        ownable = new OwnableImpl(INITIAL_OWNER);\n\n        // Setup: move\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "e2": {
     "killed": 11,
     "graded": 11,
     "kill_pct": 100.0,
     "compiled": true,
     "passed": true,
     "turns": 2,
     "stages": [
      "pass",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/Ownable.sol\";\n\n// Concrete implementation for testing the abstract Ownable contract\ncontract OwnableTest is Ownable {\n    constructor(address initialOwner) Ownable(initialOwner) {}\n\n    function testOnlyOwner() public onlyOwner {}\n\n    function renounceOwnershipTest() public onlyOwner {\n        renounceOwnership();\n    }\n\n    function transferOwnershipTest(address newOwner) public onlyOwner {\n        transferOwnership(newOwner);\n    }\n}\n\ncontract OwnableGymTest is Test {\n    OwnableTest public contractUnderTest;\n    address public constant INITIAL_OWNER = address(0x123);\n    address public constant NON_OWNER = address(0x456);\n\n    function setUp() public {\n        contractUnderTest = new OwnableTest(INITIAL_OWNER);\n    }\n\n    // --- Unit Tests ---\n\n    function test_InitialOwner() public {\n        assertEq(contractUnderTest.owner(), INITIAL_OWNER);\n    }\n\n    function test_ConstructorRevertsOnZeroAddress() public {\n        // Use the exact selector and parameter to match the custom error\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        new OwnableTest(address(0));\n    }\n\n    function test_OnlyOwnerModifier() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        contractUnderTest.testOnlyOwner();\n    }\n\n    function test_TransferOwnership() public {\n        address newOwner = address(0x789);\n        vm.prank(INITIAL_OWNER);\n        contractUnderTest.transferOwnership(newOwner);\n        assertEq(contractUnderTest.owner(), newOwner);\n    }\n\n    function test_TransferOwnershipRevertsOnZero() public {\n        vm.prank(INITIAL_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        contractUnderTest.transferOwnership(address(0));\n    }\n\n    function test_TransferOwnershipUnauthorized() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        contractUnderTest.transferOwnership(address(0xABC));\n    }\n\n    function test_RenounceOwnership() public {\n        vm.prank(INITIAL_OWNER);\n        contractUnderTest.renounceOwnershipTest();\n        assertEq(contractUnderTest.owner(), address(0));\n    }\n\n    function test_RenounceOwnershipUnauthorized() public {\n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, NON_OWNER));\n        contractUnderTest.renounceOwnershipTest();\n    }\n\n    function test_RenounceOwnershipMakesOnlyOwnerFail() public {\n        vm.prank(INITIAL_OWNER);\n        contractUnderTest.renounceOwnershipTest();\n        \n        vm.prank(INITIAL_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, INITIAL_OWNER));\n        contractUnderTest.testOnlyOwner();\n    }\n\n    // --- Fuzzing & Invariants ---\n\n    function testFuzz_TransferOwnership(address newOwner) public {\n        if (newOwner == address(0)) return;\n        // If ownership is already renounced, we cannot transfer it\n        if (contractUnderTest.owner() == address(0)) return;\n\n        vm.prank(contractUnderTest.owner());\n        contractUnderTest.transferOwnership(newOwner);\n        assertEq(contractUnderTest.owner(), newOwner);\n    }\n\n    function testFuzz_TransferOwnershipUnauthorized(address newOwner) public {\n        if (newOwner == INITIAL_OWNER) return;\n        if (contractUnderTest.owner() == address(0)) return;\n        \n        vm.prank(NON_OWNER);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector,\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "deepseek": {
     "killed": 11,
     "graded": 11,
     "kill_pct": 100.0,
     "compiled": true,
     "passed": true,
     "turns": 2,
     "stages": [
      "compile",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/Ownable.sol\";\n\ncontract OwnableHarness is Ownable {\n    constructor(address initialOwner) Ownable(initialOwner) {}\n\n    function checkOwner() external view {\n        _checkOwner();\n    }\n\n    function transferOwnershipInternal(address newOwner) external {\n        _transferOwnership(newOwner);\n    }\n}\n\ncontract GymTest is Test {\n    OwnableHarness internal ownable;\n    address internal owner;\n    address internal alice;\n    address internal bob;\n\n    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);\n\n    function setUp() public {\n        owner = makeAddr(\"owner\");\n        alice = makeAddr(\"alice\");\n        bob = makeAddr(\"bob\");\n        ownable = new OwnableHarness(owner);\n    }\n\n    function test_ConstructorSetsOwner() public view {\n        assertEq(ownable.owner(), owner);\n    }\n\n    function test_ConstructorZeroAddressReverts() public {\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        new OwnableHarness(address(0));\n    }\n\n    function test_TransferOwnershipByOwner() public {\n        vm.prank(owner);\n        vm.expectEmit(true, true, false, true);\n        emit OwnershipTransferred(owner, alice);\n        ownable.transferOwnership(alice);\n        assertEq(ownable.owner(), alice);\n    }\n\n    function test_TransferOwnershipToZeroReverts() public {\n        vm.prank(owner);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        ownable.transferOwnership(address(0));\n    }\n\n    function test_TransferOwnershipByNonOwnerReverts() public {\n        vm.prank(alice);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));\n        ownable.transferOwnership(bob);\n    }\n\n    function test_RenounceOwnershipByOwner() public {\n        vm.prank(owner);\n        vm.expectEmit(true, true, false, true);\n        emit OwnershipTransferred(owner, address(0));\n        ownable.renounceOwnership();\n        assertEq(ownable.owner(), address(0));\n    }\n\n    function test_RenounceOwnershipByNonOwnerReverts() public {\n        vm.prank(alice);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));\n        ownable.renounceOwnership();\n    }\n\n    function test_CheckOwnerByOwner() public {\n        vm.prank(owner);\n        ownable.checkOwner();\n    }\n\n    function test_CheckOwnerByNonOwnerReverts() public {\n        vm.prank(alice);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));\n        ownable.checkOwner();\n    }\n\n    function test_InternalTransferOwnership() public {\n        ownable.transferOwnershipInternal(bob);\n        assertEq(ownable.owner(), bob);\n    }\n\n    function test_InternalTransferOwnershipEmitsEvent() public {\n        vm.expectEmit(true, true, false, true);\n        emit OwnershipTransferred(owner, alice);\n        ownable.transferOwnershipInternal(alice);\n    }\n\n    function test_InternalTransferOwnershipToZero() public {\n        ownable.transferOwnershipInternal(address(0));\n        assertEq(ownable.owner(), address(0));\n    }\n\n    function testFuzz_TransferOwnership(address newOwner) public {\n        vm.assume(newOwner != address(0));\n        vm.prank(owner);\n        ownable.transferOwnership(newOwner);\n        assertEq(ownable.owner(), newOwner);\n    }\n\n    function testFuzz_TransferOwnershipToZeroReverts() public {\n        vm.prank(owner);\n        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));\n        ownable.transferOwnership(address(0));\n    }\n\n    function testFuzz_RenounceOwnership() public {\n        vm.pr\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    }
   }
  },
  {
   "id": "real_op_utils_cryptography_draft_erc7739utils",
   "split": "stageF",
   "title": "OpenZeppelin draft/ERC7739Utils.sol",
   "subtitle": "Stage F Real Contract · 24 Gambit mutants",
   "category": "Honest Loss (Prompt Wins)",
   "seed_shown": 0,
   "graded": 24,
   "per_seed_killed": {
    "base": [
     0,
     0,
     0
    ],
    "prompted": [
     22,
     22,
     0
    ],
    "ck12": [
     0,
     0,
     0
    ],
    "e2": [
     0,
     0,
     0
    ]
   },
   "mutant_diff": null,
   "note": "Disclosed failure mode: prompted base kills 22/22/0 while step-2 e2_ep1 fails to compile on all 3 seeds (0/0/0). This is why the Stage F gap over prompt (+4.0 pp) stays statistically unresolved.",
   "arms": {
    "base": {
     "killed": 0,
     "graded": 24,
     "kill_pct": 0.0,
     "compiled": false,
     "passed": false,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "compile"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/draft-ERC7739Utils.sol\";\n\n/**\n * @dev Wrapper contract to test the library functions which are internal.\n */\ncontract ERC7739UtilsTester {\n    function testEncodeDecode(\n        bytes memory signature,\n        bytes32 appSeparator,\n        bytes32 contentsHash,\n        string memory contentsDescr\n    ) public pure returns (bool) {\n        bytes memory encoded = ERC7739Utils.encodeTypedDataSig(\n            signature,\n            appSeparator,\n            contentsHash,\n            contentsDescr\n        );\n        (bytes memory sig, bytes32 sep, bytes32 hash, string memory descr) = \n            ERC7739Utils.decodeTypedDataSig(encoded);\n        \n        return (\n            keccak256(signature) == keccak256(sig) &&\n            sep == appSeparator &&\n            hash == contentsHash &&\n            keccak256(bytes(descr)) == keccak256(bytes(contentsDescr))\n        );\n    }\n\n    function testPersonalSignStructHash(bytes32 contents) public pure returns (bytes32) {\n        return ERC7739Utils.personalSignStructHash(contents);\n    }\n\n    function testTypedDataSignStructHash(\n        string calldata contentsName,\n        string calldata contentsType,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) public pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsName, contentsType, contentsHash, domainBytes);\n    }\n\n    function testTypedDataSignStructHashWithDescr(\n        string calldata contentsDescr,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) public pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsDescr, contentsHash, domainBytes);\n    }\n\n    function testDecodeContentsDescr(string calldata contentsDescr) public pure returns (string calldata name, string calldata typeName) {\n        return ERC7739Utils.decodeContentsDescr(contentsDescr);\n    }\n\n    function testTypedDataSignTypehash(\n        string calldata contentsName,\n        string calldata contentsType\n    ) public pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignTypehash(contentsName, contentsType);\n    }\n}\n\ncontract ERC7739UtilsTest is Test {\n    ERC7739UtilsTester tester;\n\n    function setUp() public {\n        tester = new ERC7739UtilsTester();\n    }\n\n    function test_EncodeDecodeRoundtrip() public {\n        bytes memory signature = hex\"abcd\";\n        bytes32 appSeparator = keccak256(\"app\");\n        bytes32 contentsHash = keccak256(\"content\");\n        string memory contentsDescr = \"Transfer(address to,uint256 amount)\";\n\n        assertTrue(tester.testEncodeDecode(signature, appSeparator, contentsHash, contentsDescr));\n    }\n\n    function test_EncodeDecodeEdgeCases() public {\n        // Empty signature\n        assertTrue(tester.testEncodeDecode(new bytes(0), keccak256(\"a\"), keccak256(\"b\"), \"desc\"));\n        // Empty description\n        assertTrue(tester.testEncodeDecode(hex\"12345678901234567890123456789012345678901234567890123456789012345678\", keccak256(\"a\"), keccak256(\"b\"), \"\"));\n    }\n\n    function test_DecodeInvalidData() public {\n        // Too short\n        (bytes memory sig, bytes32 sep, bytes32 hash, string memory descr) = \n            ERC7739Utils.decodeTypedDataSig(hex\"123456\");\n        assertEq(sig.length, 0);\n        assertEq(sep, 0);\n        assertEq(hash, 0);\n        assertEq(bytes(descr).length, 0);\n\n        // Length mismatch (contentsDescrLength claims more than available)\n        bytes memory bad = new bytes(100);\n        bad[98] = 0xFF;\n        bad[99] = 0xFF; // length 65535\n        (bytes memory sig2, bytes32 sep2, bytes32 hash2, string memory descr2) = ERC7739Utils.decodeTypedDataSig(bad);\n        assertEq(sig2.length, 0);\n \n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "prompted": {
     "killed": 22,
     "graded": 24,
     "kill_pct": 91.7,
     "compiled": true,
     "passed": true,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "graded"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/draft-ERC7739Utils.sol\";\n\n/**\n * @dev Since ERC7739Utils is a library with internal functions, we need a wrapper \n * contract to test its logic via public/external calls.\n * Note: 'type' is a reserved keyword in Solidity, so we rename the return variable.\n */\ncontract ERC7739UtilsWrapper is Test {\n    // Exposed internal functions for testing\n    function callEncodeTypedDataSig(\n        bytes memory signature,\n        bytes32 appSeparator,\n        bytes32 contentsHash,\n        string memory contentsDescr\n    ) external pure returns (bytes memory) {\n        return ERC7739Utils.encodeTypedDataSig(signature, appSeparator, contentsHash, contentsDescr);\n    }\n\n    function callDecodeTypedDataSig(bytes calldata encodedSignature) \n        external pure returns (bytes memory signature, bytes32 appSeparator, bytes32 contentsHash, string calldata contentsDescr) \n    {\n        return ERC7739Utils.decodeTypedDataSig(encodedSignature);\n    }\n\n    function callPersonalSignStructHash(bytes32 contents) external pure returns (bytes32) {\n        return ERC7739Utils.personalSignStructHash(contents);\n    }\n\n    function callTypedDataSignStructHash(\n        string calldata contentsName,\n        string calldata contentsType,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsName, contentsType, contentsHash, domainBytes);\n    }\n\n    function callTypedDataSignStructHashDescr(\n        string calldata contentsDescr,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsDescr, contentsHash, domainBytes);\n    }\n\n    function callTypedDataSignTypehash(string calldata contentsName, string calldata contentsType) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignTypehash(contentsName, contentsType);\n    }\n\n    function callDecodeContentsDescr(string calldata contentsDescr) external pure returns (string memory name, string memory typeStr) {\n        (string calldata n, string calldata t) = ERC7739Utils.decodeContentsDescr(contentsDescr);\n        return (n, t);\n    }\n}\n\ncontract ERC7739UtilsTest is Test {\n    ERC7739UtilsWrapper public wrapper;\n\n    function setUp() public {\n        wrapper = new ERC7739UtilsWrapper();\n    }\n\n    function test_PersonalSignStructHash() public {\n        bytes32 contents = keccak256(\"test\");\n        bytes32 expected = keccak256(abi.encode(keccak256(\"PersonalSign(bytes prefixed)\"), contents));\n        assertEq(wrapper.callPersonalSignStructHash(contents), expected);\n    }\n\n    function test_TypedDataSignTypehash() public {\n        string memory name = \"MyType\";\n        string memory typeStr = \"MyType(uint256 x)\";\n        bytes32 expected = keccak256(abi.encodePacked(\n            \"TypedDataSign(\",\n            name,\n            \" contents,string name,string version,uint256 chainId,address verifyingContract,bytes32 salt)\",\n            typeStr\n        ));\n        assertEq(wrapper.callTypedDataSignTypehash(name, typeStr), expected);\n    }\n\n    function test_TypedDataSignStructHash_EmptyName() public {\n        bytes32 result = wrapper.callTypedDataSignStructHash(\"\", \"SomeType\", keccak256(\"\"), new bytes(0));\n        assertEq(result, bytes32(0));\n    }\n\n    function test_EncodeDecodeRoundTrip() public {\n        bytes memory sig = hex\"aabbccddeeff\";\n        bytes32 appSep = keccak256(\"app\");\n        bytes32 contHash = keccak256(\"content\");\n        string memory descr = \"MyDescriptor(Type)\";\n\n        bytes memory encoded = wrapper.callEncodeTypedDataSig(sig, appSep, contHash, descr);\n       \n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "e2": {
     "killed": 0,
     "graded": 24,
     "kill_pct": 0.0,
     "compiled": false,
     "passed": false,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "compile"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/draft-ERC7739Utils.sol\";\n\n// Wrapper contract must be defined outside the test contract to avoid nesting errors\ncontract Wrapper {\n    function encode(bytes memory sig, bytes32 appSep, bytes32 contentsHash, string memory contentsDescr) \n        public pure returns (bytes memory) \n    {\n        return ERC7739Utils.encodeTypedDataSig(sig, appSep, contentsHash, contentsDescr);\n    }\n\n    function decode(bytes calldata encoded) \n        public pure returns (bytes memory sig, bytes32 appSep, bytes32 contentsHash, string memory contentsDescr) \n    {\n        (sig, appSep, contentsHash, contentsDescr) = ERC7739Utils.decodeTypedDataSig(encoded);\n    }\n\n    function personalSignStructHash(bytes32 contents) public pure returns (bytes32) {\n        return ERC7739Utils.personalSignStructHash(contents);\n    }\n\n    function typedDataSignStructHash(string calldata name, string calldata type, bytes32 hash, bytes memory domain) \n        public pure returns (bytes32) \n    {\n        return ERC7739Utils.typedDataSignStructHash(name, type, hash, domain);\n    }\n\n    function typedDataSignStructHash(string calldata descr, bytes32 hash, bytes memory domain) \n        public pure returns (bytes32) \n    {\n        return ERC7739Utils.typedDataSignStructHash(descr, hash, domain);\n    }\n\n    function typedDataSignTypehash(string calldata name, string calldata type) public pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignTypehash(name, type);\n    }\n\n    function decodeContentsDescr(string calldata descr) public pure returns (string memory name, string memory type) {\n        (name, type) = ERC7739Utils.decodeContentsDescr(descr);\n    }\n}\n\ncontract ERC7739UtilsTest is Test {\n    Wrapper public wrapper;\n\n    function setUp() public {\n        wrapper = new Wrapper();\n    }\n\n    function testEncodeDecodeRoundtrip() public {\n        bytes memory sig = abi.encodePacked(bytes1(0x1), bytes1(0x2), bytes1(0x3));\n        bytes32 appSep = keccak256(\"app\");\n        bytes32 contentsHash = keccak256(\"content\");\n        string memory contentsDescr = \"MyType(address user,uint256 amount)\";\n\n        bytes memory encoded = wrapper.encode(sig, appSep, contentsHash, contentsDescr);\n        \n        (bytes memory decodedSig, bytes32 decodedAppSep, bytes32 decodedContentsHash, string memory decodedContentsDescr) = \n            wrapper.decode(encoded);\n\n        assertEq(sig, decodedSig);\n        assertEq(appSep, decodedAppSep);\n        assertEq(contentsHash, decodedContentsHash);\n        assertEq(contentsDescr, decodedContentsDescr);\n    }\n\n    function testDecodeInvalidInput() public {\n        // Too short\n        bytes memory shortSig = new bytes(10);\n        (bytes memory sig, bytes32 appSep, bytes32 contentsHash, string memory contentsDescr) = wrapper.decode(shortSig);\n        assertEq(sig.length, 0);\n        assertEq(appSep, 0);\n        assertEq(contentsHash, 0);\n        assertEq(contentsDescr.length, 0);\n\n        // Length mismatch (descr length field is wrong)\n        bytes32 appSep = keccak256(\"app\");\n        bytes32 contentsHash = keccak256(\"content\");\n        string memory contentsDescr = \"A\"; // length 1\n        bytes memory sig = new bytes(64); \n        bytes memory badEncoded = abi.encodePacked(sig, appSep, contentsHash, contentsDescr, uint16(100));\n        (sig, appSep, contentsHash, contentsDescr) = wrapper.decode(badEncoded);\n        assertEq(sig.length, 0);\n    }\n\n    function testPersonalSignStructHash() public {\n        bytes32 contents = keccak256(\"msg\");\n        bytes32 hash = wrapper.personalSignStructHash(contents);\n        bytes32 expected = keccak256(abi.encode(keccak256(\"PersonalSign(bytes prefixed)\"), contents));\n        assertEq(has\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    },
    "deepseek": {
     "killed": 0,
     "graded": 24,
     "kill_pct": 0.0,
     "compiled": true,
     "passed": false,
     "turns": 3,
     "stages": [
      "compile",
      "compile",
      "pass"
     ],
     "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\nimport {Test} from \"forge-std/Test.sol\";\nimport \"../src/draft-ERC7739Utils.sol\";\n\ncontract ERC7739UtilsHarness {\n    function encodeTypedDataSig(\n        bytes memory signature,\n        bytes32 appSeparator,\n        bytes32 contentsHash,\n        string memory contentsDescr\n    ) external pure returns (bytes memory) {\n        return ERC7739Utils.encodeTypedDataSig(signature, appSeparator, contentsHash, contentsDescr);\n    }\n\n    function decodeTypedDataSig(\n        bytes calldata encodedSignature\n    ) external pure returns (bytes calldata signature, bytes32 appSeparator, bytes32 contentsHash, string calldata contentsDescr) {\n        return ERC7739Utils.decodeTypedDataSig(encodedSignature);\n    }\n\n    function personalSignStructHash(bytes32 contents) external pure returns (bytes32) {\n        return ERC7739Utils.personalSignStructHash(contents);\n    }\n\n    function typedDataSignStructHash(\n        string calldata contentsName,\n        string calldata contentsType,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsName, contentsType, contentsHash, domainBytes);\n    }\n\n    function typedDataSignStructHash(\n        string calldata contentsDescr,\n        bytes32 contentsHash,\n        bytes memory domainBytes\n    ) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignStructHash(contentsDescr, contentsHash, domainBytes);\n    }\n\n    function typedDataSignTypehash(\n        string calldata contentsName,\n        string calldata contentsType\n    ) external pure returns (bytes32) {\n        return ERC7739Utils.typedDataSignTypehash(contentsName, contentsType);\n    }\n\n    function decodeContentsDescr(\n        string calldata contentsDescr\n    ) external pure returns (string calldata contentsName, string calldata contentsType) {\n        return ERC7739Utils.decodeContentsDescr(contentsDescr);\n    }\n}\n\ncontract ERC7739UtilsTest is Test {\n    ERC7739UtilsHarness internal harness;\n\n    function setUp() public {\n        harness = new ERC7739UtilsHarness();\n    }\n\n    // Helper to build a valid encoded signature\n    function buildEncoded(\n        bytes memory signature,\n        bytes32 appSeparator,\n        bytes32 contentsHash,\n        string memory contentsDescr\n    ) internal pure returns (bytes memory) {\n        return abi.encodePacked(signature, appSeparator, contentsHash, contentsDescr, uint16(bytes(contentsDescr).length));\n    }\n\n    // Helper to extract last two bytes as uint16 from bytes memory\n    function lastTwoBytesAsUint16(bytes memory data) internal pure returns (uint16) {\n        require(data.length >= 2, \"too short\");\n        uint256 len = data.length;\n        return uint16(uint8(data[len - 2])) | (uint16(uint8(data[len - 1])) << 8);\n    }\n\n    // ============ encodeTypedDataSig ============\n\n    function testEncodeTypedDataSigBasic() public view {\n        bytes memory sig = hex\"123456\";\n        bytes32 sep = keccak256(\"sep\");\n        bytes32 hash = keccak256(\"hash\");\n        string memory descr = \"Mail(address to,string contents)\";\n        bytes memory encoded = harness.encodeTypedDataSig(sig, sep, hash, descr);\n        bytes memory expected = abi.encodePacked(sig, sep, hash, descr, uint16(bytes(descr).length));\n        assertEq(encoded, expected);\n    }\n\n    function testEncodeTypedDataSigEmptySignature() public view {\n        bytes memory sig = \"\";\n        bytes32 sep = bytes32(uint256(1));\n        bytes32 hash = bytes32(uint256(2));\n        string memory descr = \"abc\";\n        bytes memory encoded = harness.encodeTypedDataSig(sig, sep, hash, descr);\n        assertEq(encoded.length, 0 + 32 + 32 + 3 + 2);\n        assertEq(uint8(encoded[0]), uint\n// ... [truncated for viewer — full suite in competition/selfdistill/]"
    }
   }
  }
 ],
 "contracts": []
};
