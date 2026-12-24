const EXECUTION = {
  "phases": [
    "Research",
    "Strategy",
    "Preparation",
    "Launch & review"
  ],
  "maps": {
    "aware": {
      "title": "Where does the message start?",
      "rows": [
        [
          "Unaware",
          "A familiar story",
          "Introduce the problem",
          [
            "05",
            1759
          ]
        ],
        [
          "Problem aware",
          "A felt problem",
          "Show a way forward",
          [
            "05",
            1240
          ]
        ],
        [
          "Solution aware",
          "Known alternatives",
          "Compare approaches",
          [
            "05",
            1117
          ]
        ],
        [
          "Product aware",
          "A known product",
          "Answer an objection",
          [
            "05",
            819
          ]
        ],
        [
          "Most aware",
          "Ready to buy",
          "Present the offer",
          [
            "05",
            759
          ]
        ]
      ]
    },
    "method": {
      "title": "What does each test compare?",
      "rows": [
        [
          "Marksman",
          "One sub-avatar",
          "Test three angles",
          [
            "1603",
            382
          ]
        ],
        [
          "Sniper",
          "One angle",
          "Vary the hook, headline or execution",
          [
            "1603",
            449
          ]
        ],
        [
          "Shotgun",
          "Creator content",
          "Explore creator-led ideas",
          [
            "1603",
            1117
          ]
        ]
      ]
    },
    "variants": {
      "title": "How the 3–2–2 test fits together",
      "rows": [
        [
          "One concept",
          "One test ad set",
          "Three separate ads",
          [
            "1803",
            659
          ]
        ],
        [
          "Each ad",
          "One creative",
          "Two headlines and two text options",
          [
            "1803",
            510
          ]
        ],
        [
          "Page comparison",
          "Two URLs per creative",
          "Six ads in the 3–2–2–2 example",
          [
            "1804",
            201
          ]
        ]
      ]
    }
  },
  "tree": {
    "start": [
      "Are the campaign and the account hitting the target?",
      "Check both results against the target you recorded in step 9.",
      [
        [
          "1901",
          43
        ]
      ],
      {
        "Yes": "stage",
        "No": "loss"
      }
    ],
    "stage": [
      "Which situation fits?",
      "The instructor checks an account in the scaling protocol every 24 hours. A sale with a hard end date can enter that protocol immediately.",
      [
        [
          "1901",
          78
        ]
      ],
      {
        "Already in the protocol": "click",
        "Fixed-end sale": "click",
        "Ordinary campaign": "window"
      }
    ],
    "window": [
      "Consistently above target for 48–72 hours?",
      "The instructor looks for two or three days of performance before entering the usual scaling protocol.",
      [
        [
          "1901",
          124
        ]
      ],
      {
        "Yes": "click",
        "No": "new"
      }
    ],
    "new": [
      "Is there a new reason to scale?",
      "A winning creative, offer or landing page can prompt an earlier review. Even then, the instructor often waits 36–48 hours to see if performance holds.",
      [
        [
          "1901",
          191
        ],
        [
          "1901",
          463
        ]
      ],
      {
        "New evidence": "click",
        "No new evidence": "hold"
      }
    ],
    "click": [
      "Do clicks support the reported result?",
      "In the seven-day click and one-day view example, compare seven-day click results. Are at least 60% of purchases click-based, or do the click results meet the target on their own?",
      [
        [
          "1901",
          263
        ],
        [
          "1901",
          329
        ]
      ],
      {
        "Yes": "increase",
        "No": "hold"
      }
    ],
    "increase": [
      "Increase and recheck",
      "The course example raises the budget by 20%, from $100 to $120. The instructor shows smaller changes for very large budgets and reviews performance again in 24 hours.",
      [
        [
          "1901",
          347
        ],
        [
          "1901",
          365
        ],
        [
          "1901",
          144
        ]
      ],
      {}
    ],
    "loss": [
      "Below break-even for 24–48 hours?",
      "The lesson gives the campaign time to adjust after a budget change. Distinguish an actual loss from a result below the scaling target.",
      [
        [
          "1901",
          513
        ]
      ],
      {
        "Yes": "floor",
        "Still breaking even": "low",
        "Too soon to tell": "hold"
      }
    ],
    "low": [
      "Consistently below target for 48–72 hours?",
      "For results still at or above break-even, the instructor checks two or three days of seven-day click performance.",
      [
        [
          "1901",
          609
        ]
      ],
      {
        "Yes": "floor",
        "No": "hold"
      }
    ],
    "floor": [
      "Already at minimum daily spend?",
      "Use the minimum the brand is prepared to maintain. The instructor relates it to cash flow and the brand’s reserves.",
      [
        [
          "1901",
          566
        ],
        [
          "1901",
          632
        ]
      ],
      {
        "At minimum": "repair",
        "Above minimum": "decrease"
      }
    ],
    "decrease": [
      "Reduce and review",
      "Above the minimum, the instructor illustrates a reduction of around 20%. The lesson explains how the size of a change can vary.",
      [
        [
          "1901",
          566
        ]
      ],
      {}
    ],
    "repair": [
      "Check the funnel and new tests",
      "At the minimum the lesson turns to new creatives, the website, cart, product page and stock. Review which angles and avatars received spend.",
      [
        [
          "1901",
          702
        ],
        [
          "1901",
          751
        ]
      ],
      {}
    ],
    "hold": [
      "Wait and check again",
      "This branch waits another 24 hours. If view-through credit dominated, revisit the click-based data.",
      [
        [
          "1901",
          487
        ],
        [
          "1901",
          609
        ]
      ],
      {}
    ]
  },
  "steps": [
    {
      "key": "brief",
      "title": "Brief & account audit",
      "output": "Brand brief and past results",
      "intro": "Start with what the brand already knows. Keep that first view so you can compare it with the evidence you collect.",
      "icon": "flag",
      "anchor": [
        "04",
        20
      ],
      "still": 59,
      "groups": [
        {
          "key": "starting",
          "name": "Brand view",
          "prompt": "Best sellers, customer, point of difference",
          "condition": "",
          "tasks": [
            {
              "title": "Write down the brand’s starting assumptions",
              "note": "Before researching, describe who buys, what sells best and how the brand wants people to see it. Record what makes the product different.",
              "refs": [
                [
                  "1301",
                  132
                ],
                [
                  "04",
                  20
                ]
              ],
              "docs": [
                "5041"
              ]
            },
            {
              "title": "Collect the existing evidence",
              "note": "Bring together the brand’s brief, product links, reviews, surveys, earlier research and creative files. Read the material before choosing an angle.",
              "refs": [
                [
                  "16",
                  755
                ],
                [
                  "07",
                  122
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "audit",
          "name": "Past ads",
          "prompt": "Patterns in winners and unsuccessful ads",
          "condition": "",
          "tasks": [
            {
              "title": "Compare winners with unsuccessful ads",
              "note": "Look for promises, audiences and formats repeated in each group. Flag assumptions that many tests share.",
              "refs": [
                [
                  "04",
                  99
                ],
                [
                  "13",
                  171
                ]
              ],
              "docs": []
            },
            {
              "title": "Check what received spend",
              "note": "In the prospecting campaigns, compare spend with acquisition cost or return on ad spend. Use hold and click-through rates to spot engaging videos. The walkthrough uses a 30-day view.",
              "refs": [
                [
                  "1319",
                  30
                ],
                [
                  "1319",
                  78
                ]
              ],
              "docs": [
                "5106"
              ]
            }
          ]
        },
        {
          "key": "desk",
          "name": "Research file",
          "prompt": "Research document and reference links",
          "condition": "",
          "tasks": [
            {
              "title": "Make one place for the research",
              "note": "Copy the research document. Add quick links and make the material accessible to the people working on the ads.",
              "refs": [
                [
                  "1302",
                  23
                ],
                [
                  "04",
                  183
                ]
              ],
              "docs": [
                "5048"
              ]
            },
            {
              "title": "Keep estimates and ideas separate from facts",
              "note": "Label estimates about the audience. Save possible images, headlines and angles as you find them so you can return to them later.",
              "refs": [
                [
                  "1303",
                  227
                ],
                [
                  "03",
                  670
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "tools",
          "name": "Workspace walkthrough",
          "prompt": "Brand guide and sources to check",
          "condition": "If you use the AI workspace shown in Creative Strategy",
          "tasks": [
            {
              "title": "Find the brand guide and review its inputs",
              "note": "Follow the workspace map to the right brand. Review its research, avatars and desires yourself. The original setup ZIP mentioned in lesson 16 is absent from the supplied folder.",
              "refs": [
                [
                  "14",
                  844
                ],
                [
                  "15",
                  1113
                ],
                [
                  "16",
                  830
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "How the courses work",
          "refs": [
            [
              "0101",
              14
            ],
            [
              "0102",
              21
            ],
            [
              "0103",
              16
            ],
            [
              "0104",
              13
            ],
            [
              "0105",
              16
            ],
            [
              "0106",
              160
            ],
            [
              "0107",
              13
            ],
            [
              "0108",
              15
            ],
            [
              "1101",
              40
            ],
            [
              "1102",
              57
            ],
            [
              "1103",
              20
            ]
          ]
        },
        {
          "title": "Advertising fundamentals",
          "refs": [
            [
              "0201",
              41
            ],
            [
              "0202",
              50
            ],
            [
              "0203",
              15
            ],
            [
              "0204",
              55
            ],
            [
              "0209",
              58
            ],
            [
              "0211",
              14
            ],
            [
              "1201",
              7
            ]
          ]
        },
        {
          "title": "Client work in the Ad Creative Program",
          "refs": [
            [
              "0701",
              16
            ],
            [
              "0702",
              103
            ],
            [
              "0703",
              16
            ],
            [
              "0704",
              101
            ],
            [
              "0705",
              13
            ],
            [
              "0706",
              19
            ],
            [
              "0707",
              15
            ],
            [
              "0708",
              13
            ],
            [
              "0709",
              14
            ],
            [
              "0710",
              67
            ],
            [
              "0711",
              65
            ],
            [
              "0712",
              13
            ],
            [
              "0713",
              19
            ]
          ]
        },
        {
          "title": "Focus and study habits",
          "refs": [
            [
              "1501",
              44
            ],
            [
              "2301",
              15
            ],
            [
              "2302",
              19
            ],
            [
              "2303",
              27
            ],
            [
              "2304",
              152
            ],
            [
              "2305",
              64
            ]
          ]
        }
      ]
    },
    {
      "key": "product",
      "title": "Product & competition",
      "output": "Features, benefits and alternatives",
      "intro": "Follow the product from a visible feature to an outcome a buyer values. Compare it with the other ways that buyer could get the same result.",
      "icon": "box",
      "anchor": [
        "1402",
        392
      ],
      "still": 395,
      "groups": [
        {
          "key": "product",
          "name": "Product facts",
          "prompt": "Feature, function and evidence",
          "condition": "",
          "tasks": [
            {
              "title": "List what the product is and what it does",
              "note": "Inspect the product page. Separate visible features and specifications from what each part actually does. Mark benefits you still need to establish.",
              "refs": [
                [
                  "1304",
                  111
                ],
                [
                  "1305",
                  48
                ],
                [
                  "0208",
                  143
                ]
              ],
              "docs": [
                "5055"
              ]
            },
            {
              "title": "Trace each benefit to the customer’s experience",
              "note": "Ask why the feature matters. In the harness example the explanation continues from adjustability to the owner’s experience on a walk.",
              "refs": [
                [
                  "1402",
                  392
                ],
                [
                  "1402",
                  1067
                ]
              ],
              "docs": [
                "5136"
              ]
            }
          ]
        },
        {
          "key": "promise",
          "name": "Product promise",
          "prompt": "Desired result, mechanism and support",
          "condition": "",
          "tasks": [
            {
              "title": "Check which desires the product can satisfy",
              "note": "Keep claims within what the product delivers. Set aside an attractive outcome when the product gives you no reason to promise it.",
              "refs": [
                [
                  "1401",
                  287
                ],
                [
                  "01",
                  399
                ]
              ],
              "docs": []
            },
            {
              "title": "Explain how the product delivers the benefit",
              "note": "Identify the part of the product or process that produces the result. Connect it to the desire in the buyer’s words.",
              "refs": [
                [
                  "1401",
                  769
                ],
                [
                  "1408",
                  28
                ],
                [
                  "3303",
                  12
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "competitive",
          "name": "Alternatives",
          "prompt": "Brands, prices, promises and differences",
          "condition": "",
          "tasks": [
            {
              "title": "Map the competing brands",
              "note": "Record examples, prices, recurring claims and the positions competitors already occupy. Put your product’s difference beside each one.",
              "refs": [
                [
                  "1312",
                  18
                ],
                [
                  "3602",
                  128
                ],
                [
                  "3602",
                  222
                ]
              ],
              "docs": [
                "5084"
              ]
            },
            {
              "title": "Include other ways to reach the same goal",
              "note": "List what the buyer can try outside the product category. In the umbrella example, a raincoat or covered route can solve the same problem.",
              "refs": [
                [
                  "06",
                  513
                ],
                [
                  "1320",
                  242
                ],
                [
                  "02",
                  41
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "choose",
          "name": "Product selection",
          "prompt": "Candidate, supporting observation and market",
          "condition": "If you are still evaluating a product",
          "tasks": [
            {
              "title": "Check the existing problem and possible improvement",
              "note": "Look for a product that solves an existing problem better. Consider how familiar the category’s promises are and what distinguishes this offer.",
              "refs": [
                [
                  "2401",
                  1025
                ],
                [
                  "2401",
                  1033
                ],
                [
                  "2403",
                  25
                ]
              ],
              "docs": []
            },
            {
              "title": "Compare stores, comments and actual features",
              "note": "Follow the live research example. Review estimated visits, who appears to use the product and whether the alternatives share its features.",
              "refs": [
                [
                  "2402",
                  609
                ],
                [
                  "2402",
                  2146
                ],
                [
                  "2402",
                  2658
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Working through the product document",
          "refs": [
            [
              "1403",
              96
            ]
          ]
        }
      ]
    },
    {
      "key": "research",
      "title": "Customer research",
      "output": "Customer words and objections",
      "intro": "Record what people hoped would change, what they already tried and what held them back. Keep the source with each observation.",
      "icon": "search",
      "anchor": [
        "08",
        1037
      ],
      "still": 1220,
      "groups": [
        {
          "key": "search",
          "name": "Search & reviews",
          "prompt": "Recurring phrases, comparisons and review links",
          "condition": "",
          "tasks": [
            {
              "title": "Collect repeated language and questions",
              "note": "Search the category and compare articles. Tally recurring wording. Note comparison questions and what they suggest the buyer is unsure about.",
              "refs": [
                [
                  "1306",
                  13
                ],
                [
                  "1307",
                  99
                ],
                [
                  "1324",
                  228
                ]
              ],
              "docs": [
                "5062"
              ]
            },
            {
              "title": "Compare reviews across price points",
              "note": "Check similar and more expensive listings. Record purchase reasons, positive experiences, complaints and details buyers ask about before deciding.",
              "refs": [
                [
                  "1308",
                  187
                ],
                [
                  "1308",
                  264
                ],
                [
                  "1309",
                  14
                ]
              ],
              "docs": [
                "5069"
              ]
            },
            {
              "title": "Separate a reported problem from a general claim",
              "note": "Identify previous solutions and specific faults people report. Keep a single buyer’s account in context.",
              "refs": [
                [
                  "1313",
                  12
                ],
                [
                  "1313",
                  75
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "community",
          "name": "Conversations",
          "prompt": "Buyer situation, exact words and desired change",
          "condition": "",
          "tasks": [
            {
              "title": "Find the situation behind the request",
              "note": "Read the discussion around a request. The humidifier example uses Reddit comments about plastic and buildup to investigate why a material mattered.",
              "refs": [
                [
                  "1310",
                  19
                ],
                [
                  "1310",
                  123
                ],
                [
                  "08",
                  1037
                ]
              ],
              "docs": [
                "5073"
              ]
            },
            {
              "title": "Watch how people try to get the result",
              "note": "Study explanations and tutorials on YouTube or TikTok. Capture the outcome the viewer wants beyond the tool used in the demonstration.",
              "refs": [
                [
                  "1311",
                  138
                ],
                [
                  "1311",
                  254
                ],
                [
                  "1318",
                  172
                ]
              ],
              "docs": [
                "5077",
                "5102"
              ]
            },
            {
              "title": "Read replies to actual ads",
              "note": "Follow a category result to a competitor’s page. Compare the ad, comments and site. Save questions or use cases the original copy left out.",
              "refs": [
                [
                  "1314",
                  152
                ],
                [
                  "1315",
                  27
                ],
                [
                  "10",
                  241
                ]
              ],
              "docs": [
                "5091"
              ]
            }
          ]
        },
        {
          "key": "organize",
          "name": "Evidence review",
          "prompt": "Desires, objections, beliefs and what changed",
          "condition": "",
          "tasks": [
            {
              "title": "Group objections, beliefs and other desires",
              "note": "Separate the reason to buy from the reason to hesitate. For a price objection, identify what could explain the extra value.",
              "refs": [
                [
                  "1321",
                  20
                ],
                [
                  "1321",
                  129
                ],
                [
                  "1320",
                  131
                ]
              ],
              "docs": [
                "5113",
                "5550"
              ]
            },
            {
              "title": "Clean the document and revisit your assumptions",
              "note": "Sort the evidence, add categories for useful findings that do not fit and check original sources. Compare the findings with the brief you wrote first.",
              "refs": [
                [
                  "1322",
                  46
                ],
                [
                  "1301",
                  132
                ],
                [
                  "04",
                  240
                ]
              ],
              "docs": [
                "5117"
              ]
            }
          ]
        },
        {
          "key": "direct",
          "name": "Interviews & surveys",
          "prompt": "Reasons for buying and reasons for hesitating",
          "condition": "When you have access to customers",
          "tasks": [
            {
              "title": "Trace the purchase in the customer’s words",
              "note": "Let the buyer speak. Follow their previous attempts, search and discovery of the ad. Use their answer to ask why they chose this brand.",
              "refs": [
                [
                  "1325",
                  19
                ],
                [
                  "1325",
                  196
                ],
                [
                  "1325",
                  218
                ]
              ],
              "docs": []
            },
            {
              "title": "Separate purchase motives from doubts",
              "note": "In the blinds survey, sunlight waking buyers and uncertainty about window fit led to two different concepts. Record the questions separately.",
              "refs": [
                [
                  "13",
                  270
                ],
                [
                  "13",
                  346
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "examples",
          "name": "Creative references",
          "prompt": "Examples, format and feeling",
          "condition": "When collecting visual references",
          "tasks": [
            {
              "title": "Collect examples alongside the customer research",
              "note": "Save how the ad presents the idea and the feeling it evokes. Separate that format from what the ad is selling.",
              "refs": [
                [
                  "03",
                  437
                ],
                [
                  "1317",
                  203
                ],
                [
                  "1317",
                  374
                ]
              ],
              "docs": [
                "5098"
              ]
            },
            {
              "title": "Inspect the context of a reference",
              "note": "Look at nearby sponsored posts or the creator’s profile. The course also shows an ad discovery tool for studying examples.",
              "refs": [
                [
                  "1323",
                  34
                ],
                [
                  "1316",
                  129
                ],
                [
                  "1318",
                  317
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Social media and creative examples",
          "refs": [
            [
              "0205",
              15
            ],
            [
              "1104",
              22
            ],
            [
              "2103",
              9
            ]
          ]
        }
      ]
    },
    {
      "key": "avatar",
      "title": "Avatars & desires",
      "output": "One audience and one desire",
      "intro": "Start with a shared reason to buy. Narrow it with an experience or behavior that changes what the person will recognize in the ad.",
      "icon": "user",
      "anchor": [
        "1411",
        1381
      ],
      "still": 1384,
      "groups": [
        {
          "key": "want",
          "name": "Desire",
          "prompt": "Desired outcome, strength and supporting words",
          "condition": "",
          "tasks": [
            {
              "title": "Identify a desire that already exists",
              "note": "Return to the research. Pull out the outcome people are seeking and the words that show how strongly they want it.",
              "refs": [
                [
                  "1202",
                  39
                ],
                [
                  "1406",
                  97
                ],
                [
                  "0206",
                  538
                ]
              ],
              "docs": [
                "5146"
              ]
            },
            {
              "title": "Compare intensity, persistence and scope",
              "note": "Distinguish how badly someone wants the outcome, how long the desire persists and how many people share it. Use those differences when prioritizing.",
              "refs": [
                [
                  "1404",
                  628
                ],
                [
                  "1404",
                  1683
                ],
                [
                  "0206",
                  629
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "core",
          "name": "Core avatar",
          "prompt": "Shared desire, behavior and experience",
          "condition": "",
          "tasks": [
            {
              "title": "Group people around a shared desire",
              "note": "Use a concrete outcome. The sleep example narrows a general wish for better sleep to wanting restorative sleep.",
              "refs": [
                [
                  "1413",
                  113
                ],
                [
                  "1411",
                  2510
                ],
                [
                  "04",
                  375
                ]
              ],
              "docs": [
                "5171"
              ]
            },
            {
              "title": "Separate actions, experiences and emotions",
              "note": "Record what people do, what has happened to them and how they feel about it. An earlier product that failed them can be a shared experience.",
              "refs": [
                [
                  "1413",
                  232
                ],
                [
                  "1411",
                  4085
                ],
                [
                  "1412",
                  608
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "sub",
          "name": "Sub-avatar",
          "prompt": "Specific group, situation and feeling",
          "condition": "",
          "tasks": [
            {
              "title": "Narrow the group using evidence",
              "note": "Keep the core desire and add a particular circumstance. Sleeping four to six hours is the situation in the course’s restorative sleep example.",
              "refs": [
                [
                  "1414",
                  212
                ],
                [
                  "1414",
                  583
                ],
                [
                  "1414",
                  1563
                ]
              ],
              "docs": [
                "5175"
              ]
            },
            {
              "title": "Describe the person the ad should reach",
              "note": "Describe a recognizable day, a belief or a problem. Check whether this person could see themselves in the setting and use of the product.",
              "refs": [
                [
                  "1207",
                  97
                ],
                [
                  "3301",
                  115
                ],
                [
                  "09",
                  870
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "timing",
          "name": "Desire calendar",
          "prompt": "Moment and change in motivation",
          "condition": "When timing changes the desire",
          "tasks": [
            {
              "title": "Check the context in which the desire becomes stronger",
              "note": "Relate an occasion or season to what the person wants. Inspect earlier creative when that moment returns.",
              "refs": [
                [
                  "1405",
                  296
                ],
                [
                  "1811",
                  378
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Recognizing the audience",
          "refs": [
            [
              "0207",
              132
            ],
            [
              "1206",
              16
            ],
            [
              "0508",
              29
            ]
          ]
        }
      ]
    },
    {
      "key": "position",
      "title": "Positioning & angle",
      "output": "A reason to buy for this audience",
      "intro": "Use what the customer knows, believes and wants to decide where the ad should start. Separate awareness of the problem from familiarity with competing claims.",
      "icon": "target",
      "anchor": [
        "05",
        399
      ],
      "still": 489,
      "groups": [
        {
          "key": "aware",
          "name": "Awareness",
          "prompt": "What the viewer knows and the opening they need",
          "condition": "",
          "tasks": [
            {
              "title": "Decide where the viewer starts",
              "note": "Distinguish recognition of a problem, familiarity with solutions and knowledge of this particular product. Pick the level that fits the evidence.",
              "refs": [
                [
                  "05",
                  399
                ],
                [
                  "1203",
                  134
                ],
                [
                  "3305",
                  621
                ]
              ],
              "docs": []
            },
            {
              "title": "Choose a way into the problem",
              "note": "For an unaware audience, use a story or recognizable situation to introduce what they have overlooked. For someone who feels the problem, begin with that experience.",
              "refs": [
                [
                  "05",
                  1759
                ],
                [
                  "05",
                  1240
                ],
                [
                  "3414",
                  977
                ]
              ],
              "docs": []
            },
            {
              "title": "Match the message to an informed buyer",
              "note": "Solution aware buyers can compare approaches. Product aware buyers may need an objection answered. For the most aware, consider the offer and its timing.",
              "refs": [
                [
                  "05",
                  1117
                ],
                [
                  "05",
                  819
                ],
                [
                  "05",
                  759
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "difference",
          "name": "Market position",
          "prompt": "Familiar claims, differentiating mechanism or identity",
          "condition": "",
          "tasks": [
            {
              "title": "Check how familiar the promise already is",
              "note": "Count the kinds of promises and solutions this customer has encountered. Compare a direct claim, a stronger claim and an explanation of how the result happens.",
              "refs": [
                [
                  "06",
                  0
                ],
                [
                  "1205",
                  273
                ],
                [
                  "1407",
                  1009
                ]
              ],
              "docs": []
            },
            {
              "title": "Find a difference the buyer can recognize",
              "note": "Show the mechanism behind the benefit. Check whether narrowing the category or identifying a more specific buyer makes the difference clearer.",
              "refs": [
                [
                  "06",
                  194
                ],
                [
                  "1408",
                  323
                ],
                [
                  "3602",
                  147
                ]
              ],
              "docs": [
                "5153"
              ]
            },
            {
              "title": "Name the belief that could block the claim",
              "note": "Identify experiences that reinforce the belief. Choose a relevant demonstration, customer experience or source of authority to support the explanation.",
              "refs": [
                [
                  "1209",
                  108
                ],
                [
                  "3208",
                  507
                ],
                [
                  "3209",
                  52
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "angle",
          "name": "One message",
          "prompt": "Emotion, daily struggle or ideal outcome, reason to buy",
          "condition": "",
          "tasks": [
            {
              "title": "Write the reason this person would buy",
              "note": "Separate the big idea being tested from how the product is being sold to this customer. State the angle in language they recognize.",
              "refs": [
                [
                  "1601",
                  330
                ],
                [
                  "3302",
                  4
                ],
                [
                  "1602",
                  98
                ]
              ],
              "docs": [
                "5185"
              ]
            },
            {
              "title": "Connect one emotion to one struggle or outcome",
              "note": "Evolve’s written correction pairs an emotional trigger with a daily struggle or an ideal outcome. Keep the ad and its destination focused on the same avatar and desire.",
              "refs": [
                [
                  "1207",
                  1629
                ],
                [
                  "1207",
                  607
                ],
                [
                  "02",
                  407
                ]
              ],
              "docs": [
                "5031"
              ]
            }
          ]
        },
        {
          "key": "fresh",
          "name": "New information or identity",
          "prompt": "Evidence for the new explanation or identity",
          "condition": "When the audience has already seen similar mechanisms",
          "tasks": [
            {
              "title": "Verify a fresh explanation in the research",
              "note": "Trace an unfamiliar explanation back to its source. Check any AI-suggested details before making them part of the ad.",
              "refs": [
                [
                  "1409",
                  61
                ],
                [
                  "1409",
                  1274
                ]
              ],
              "docs": [
                "5157"
              ]
            },
            {
              "title": "Explore who sees themselves using the product",
              "note": "Consider how a buyer identifies with the product. Compare the umbrella, water and car examples before choosing this route.",
              "refs": [
                [
                  "06",
                  403
                ],
                [
                  "1410",
                  123
                ],
                [
                  "1208",
                  946
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Awareness and brand positioning",
          "refs": [
            [
              "1204",
              22
            ],
            [
              "3601",
              102
            ]
          ]
        }
      ]
    },
    {
      "key": "test",
      "title": "Concept & test plan",
      "output": "A concept memo and a testable batch",
      "intro": "Choose what to learn from the test. The courses distinguish where an idea came from, the angle used to sell it and what changes between versions.",
      "icon": "layers",
      "anchor": [
        "16",
        1261
      ],
      "still": 1265,
      "groups": [
        {
          "key": "idea",
          "name": "Concept bank",
          "prompt": "Concept names, origins and supporting references",
          "condition": "",
          "tasks": [
            {
              "title": "Sort ideas by where they came from",
              "note": "Use imitation for an outside ad adapted to this brand, ideation for a new idea from research and iteration for work informed by an earlier result.",
              "refs": [
                [
                  "04",
                  433
                ],
                [
                  "16",
                  1164
                ],
                [
                  "03",
                  670
                ]
              ],
              "docs": []
            },
            {
              "title": "List the first concepts to test",
              "note": "Evolve’s planning assignment asks for 5–10 concepts. Give each idea a short name and keep the references that prompted it. This is the idea list, before deciding what goes live together.",
              "refs": [
                [
                  "1605",
                  91
                ],
                [
                  "16",
                  1006
                ]
              ],
              "docs": [
                "5195"
              ]
            }
          ]
        },
        {
          "key": "memo",
          "name": "Concept memo",
          "prompt": "What to make, why it might work and how to show it",
          "condition": "",
          "tasks": [
            {
              "title": "Write the what, why and how",
              "note": "Include the concept name, avatar, desire, idea type, format and awareness level. Explain the thinking and attach the research or execution reference.",
              "refs": [
                [
                  "16",
                  1261
                ],
                [
                  "03",
                  799
                ],
                [
                  "3401",
                  192
                ]
              ],
              "docs": []
            },
            {
              "title": "Put the concept in the growth guide",
              "note": "Keep the core avatar and sub-avatar visible. Write enough for the editor to understand the idea. Follow it from planning through production and results.",
              "refs": [
                [
                  "1606",
                  322
                ],
                [
                  "1606",
                  474
                ],
                [
                  "15",
                  3049
                ]
              ],
              "docs": [
                "5199"
              ]
            }
          ]
        },
        {
          "key": "method",
          "name": "Test design",
          "prompt": "Selected method, what stays fixed and what varies",
          "condition": "",
          "tasks": [
            {
              "title": "Choose a test method for the question",
              "note": "Use Marksman to explore different angles, Sniper to compare variations of one angle, or the creator-led Shotgun approach described in the lesson. See the method comparison below.",
              "refs": [
                [
                  "1603",
                  140
                ],
                [
                  "1603",
                  449
                ],
                [
                  "1603",
                  1117
                ]
              ],
              "docs": [
                "5188"
              ]
            },
            {
              "title": "Specify what will change across versions",
              "note": "Name the audience and angle for each version. For an iteration, record the earlier result and your hypothesis about why it worked before choosing the change.",
              "refs": [
                [
                  "1605",
                  570
                ],
                [
                  "1603",
                  774
                ],
                [
                  "1602",
                  616
                ]
              ],
              "docs": []
            },
            {
              "title": "Choose how to present the idea",
              "note": "Decide how the message will become a static image or video. Check that the format can actually show what the concept calls for.",
              "refs": [
                [
                  "1703",
                  332
                ],
                [
                  "02",
                  227
                ],
                [
                  "1702",
                  575
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "inspiration",
          "name": "Outside references",
          "prompt": "Reference, original context and proposed change",
          "condition": "If the concept adapts an existing example",
          "tasks": [
            {
              "title": "Study the reference in context",
              "note": "Identify the repeated pattern and the brand context that made it work. Use your own product research to decide what transfers.",
              "refs": [
                [
                  "1716",
                  218
                ],
                [
                  "1716",
                  571
                ],
                [
                  "0418",
                  506
                ]
              ],
              "docs": []
            },
            {
              "title": "Extract the job of each part",
              "note": "Keep the function of the opening, proof and return to the message when adapting the framework.",
              "refs": [
                [
                  "2006",
                  500
                ],
                [
                  "0341",
                  700
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Examples of testing methods",
          "refs": [
            [
              "1604",
              302
            ],
            [
              "11",
              0
            ]
          ]
        },
        {
          "title": "Finding and interpreting creative references",
          "refs": [
            [
              "0416",
              102
            ],
            [
              "0419",
              5
            ],
            [
              "0420",
              17
            ],
            [
              "0421",
              70
            ],
            [
              "0507",
              66
            ],
            [
              "0509",
              17
            ]
          ]
        }
      ]
    },
    {
      "key": "write",
      "title": "Copy & creative brief",
      "output": "Words, visuals and production directions",
      "intro": "Write for the chosen person and the result they want. Pair the words with what the viewer will see, then give the person making the ad the reasoning behind it.",
      "icon": "pen",
      "anchor": [
        "3401",
        222
      ],
      "still": 225,
      "groups": [
        {
          "key": "opening",
          "name": "Opening",
          "prompt": "First line, opening image and question or promise",
          "condition": "",
          "tasks": [
            {
              "title": "Decide who the first line should attract",
              "note": "Choose a broad opening or a specific callout. Check whether the intended person recognizes the situation or desired outcome.",
              "refs": [
                [
                  "3403",
                  28
                ],
                [
                  "3413",
                  168
                ],
                [
                  "1709",
                  580
                ]
              ],
              "docs": []
            },
            {
              "title": "Pair the opening with its visual",
              "note": "Make a promise the ad can deliver or open a question the viewer wants answered. Choose a first image that makes the line clearer.",
              "refs": [
                [
                  "3404",
                  10
                ],
                [
                  "3404",
                  20
                ],
                [
                  "0308",
                  195
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "case",
          "name": "Argument",
          "prompt": "Result, evidence, resistance and payoff",
          "condition": "",
          "tasks": [
            {
              "title": "Keep the benefit visible while explaining the mechanism",
              "note": "Return to the desire when describing how the product works. Use a concrete detail to show why the explanation matters.",
              "refs": [
                [
                  "3207",
                  297
                ],
                [
                  "1704",
                  1226
                ],
                [
                  "1712",
                  461
                ]
              ],
              "docs": []
            },
            {
              "title": "Answer the likely objection with evidence",
              "note": "Locate the resistance in the market, claim or customer’s situation. Match it with a visible demonstration or a specific product fact.",
              "refs": [
                [
                  "3407",
                  90
                ],
                [
                  "3410",
                  146
                ],
                [
                  "3411",
                  111
                ]
              ],
              "docs": [
                "5549",
                "5550"
              ]
            },
            {
              "title": "Deliver the opening’s promise before the pitch",
              "note": "Resolve the question or supply what the opening offered. Make the next action fit the offer and what the viewer has just learned.",
              "refs": [
                [
                  "3408",
                  36
                ],
                [
                  "0422",
                  222
                ],
                [
                  "0305",
                  775
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "revise",
          "name": "Revision",
          "prompt": "Revised copy and visual instructions",
          "condition": "",
          "tasks": [
            {
              "title": "Check the line three ways",
              "note": "Can the reader picture it? Could someone establish whether the claim is false? Could a competitor use the exact same words? Rewrite the weak parts.",
              "refs": [
                [
                  "3201",
                  43
                ],
                [
                  "3201",
                  46
                ],
                [
                  "3201",
                  51
                ]
              ],
              "docs": [
                "5547",
                "5548"
              ]
            },
            {
              "title": "Read it out loud and remove empty wording",
              "note": "Keep what is needed to explain the point. Simplify difficult phrasing and judge suggested edits yourself.",
              "refs": [
                [
                  "3204",
                  87
                ],
                [
                  "3205",
                  111
                ],
                [
                  "3206",
                  55
                ]
              ],
              "docs": []
            },
            {
              "title": "Give the maker a specific brief",
              "note": "Describe the action to capture, the desired result and why each shot or design element is there. Include a reference and clarify anything the editor cannot infer.",
              "refs": [
                [
                  "0316",
                  539
                ],
                [
                  "1713",
                  355
                ],
                [
                  "3401",
                  222
                ]
              ],
              "docs": [
                "5221",
                "5237"
              ]
            }
          ]
        },
        {
          "key": "story",
          "name": "Story structure",
          "prompt": "Character, change, stakes and resolution",
          "condition": "For a story-led opening",
          "tasks": [
            {
              "title": "Put the information into a story",
              "note": "Start with the character’s ordinary situation and identify the conflict. Give the audience something to follow as the situation changes.",
              "refs": [
                [
                  "3501",
                  293
                ],
                [
                  "3504",
                  28
                ],
                [
                  "3504",
                  46
                ]
              ],
              "docs": []
            },
            {
              "title": "Choose the opposition and story arc",
              "note": "Identify a competing approach, belief or brand. Decide whether the character begins with an aspiration or a problem to overcome.",
              "refs": [
                [
                  "3505",
                  244
                ],
                [
                  "3506",
                  550
                ],
                [
                  "3506",
                  563
                ]
              ],
              "docs": []
            },
            {
              "title": "Connect events through turns and consequences",
              "note": "Find the change between events. Make the consequence clear enough to explain why the outcome matters to this character.",
              "refs": [
                [
                  "3503",
                  1197
                ],
                [
                  "3409",
                  459
                ],
                [
                  "3507",
                  389
                ]
              ],
              "docs": [
                "5552"
              ]
            }
          ]
        },
        {
          "key": "writingai",
          "name": "AI-assisted revision",
          "prompt": "Original version, weak passage and revision",
          "condition": "For a generated draft",
          "tasks": [
            {
              "title": "Critique the proposed script",
              "note": "Use the copy principles to inspect the opening and retention. Go back to the sources for details the tool suggests.",
              "refs": [
                [
                  "3701",
                  79
                ],
                [
                  "1710",
                  555
                ],
                [
                  "1409",
                  1274
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Evolve Copywriting introduction",
          "refs": [
            [
              "3101",
              18
            ],
            [
              "3102",
              161
            ],
            [
              "3103",
              40
            ],
            [
              "3105",
              35
            ]
          ]
        },
        {
          "title": "Facts, language and authority",
          "refs": [
            [
              "3202",
              34
            ],
            [
              "3203",
              39
            ],
            [
              "3304",
              10
            ],
            [
              "3412",
              39
            ],
            [
              "3502",
              27
            ]
          ]
        },
        {
          "title": "Hooks and open loops",
          "refs": [
            [
              "1711",
              83
            ],
            [
              "3402",
              13
            ],
            [
              "3405",
              65
            ]
          ]
        }
      ]
    },
    {
      "key": "make",
      "title": "Production & review",
      "output": "A reviewed set of creatives",
      "intro": "Use the production sections that match the brief. Review the finished ads against the idea, the message and the planned differences between versions.",
      "icon": "film",
      "anchor": [
        "1605",
        1529
      ],
      "still": 1532,
      "groups": [
        {
          "key": "assets",
          "name": "Assets",
          "prompt": "Brief, source files, visual references and people involved",
          "condition": "",
          "tasks": [
            {
              "title": "Gather the material for this batch",
              "note": "Put source footage, product assets, logos and references where the person making the ad can find them. Keep space for revisions and final exports.",
              "refs": [
                [
                  "0315",
                  133
                ],
                [
                  "0315",
                  461
                ],
                [
                  "0405",
                  317
                ]
              ],
              "docs": []
            },
            {
              "title": "Check the handoff",
              "note": "Align the person producing the ad with the brief. Resolve unclear directions, agree on needed shots or layouts and explain what the test is trying to show.",
              "refs": [
                [
                  "1713",
                  355
                ],
                [
                  "0316",
                  411
                ],
                [
                  "02",
                  553
                ]
              ],
              "docs": [
                "5244"
              ]
            }
          ]
        },
        {
          "key": "image",
          "name": "Static ads",
          "prompt": "Image concepts, headline alternatives and final exports",
          "condition": "For an image ad",
          "tasks": [
            {
              "title": "Turn the research into a visible promise",
              "note": "Choose wording that recurs in the research. Sketch how the point can appear in the image and compare the headline variations in context.",
              "refs": [
                [
                  "1705",
                  182
                ],
                [
                  "1706",
                  146
                ],
                [
                  "08",
                  641
                ]
              ],
              "docs": [
                "5221"
              ]
            },
            {
              "title": "Set the reading order in the layout",
              "note": "Place the headline on the visual and check the connection to the product. Adjust size, grouping and space to guide the first read.",
              "refs": [
                [
                  "3104",
                  446
                ],
                [
                  "0410",
                  1436
                ],
                [
                  "0411",
                  1905
                ]
              ],
              "docs": []
            },
            {
              "title": "Check hierarchy, crops and export",
              "note": "Squint to see what dominates. Use the placement guides to protect the headline and check the exported version.",
              "refs": [
                [
                  "0405",
                  1021
                ],
                [
                  "0417",
                  628
                ],
                [
                  "0422",
                  587
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "creator",
          "name": "Creator footage",
          "prompt": "Creator, pitch, framework, requested shots and delivery",
          "condition": "If you are commissioning creator content",
          "tasks": [
            {
              "title": "Set the creator campaign and screen for fit",
              "note": "Decide between product seeding and paid work in light of the budget. Use screening questions when the ad depends on relevant experience.",
              "refs": [
                [
                  "2105",
                  107
                ],
                [
                  "2106",
                  10
                ],
                [
                  "2108",
                  390
                ]
              ],
              "docs": [
                "5363"
              ]
            },
            {
              "title": "Review pitches, shortlist and confirm the hire",
              "note": "Check examples and profiles, compare pricing in the sheet and match the approved name to the right creator.",
              "refs": [
                [
                  "2109",
                  132
                ],
                [
                  "2110",
                  95
                ],
                [
                  "2111",
                  59
                ]
              ],
              "docs": [
                "5374"
              ]
            },
            {
              "title": "Send the framework and B-roll references",
              "note": "Describe the idea while leaving room for the creator’s voice. Pair each reference clip with an explanation of the shot you want.",
              "refs": [
                [
                  "2112",
                  31
                ],
                [
                  "2113",
                  115
                ],
                [
                  "2104",
                  225
                ]
              ],
              "docs": []
            },
            {
              "title": "Follow up and sort the footage",
              "note": "Track delivery, check in and file returned footage. Mark whether it can supply three usable variations for the test shown.",
              "refs": [
                [
                  "2114",
                  131
                ],
                [
                  "2114",
                  241
                ],
                [
                  "2115",
                  29
                ]
              ],
              "docs": [
                "5379"
              ]
            }
          ]
        },
        {
          "key": "ai",
          "name": "AI visuals",
          "prompt": "Missing shot, scene instructions and consistency checks",
          "condition": "When an intended shot is missing or difficult to produce",
          "tasks": [
            {
              "title": "Plan the missing visual in the context of the script",
              "note": "Identify the line that needs visual support, split or combine scenes and describe the action to show.",
              "refs": [
                [
                  "0502",
                  30
                ],
                [
                  "0515",
                  274
                ],
                [
                  "0515",
                  397
                ]
              ],
              "docs": []
            },
            {
              "title": "Direct and review the scenes together",
              "note": "Specify what the character does and how the product faces the viewer. Check the storyboard before generating more options.",
              "refs": [
                [
                  "0512",
                  630
                ],
                [
                  "0513",
                  1568
                ],
                [
                  "0514",
                  856
                ]
              ],
              "docs": []
            },
            {
              "title": "Check timing and continuity",
              "note": "Use timed action descriptions and visual references to check changes in appearance and movement between shots.",
              "refs": [
                [
                  "0516",
                  405
                ],
                [
                  "0520",
                  847
                ],
                [
                  "0505",
                  338
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "video",
          "name": "Video ads",
          "prompt": "Hook, bridge, shot list, captions and edit",
          "condition": "For a video ad",
          "tasks": [
            {
              "title": "Write the bridge and body from the opening",
              "note": "Review hooks already tested. Keep attention with a line that follows naturally from the hook and replace vague experiences with details the buyer recognizes.",
              "refs": [
                [
                  "1708",
                  152
                ],
                [
                  "3406",
                  27
                ],
                [
                  "1710",
                  542
                ]
              ],
              "docs": [
                "5237",
                "5227"
              ]
            },
            {
              "title": "Match each line to a shot",
              "note": "Put copy beside visual directions. Lay out talking footage or voiceover, supporting shots and captions. Specify the opening variations.",
              "refs": [
                [
                  "0330",
                  4246
                ],
                [
                  "1708",
                  844
                ],
                [
                  "0317",
                  167
                ]
              ],
              "docs": []
            },
            {
              "title": "Cut for the hook, hold and action",
              "note": "Check the footage against the first line. Follow the question through its clues to the payoff. Choose the ending requested in the brief.",
              "refs": [
                [
                  "0327",
                  273
                ],
                [
                  "0310",
                  613
                ],
                [
                  "0318",
                  200
                ]
              ],
              "docs": []
            },
            {
              "title": "Review captions, sound and framing",
              "note": "Split lines that are awkward to read, balance the sound and inspect the square and portrait crops.",
              "refs": [
                [
                  "0322",
                  1114
                ],
                [
                  "0319",
                  362
                ],
                [
                  "0316",
                  283
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "review",
          "name": "Final review",
          "prompt": "What changed, corrections, review link and final files",
          "condition": "",
          "tasks": [
            {
              "title": "Compare the finished ad with the brief",
              "note": "Review the opening and the complete execution. Check that the final versions show the differences the test was intended to explore.",
              "refs": [
                [
                  "1605",
                  1050
                ],
                [
                  "1605",
                  1529
                ],
                [
                  "1713",
                  463
                ]
              ],
              "docs": []
            },
            {
              "title": "Resolve feedback and organize the finals",
              "note": "For a video, attach feedback to the relevant moment. Check that the review link works and put the approved versions in the export folder.",
              "refs": [
                [
                  "0324",
                  64
                ],
                [
                  "0324",
                  116
                ],
                [
                  "0315",
                  242
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Editing fundamentals",
          "refs": [
            [
              "0301",
              13
            ],
            [
              "0302",
              20
            ],
            [
              "0303",
              17
            ],
            [
              "0304",
              62
            ],
            [
              "0306",
              15
            ],
            [
              "0307",
              52
            ],
            [
              "0309",
              60
            ],
            [
              "1701",
              18
            ]
          ]
        },
        {
          "title": "Editing tools, practice and breakdowns",
          "refs": [
            [
              "0311",
              64
            ],
            [
              "0312",
              20
            ],
            [
              "0313",
              166
            ],
            [
              "0314",
              96
            ],
            [
              "0320",
              14
            ],
            [
              "0321",
              28
            ],
            [
              "0323",
              44
            ],
            [
              "0325",
              9
            ],
            [
              "0326",
              36
            ],
            [
              "0328",
              68
            ],
            [
              "0329",
              15
            ]
          ]
        },
        {
          "title": "Scripts, voice and sound",
          "refs": [
            [
              "0331",
              11
            ],
            [
              "0332",
              35
            ],
            [
              "0333",
              48
            ],
            [
              "0334",
              17
            ],
            [
              "0335",
              457
            ],
            [
              "0340",
              13
            ]
          ]
        },
        {
          "title": "Cinematography and transitions",
          "refs": [
            [
              "0336",
              17
            ],
            [
              "0337",
              19
            ],
            [
              "0338",
              16
            ],
            [
              "0339",
              13
            ]
          ]
        },
        {
          "title": "Static ads and design tools",
          "refs": [
            [
              "0401",
              69
            ],
            [
              "0402",
              101
            ],
            [
              "0403",
              5
            ],
            [
              "0404",
              103
            ],
            [
              "0406",
              57
            ],
            [
              "0407",
              17
            ],
            [
              "0408",
              103
            ],
            [
              "0409",
              2
            ],
            [
              "0412",
              39
            ],
            [
              "0413",
              14
            ],
            [
              "0414",
              95
            ],
            [
              "0415",
              32
            ],
            [
              "1715",
              40
            ]
          ]
        },
        {
          "title": "Using AI for design",
          "refs": [
            [
              "0423",
              8
            ],
            [
              "0424",
              21
            ],
            [
              "0425",
              85
            ],
            [
              "0501",
              30
            ],
            [
              "0503",
              38
            ],
            [
              "0504",
              34
            ],
            [
              "0506",
              43
            ],
            [
              "0510",
              41
            ],
            [
              "0511",
              16
            ],
            [
              "0517",
              16
            ],
            [
              "0518",
              18
            ],
            [
              "0519",
              16
            ],
            [
              "1707",
              0
            ]
          ]
        },
        {
          "title": "Creator content and B-roll",
          "refs": [
            [
              "1714",
              541
            ],
            [
              "2101",
              16
            ],
            [
              "2102",
              64
            ],
            [
              "2107",
              9
            ]
          ]
        },
        {
          "title": "Silent source footage",
          "refs": [
            [
              "0801",
              65
            ],
            [
              "0802",
              63
            ],
            [
              "0803",
              76
            ]
          ]
        }
      ]
    },
    {
      "key": "targets",
      "title": "Targets & measurement",
      "output": "Break-even and scaling targets",
      "intro": "Set the benchmarks the instructor uses to judge the campaign. The examples below describe the course’s method. Record the numbers for your own account separately.",
      "icon": "chart",
      "anchor": [
        "1809",
        97
      ],
      "still": 100,
      "groups": [
        {
          "key": "margin",
          "name": "Margin inputs",
          "prompt": "Price paid, product cost and shipping",
          "condition": "",
          "tasks": [
            {
              "title": "Record the amount a buyer pays",
              "note": "Include shipping charged at checkout. If the price already includes shipping, the lesson enters it once.",
              "refs": [
                [
                  "1809",
                  22
                ],
                [
                  "1809",
                  36
                ]
              ],
              "docs": []
            },
            {
              "title": "Record the cost of fulfilling the order",
              "note": "Combine product and shipping costs. Use the resulting gross margin in the worksheet shown in the lesson.",
              "refs": [
                [
                  "1809",
                  43
                ],
                [
                  "1809",
                  9
                ]
              ],
              "docs": [
                "5276"
              ]
            }
          ]
        },
        {
          "key": "target",
          "name": "Benchmarks",
          "prompt": "Break-even, target, metric and minimum daily spend",
          "condition": "",
          "tasks": [
            {
              "title": "Distinguish break-even from the target for scaling",
              "note": "Record the return on ad spend needed to break even and the return at which the brand is comfortable increasing spend. The instructor illustrates adding one point to break-even in the worked example.",
              "refs": [
                [
                  "1809",
                  80
                ],
                [
                  "1809",
                  169
                ]
              ],
              "docs": [
                "5279"
              ]
            },
            {
              "title": "Choose the performance measure",
              "note": "Compare the store’s overall sales and ad spend with the return reported inside the ad account. Consider the contribution of organic sales. The handout distinguishes blended return, platform return and acquisition cost.",
              "refs": [
                [
                  "1809",
                  315
                ],
                [
                  "1809",
                  426
                ],
                [
                  "1809",
                  553
                ]
              ],
              "docs": [
                "5276"
              ]
            },
            {
              "title": "Record the minimum daily spend used in the scaling lesson",
              "note": "The instructor describes the floor as a brand-specific decision tied to cash flow and reserves. Keep the example budgets separate from your own figures.",
              "refs": [
                [
                  "1901",
                  632
                ],
                [
                  "1901",
                  665
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "tracking",
          "name": "Reporting view",
          "prompt": "Reporting columns, attribution and campaign names",
          "condition": "",
          "tasks": [
            {
              "title": "Set up the reporting columns",
              "note": "Keep spend, purchases, cost per purchase, purchase value and return visible. Add outbound clicks and cart activity to help locate where the response changes.",
              "refs": [
                [
                  "1808",
                  65
                ],
                [
                  "1808",
                  126
                ],
                [
                  "1808",
                  229
                ]
              ],
              "docs": [
                "5275"
              ]
            },
            {
              "title": "Separate click and view attribution",
              "note": "Inspect the account’s attribution setting. The scaling example compares seven-day click results with the combined reporting view.",
              "refs": [
                [
                  "1902",
                  73
                ],
                [
                  "1902",
                  152
                ],
                [
                  "1901",
                  263
                ]
              ],
              "docs": []
            },
            {
              "title": "Make the campaign names readable",
              "note": "Use the account naming template to identify where the ads are aimed. The example includes a geographic label.",
              "refs": [
                [
                  "1814",
                  161
                ],
                [
                  "1814",
                  296
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "attribution",
          "name": "First and last clicks",
          "prompt": "Acquisition channel, final channel and attribution view",
          "condition": "For the Triple Whale walkthrough",
          "tasks": [
            {
              "title": "Compare first and last click",
              "note": "Find the source at the beginning of the recorded journey and compare it with the channel credited at the end. Consider which may have introduced the customer.",
              "refs": [
                [
                  "1903",
                  532
                ],
                [
                  "1903",
                  608
                ],
                [
                  "1903",
                  690
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": []
    },
    {
      "key": "launch",
      "title": "Build & launch",
      "output": "A live test linked to the concept",
      "intro": "Follow the campaign shown in Evolve. The standard test uses three separate ads. The landing page, raw content and promotion setups below apply to different situations.",
      "icon": "send",
      "anchor": [
        "1802",
        6
      ],
      "still": 9,
      "groups": [
        {
          "key": "structure",
          "name": "Campaign",
          "prompt": "Campaign, destination, conversion event and ad sets",
          "condition": "",
          "tasks": [
            {
              "title": "Build the main sales campaign",
              "note": "The walkthrough uses campaign budget optimization (CBO) to test and scale in one campaign. Keep working campaigns running alongside it as the launch assignment explains.",
              "refs": [
                [
                  "1803",
                  24
                ],
                [
                  "1802",
                  6
                ],
                [
                  "1801",
                  307
                ]
              ],
              "docs": [
                "5272",
                "5256"
              ]
            },
            {
              "title": "Set the website conversion goal and audience",
              "note": "The presenter selects website conversions, checks the pixel and uses broad targeting in the market served. The manual setup makes each creative’s results visible.",
              "refs": [
                [
                  "1803",
                  85
                ],
                [
                  "1803",
                  147
                ],
                [
                  "1803",
                  272
                ]
              ],
              "docs": []
            },
            {
              "title": "Separate tests from Champions",
              "note": "Use one creative test ad set per concept. Keep image and video concepts in separate ad sets. Champions holds proven ads and can stay empty until there is a winner.",
              "refs": [
                [
                  "1803",
                  659
                ],
                [
                  "1803",
                  1440
                ]
              ],
              "docs": [
                "5257"
              ]
            }
          ]
        },
        {
          "key": "variants",
          "name": "3–2–2 test",
          "prompt": "Creative versions, headlines, text and destination",
          "condition": "",
          "tasks": [
            {
              "title": "Build three manual ads for the concept",
              "note": "Use three creatives, each with two headline options and two primary text options. With one destination the updated walkthrough counts three individual ads.",
              "refs": [
                [
                  "1803",
                  510
                ],
                [
                  "1803",
                  659
                ],
                [
                  "1802",
                  74
                ]
              ],
              "docs": [
                "5257"
              ]
            },
            {
              "title": "Check how many tests the budget can support",
              "note": "In the updated outline the instructor suggests no more than five new test ad sets at once below $1,000 a day. The earlier FAQ counts an active Champions set within five for a small account. The two examples use different counts.",
              "refs": [
                [
                  "1802",
                  55
                ],
                [
                  "1803",
                  1440
                ]
              ],
              "docs": [
                "5256",
                "5257"
              ]
            }
          ]
        },
        {
          "key": "pages",
          "name": "Landing page tests",
          "prompt": "Ad, page, version and URL pairings",
          "condition": "For the optional page comparison",
          "tasks": [
            {
              "title": "Check whether a second destination fits the test",
              "note": "Evolve advises against 3–2–2–2 below $2,000 a day because it divides spend further. Three creatives paired with two pages produce six ads, retaining two text and two headline options.",
              "refs": [
                [
                  "1802",
                  64
                ],
                [
                  "1804",
                  201
                ],
                [
                  "1804",
                  259
                ]
              ],
              "docs": [
                "5256"
              ]
            },
            {
              "title": "Distinguish a dedicated page test",
              "note": "For a page made for a specific angle, the instructor also demonstrates duplicating winning ads into a separate broad ad set and changing the destination. Keep the page labels with the versions.",
              "refs": [
                [
                  "1802",
                  105
                ],
                [
                  "1802",
                  129
                ],
                [
                  "1804",
                  176
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "raw",
          "name": "Raw creator content",
          "prompt": "Creator, versions and landing page",
          "condition": "For the raw content campaign in the updated outline",
          "tasks": [
            {
              "title": "Use the updated creator setup",
              "note": "The creator example looks for possible ambassadors. The updated outline groups flexible ads in one ad set, with three to six visuals, two text options, two headlines and one page per flexible ad.",
              "refs": [
                [
                  "1807",
                  33
                ],
                [
                  "1802",
                  194
                ],
                [
                  "1802",
                  219
                ]
              ],
              "docs": [
                "5256"
              ]
            }
          ]
        },
        {
          "key": "partners",
          "name": "Partner identity",
          "prompt": "Creator approval, identity and test comparison",
          "condition": "When working with a creator’s profile",
          "tasks": [
            {
              "title": "Request access for the creator identity",
              "note": "Connect the account and use the creator approval request shown. Whitelisting lets the ad run from the creator’s profile.",
              "refs": [
                [
                  "2202",
                  59
                ],
                [
                  "2202",
                  77
                ],
                [
                  "2201",
                  24
                ]
              ],
              "docs": []
            },
            {
              "title": "Compare identities using the same video",
              "note": "The earlier test places the ad in an existing campaign at smaller spend. The later partnership example leaves identity selection on dynamic. Review the distinction in the update.",
              "refs": [
                [
                  "2201",
                  153
                ],
                [
                  "2203",
                  13
                ],
                [
                  "2204",
                  59
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "sale",
          "name": "Limited promotion",
          "prompt": "Offer, end date and audiences",
          "condition": "For a time-limited sale",
          "tasks": [
            {
              "title": "Review the promotion structure",
              "note": "The example uses a campaign for the sale and retargeting groups built from engagement and video views. Check how outcomes will be attributed.",
              "refs": [
                [
                  "1813",
                  31
                ],
                [
                  "1813",
                  53
                ],
                [
                  "1813",
                  197
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "limit",
          "name": "Spending limits",
          "prompt": "Observed spend, return, daily maximum and review",
          "condition": "When new tests repeatedly absorb spend while missing the target",
          "tasks": [
            {
              "title": "Review the ad set spending limit example",
              "note": "The presenter explains a limitation of automated rules and shows a daily maximum for new tests. The amount is an example for a large account. Review how a limit might also constrain a winner and when the instructor removes it.",
              "refs": [
                [
                  "1812",
                  30
                ],
                [
                  "1812",
                  317
                ],
                [
                  "1812",
                  366
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "go",
          "name": "Launch checks",
          "prompt": "Final URL, tracking, schedule and test batch",
          "condition": "",
          "tasks": [
            {
              "title": "Check the ad and the click destination together",
              "note": "Preview square and vertical versions. Follow the click to confirm that the landing page delivers what the ad offered.",
              "refs": [
                [
                  "02",
                  407
                ],
                [
                  "0210",
                  558
                ],
                [
                  "1803",
                  476
                ]
              ],
              "docs": []
            },
            {
              "title": "Confirm events, URL parameters and launch time",
              "note": "Check the website destination, website events and tracking parameters. The walkthrough schedules around midnight in the ad account’s time zone. The lesson page contains its UTM template.",
              "refs": [
                [
                  "1803",
                  561
                ],
                [
                  "1803",
                  580
                ],
                [
                  "1803",
                  164
                ]
              ],
              "docs": [
                "5257"
              ]
            },
            {
              "title": "Launch the test and record the batch",
              "note": "Use the course’s launch assignment in Ads Manager. Record the concept, batch and ad in the growth guide. This checklist records your work and has no connection to an ad account.",
              "refs": [
                [
                  "1803",
                  659
                ],
                [
                  "16",
                  1325
                ],
                [
                  "1802",
                  6
                ]
              ],
              "docs": [
                "5272"
              ]
            }
          ]
        }
      ],
      "related": []
    },
    {
      "key": "learn",
      "title": "Read results & iterate",
      "output": "A documented result and the next test",
      "intro": "Keep the measured result separate from your explanation. Inspect the ad alongside the rest of the campaign and use the review to decide what to change.",
      "icon": "eye",
      "anchor": [
        "12",
        1715
      ],
      "still": 1862,
      "groups": [
        {
          "key": "measure",
          "name": "Results",
          "prompt": "Batch, spend, return, cost and attribution",
          "condition": "",
          "tasks": [
            {
              "title": "Log the ad and its actual data",
              "note": "Record the batch, the ad, the spend it received and its performance. Keep the interpretation in a separate note.",
              "refs": [
                [
                  "2003",
                  57
                ],
                [
                  "2003",
                  549
                ],
                [
                  "16",
                  1325
                ]
              ],
              "docs": [
                "5336"
              ]
            },
            {
              "title": "Review traction across days",
              "note": "The walkthrough uses a three-day minimum for an ordinary test and follows promising traction through a week. Compare daily spend and return with the average. The FAQ discusses weak tests and exceptions.",
              "refs": [
                [
                  "1803",
                  1660
                ],
                [
                  "1803",
                  1765
                ]
              ],
              "docs": [
                "5257"
              ]
            },
            {
              "title": "Check whether the campaign improved",
              "note": "Look for meaningful spend at the target and an improvement in the campaign overall. Check frequency and whether a high reported return could come from people already familiar with the brand.",
              "refs": [
                [
                  "1803",
                  1839
                ],
                [
                  "1905",
                  241
                ],
                [
                  "1905",
                  475
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "diagnose",
          "name": "Creative review",
          "prompt": "What happened, possible reason and supporting evidence",
          "condition": "",
          "tasks": [
            {
              "title": "Separate the opening from what followed",
              "note": "Did the right person stop? Did they keep watching or click? Compare the best opening with the rest of the ad before assigning a cause.",
              "refs": [
                [
                  "2007",
                  63
                ],
                [
                  "12",
                  1187
                ],
                [
                  "0305",
                  312
                ]
              ],
              "docs": []
            },
            {
              "title": "Trace the path after the click",
              "note": "Compare outbound clicks, cart actions and purchases. Inspect the destination for this ad and the continuity between the promise and the page.",
              "refs": [
                [
                  "1808",
                  126
                ],
                [
                  "1906",
                  1574
                ],
                [
                  "02",
                  407
                ]
              ],
              "docs": []
            },
            {
              "title": "Write a hypothesis about the result",
              "note": "Replay a weak ad as well as a winner. Capture what you think the audience understood, which part may have lost them and what a new version could test.",
              "refs": [
                [
                  "2001",
                  273
                ],
                [
                  "2008",
                  1045
                ],
                [
                  "12",
                  1715
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "champions",
          "name": "Move a proven ad",
          "prompt": "Ad, destination set and engagement check",
          "condition": "When a test has produced a winner",
          "tasks": [
            {
              "title": "Duplicate the winner into Champions",
              "note": "In the updated method, pick the existing Champions ad set and remove the original destination in the duplicate dialog. Leave the creative unchanged. Check that Facebook and Instagram engagement carried over.",
              "refs": [
                [
                  "1810",
                  77
                ],
                [
                  "1810",
                  142
                ],
                [
                  "1810",
                  12
                ]
              ],
              "docs": [
                "5282",
                "5285"
              ]
            }
          ]
        },
        {
          "key": "next",
          "name": "Next version",
          "prompt": "Learning, next change and reason",
          "condition": "",
          "tasks": [
            {
              "title": "Turn the learning into a concrete change",
              "note": "Use the review to choose the next angle, visual or opening. In the humidifier example, the team ties the material to a cleaning concern and shows the separated parts.",
              "refs": [
                [
                  "04",
                  531
                ],
                [
                  "2009",
                  277
                ],
                [
                  "2009",
                  288
                ]
              ],
              "docs": [
                "5342"
              ]
            },
            {
              "title": "Return the finding to the growth guide",
              "note": "Record the learning with the test result. Note what changed between versions and what the next batch will explore.",
              "refs": [
                [
                  "16",
                  1325
                ],
                [
                  "15",
                  3049
                ],
                [
                  "12",
                  3207
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "ambassador",
          "name": "Ambassador feedback",
          "prompt": "Winning creator, direction and customer comments",
          "condition": "If the winning ad came from a creator",
          "tasks": [
            {
              "title": "Reconnect with the creator and share the next brief",
              "note": "Identify the creator behind an ad that can scale. Refer to the previous campaign and share the new brief and example.",
              "refs": [
                [
                  "2116",
                  21
                ],
                [
                  "2116",
                  245
                ],
                [
                  "2117",
                  121
                ]
              ],
              "docs": [
                "5382",
                "5388"
              ]
            },
            {
              "title": "Give the creator performance feedback",
              "note": "Compare openings that stopped viewers with those that converted. Share relevant comments and use the existing conversation to request further work.",
              "refs": [
                [
                  "2119",
                  162
                ],
                [
                  "2119",
                  436
                ],
                [
                  "2118",
                  15
                ]
              ],
              "docs": [
                "5392"
              ]
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Winning ad reviews",
          "refs": [
            [
              "2002",
              302
            ],
            [
              "2004",
              59
            ],
            [
              "2005",
              92
            ],
            [
              "2010",
              35
            ]
          ]
        }
      ]
    },
    {
      "key": "scale",
      "title": "Scale, wait or reduce",
      "output": "A decision, recheck and next action",
      "intro": "Use the targets you recorded and follow the instructor’s decision tree. These are the conditions in Evolve’s example. Nothing here changes an ad budget.",
      "icon": "chart",
      "anchor": [
        "1901",
        43
      ],
      "still": 46,
      "groups": [
        {
          "key": "kpi",
          "name": "Account check",
          "prompt": "Campaign result, account result and comparison period",
          "condition": "",
          "tasks": [
            {
              "title": "Compare the campaign and account with the target",
              "note": "Start with the campaign and check the overall account too. Distinguish the scaling target from break-even before following a branch.",
              "refs": [
                [
                  "1901",
                  43
                ],
                [
                  "1809",
                  553
                ]
              ],
              "docs": [
                "5298"
              ]
            },
            {
              "title": "Inspect how the result was credited",
              "note": "Compare the click-based view with the reported number. Check whether a few high-spend ads or view-through credit are changing the interpretation.",
              "refs": [
                [
                  "1901",
                  263
                ],
                [
                  "1902",
                  572
                ],
                [
                  "1905",
                  633
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "decision",
          "name": "Decision",
          "prompt": "Which branch applied, evidence and action",
          "condition": "",
          "tasks": [
            {
              "title": "Trace the relevant time window",
              "note": "Use the decision tree above. The lesson distinguishes an ordinary period above target, a period below break-even and a period under target but still above break-even.",
              "refs": [
                [
                  "1901",
                  131
                ],
                [
                  "1901",
                  513
                ],
                [
                  "1901",
                  609
                ]
              ],
              "docs": []
            },
            {
              "title": "Record the instructor’s matching branch",
              "note": "Document whether the example points to waiting, increasing, or checking the minimum before reducing spend. Record what applies to this account separately from the instructor’s example.",
              "refs": [
                [
                  "1901",
                  347
                ],
                [
                  "1901",
                  566
                ],
                [
                  "1901",
                  487
                ]
              ],
              "docs": [
                "5310"
              ]
            }
          ]
        },
        {
          "key": "follow",
          "name": "Recheck",
          "prompt": "Next review, funnel issue or creative test",
          "condition": "",
          "tasks": [
            {
              "title": "Recheck after a change",
              "note": "Compare the result with the target again. When performance falls, check the website, cart, product page and stock. At the minimum spend, the lesson turns to work outside the account.",
              "refs": [
                [
                  "1901",
                  390
                ],
                [
                  "1901",
                  702
                ],
                [
                  "1906",
                  1574
                ]
              ],
              "docs": []
            },
            {
              "title": "Feed the next test with what earned spend",
              "note": "Review the angle, avatar and creative style behind the result. Return to the concept plan or go back to research when the explanation is still unclear.",
              "refs": [
                [
                  "1901",
                  751
                ],
                [
                  "04",
                  531
                ],
                [
                  "1603",
                  774
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "extra",
          "name": "Supplemental campaigns",
          "prompt": "Evidence for the separate setup and result",
          "condition": "For the separate testing and retesting examples",
          "tasks": [
            {
              "title": "Review the ad-set budget example",
              "note": "Check spend and targets in the main campaign before considering a separate ad-set budget (ABO) test. The instructor uses it to control how much a candidate receives.",
              "refs": [
                [
                  "1806",
                  187
                ],
                [
                  "1806",
                  786
                ],
                [
                  "1802",
                  147
                ]
              ],
              "docs": []
            },
            {
              "title": "Keep the graveyard retest separate",
              "note": "The example revisits previous losers under a cost-per-result goal. The instructor says the extra spend’s incremental effect was still being tested.",
              "refs": [
                [
                  "1805",
                  120
                ],
                [
                  "1805",
                  51
                ],
                [
                  "1805",
                  381
                ]
              ],
              "docs": []
            },
            {
              "title": "Revisit earlier seasonal winners",
              "note": "Check whether an older ad’s season has returned before considering it again.",
              "refs": [
                [
                  "1811",
                  205
                ],
                [
                  "1811",
                  378
                ]
              ],
              "docs": []
            }
          ]
        },
        {
          "key": "surf",
          "name": "Intraday review",
          "prompt": "Interval, revenue and spend across channels",
          "condition": "For the advanced surf scaling example",
          "tasks": [
            {
              "title": "Compare matching intervals",
              "note": "The presenter changes the interval with activity level. Compare store revenue with spend across channels for the same period. The adjustments in this example differ from the regular protocol.",
              "refs": [
                [
                  "1904",
                  147
                ],
                [
                  "1904",
                  291
                ],
                [
                  "1904",
                  374
                ]
              ],
              "docs": []
            }
          ]
        }
      ],
      "related": [
        {
          "title": "Volume, intent and systems",
          "refs": [
            [
              "1105",
              42
            ]
          ]
        }
      ]
    }
  ]
};
