// ===== DATA: edit this block after each check =====
const PX={"UMS":{"start":"2021-12-20","c":[1.144,1.216,1.152,1.152,1.056,0.952,0.984,0.992,0.976,0.976,0.952,0.904,0.936,0.968,0.968,0.968,0.952,0.96,0.96,0.928,0.928,0.944,0.92,0.952,0.928,0.88,0.888,0.88,0.896,0.872,0.928,0.944,0.96,0.968,1.008,1.08,1.064,1.064,1.056,1.048,1.016,1.024,0.808,0.692,0.708,0.744,0.856,0.984,1.016,1.0,1.016,0.984,0.936,0.944,0.984,1.0,1.024,1.056,1.048,0.912,0.912,0.904,0.816,0.824,0.848,0.856,0.888,0.88,0.864,0.848,0.824,0.816,0.748,0.788,0.856,0.864,0.824,0.856,0.816,0.848,0.84,0.864,0.88,0.856,0.84,0.84,0.88,0.952,1.0,0.984,1.008,1.0,1.04,1.048,1.064,0.96,1.016,1.048,1.032,1.0,1.008,1.008,1.008,1.056,1.032,1.072,1.032,1.04,1.056,1.08,1.04,1.048,1.168,1.2,1.104,1.096,1.056,1.08,1.08,1.088,1.08,1.032,1.064,1.04,1.056,0.848,0.92,0.968,0.984,0.968,0.984,0.944,0.952,0.944,0.936,0.904,0.856,0.824,0.832,0.848,0.816,0.792,0.8,0.84,0.856,0.864,0.832,0.84,0.824,0.8,0.832,0.824,0.832,0.824,0.808,0.8,0.776,0.816,0.84,0.808,0.824,0.832,0.84,0.84,0.84,0.864,0.816,0.896,0.896,0.896,0.888,0.824,0.772,0.808,0.864,0.848,0.84,0.928,0.912,0.936,0.968,0.968,0.968,1.088,1.072,1.08,1.16,1.216,1.224,1.184,1.12,1.104,1.104,1.072,1.08,1.136,1.104,1.192,1.16,1.064,1.136,1.184,1.208,1.136,1.104,1.112,1.088,1.088,1.112,1.144,1.152,1.2,1.34,1.29,1.34,1.25,1.34,1.35,1.45,1.53,1.52,1.57,1.57,1.55,1.7,1.92,2.14,2.18,2.33,2.84,2.63,2.8,2.53,2.52,2.73,2.51,2.59,2.57,2.44,2.49,2.28,2.41,2.72,2.77,2.67,2.54,2.56,2.69,2.72,2.89,2.81,2.39,2.14,2.01,1.69,1.84,1.59,1.64,1.74,1.57,1.63,1.67]},"FRENCKEN":{"start":"2021-12-20","c":[1.81,1.97,1.84,1.82,1.72,1.6,1.79,1.75,1.65,1.63,1.62,1.54,1.64,1.67,1.66,1.61,1.56,1.5,1.43,1.36,1.31,1.18,1.13,1.18,1.16,1.06,1.13,1.11,1.11,1.1,1.2,1.22,1.25,1.22,1.14,1.16,1.16,1.13,1.13,1.12,0.975,0.975,0.865,0.775,0.8,0.875,1.03,1.1,1.19,1.0,0.995,0.95,0.92,0.945,0.94,0.955,0.97,1.14,1.15,1.16,1.16,1.15,0.98,0.985,1.03,1.06,1.13,1.13,1.1,1.04,1.04,1.01,0.935,0.94,0.845,0.885,0.92,0.935,0.87,0.9,0.88,0.915,0.885,0.86,0.835,0.825,0.98,1.01,1.04,1.02,1.12,1.08,1.12,1.07,1.18,1.06,1.07,1.1,1.09,1.07,1.13,1.19,1.25,1.31,1.31,1.35,1.3,1.32,1.31,1.39,1.31,1.3,1.42,1.54,1.65,1.74,1.63,1.65,1.67,1.62,1.6,1.51,1.47,1.37,1.41,1.38,1.45,1.45,1.59,1.57,1.59,1.63,1.66,1.63,1.51,1.37,1.25,1.25,1.4,1.37,1.28,1.18,1.25,1.33,1.36,1.35,1.28,1.24,1.19,1.16,1.21,1.18,1.22,1.18,1.18,1.17,1.09,1.13,1.18,1.12,1.12,1.13,1.13,1.12,1.1,1.09,1.04,1.06,1.07,1.09,1.06,0.98,0.935,0.955,1.05,1.01,1.04,1.16,1.13,1.15,1.18,1.17,1.15,1.26,1.26,1.31,1.45,1.67,1.65,1.63,1.48,1.41,1.43,1.42,1.42,1.48,1.4,1.52,1.52,1.41,1.57,1.65,1.61,1.54,1.42,1.41,1.39,1.38,1.36,1.38,1.42,1.43,1.59,1.56,1.67,1.67,1.87,1.89,2.16,2.01,1.99,2.08,2.11,2.03,2.38,2.53,2.66,2.68,2.93,3.18,2.96,3.29,2.92,2.83,3.13,2.97,2.94,2.76,2.63,2.69,2.47,2.57,2.63,2.58,2.35,2.3,2.45,2.57,2.63,2.69,2.54,2.26,2.05,2.01,1.73,1.84,1.56,1.58,1.69,1.54,1.6,1.64]},"AEM":{"start":"2021-12-20","c":[5.089,5.208,4.98,5.079,4.891,4.545,4.564,4.475,4.208,4.168,4.099,4.188,4.376,4.594,4.703,4.743,4.822,4.802,4.762,4.792,4.446,4.406,4.297,4.515,4.406,4.139,4.119,4.119,4.02,3.931,4.149,4.317,4.337,4.337,4.495,4.594,4.485,4.337,4.297,4.149,3.96,4.099,3.149,3.05,3.079,3.317,3.604,3.485,3.733,3.802,3.743,3.584,3.485,3.386,3.446,3.307,3.386,3.416,3.406,3.287,3.307,3.347,2.752,2.851,2.96,2.921,3.149,3.287,3.297,3.267,3.347,3.545,3.337,3.188,3.455,3.624,3.653,3.911,3.584,3.673,3.703,3.842,3.881,3.822,3.663,3.386,3.168,3.396,3.485,3.366,3.386,3.317,3.406,3.347,3.653,3.485,3.416,3.515,3.307,3.257,3.356,3.267,3.267,3.366,3.248,3.426,3.327,3.366,2.871,2.772,2.594,2.554,2.733,2.733,2.218,2.307,2.208,2.198,2.168,2.366,2.455,2.267,2.347,2.337,1.95,1.822,1.881,1.83,1.97,1.92,1.89,1.8,1.81,1.88,1.8,1.71,1.55,1.45,1.22,1.27,1.27,1.24,1.27,1.34,1.38,1.44,1.33,1.35,1.33,1.28,1.31,1.39,1.38,1.32,1.39,1.37,1.29,1.38,1.54,1.62,1.56,1.53,1.49,1.46,1.46,1.51,1.32,1.3,1.36,1.33,1.32,1.24,1.05,1.09,1.22,1.19,1.16,1.24,1.23,1.24,1.27,1.26,1.23,1.52,1.45,1.45,1.54,1.72,1.6,1.52,1.45,1.47,1.53,1.54,1.56,1.85,1.81,2.04,1.86,1.71,1.84,1.9,1.83,1.81,1.66,1.69,1.67,1.65,1.62,1.73,1.74,1.73,1.89,1.85,1.93,1.81,2.01,2.02,2.9,3.25,3.34,4.1,4.55,4.16,4.82,5.08,6.06,7.35,7.38,9.25,9.56,10.4,9.57,9.99,10.7,9.82,10.2,9.55,8.64,8.99,8.24,9.15,10.46,9.36,8.85,8.7,9.73,9.41,9.61,10.44,11.18,8.9,7.95,7.45,6.2,7.1,5.69,6.09,5.91,4.49,4.83,4.6]},"MMH":{"start":"2021-12-20","c":[3.26,3.38,3.35,3.31,3.31,3.34,3.33,3.32,3.3,3.27,3.22,3.17,3.22,3.21,3.23,3.21,3.19,3.14,3.17,3.07,3.03,3.07,3.05,3.05,3.02,3.03,2.96,2.9,2.98,2.93,2.97,2.98,3.02,3.01,3.04,3.1,3.25,3.17,3.15,3.12,3.0,3.02,2.83,2.65,2.76,2.68,2.69,2.8,2.72,2.75,2.65,2.66,2.65,2.64,2.56,2.6,2.58,2.56,2.42,2.18,2.25,2.3,2.14,2.08,2.06,2.0,2.01,2.0,1.95,2.03,2.1,1.99,1.97,1.88,1.88,1.82,1.75,1.72,1.67,1.75,1.96,2.0,1.98,1.93,1.9,1.8,1.81,1.82,1.89,1.92,1.94,1.91,1.9,1.92,1.91,1.89,1.85,1.78,1.77,1.79,1.8,1.81,1.81,1.89,1.86,1.93,1.91,2.03,1.97,2.0,1.81,1.63,1.66,1.67,1.66,1.6,1.5,1.43,1.37,1.53,1.48,1.44,1.47,1.49,1.45,1.52,1.58,1.62,1.6,1.55,1.59,1.57,1.55,1.59,1.6,1.6,1.52,1.47,1.51,1.46,1.54,1.5,1.54,1.61,1.61,1.7,1.72,1.71,1.65,1.69,1.63,1.59,1.6,1.66,1.68,1.65,1.63,1.66,1.67,1.66,1.63,1.66,1.76,1.73,1.71,1.67,1.64,1.6,1.59,1.59,1.62,1.6,1.42,1.48,1.54,1.63,1.62,1.58,1.61,1.58,1.59,1.58,1.56,1.63,1.61,1.62,1.79,1.84,1.78,1.84,1.79,1.84,1.81,1.8,1.83,1.82,1.8,1.82,1.81,1.71,1.77,1.78,1.75,1.69,1.67,1.65,1.63,1.62,1.58,1.62,1.63,1.62,1.63,1.64,1.68,1.62,1.72,1.74,1.98,1.89,1.92,1.93,2.34,2.43,2.67,3.18,3.24,3.34,3.2,3.57,3.22,3.19,2.82,2.93,2.97,2.86,2.82,2.82,2.66,2.68,2.68,2.73,2.8,2.76,2.8,2.64,2.64,2.63,2.72,2.73,2.68,2.62,2.47,2.53,2.19,2.35,2.23,2.32,2.4,2.26,2.3,2.32]},
"BIREN":{"start":"2025-12-29","c":[34.46,34.06,38.14,35.8,34.8,31.78,36.0,35.58,38.02,32.44,32.26,31.62,28.58,29.5,35.3,47.8,46.3,46.6,56.65,47.84,48.88,61.75,55.8,49.98,61.45,57.0,51.3,44.98,35.8,36.66,31.18,40.02,36.44,37.74,39.24,41.6,35.46,37.94,38.16,35.9,31.0,25.12,23.7,20.1,19.39,20.98,19.42,16.44,17.64,18.37,16.6,15.06]}};
const ASOF="2026-12-27";      // day of this check
const LAST="2026-12-24";      // trading day of the prices below
const STOCKS={
UMS:{name:"UMS Integration",short:"UMS",find:"558 ums holdings",fy0:2021,ticker:"SGX: 558",price:1.67,time:"24 Dec 2026, 12:08 SGT",
 line:"The business is growing, but the price is above the rule price and a US export bill is an open risk.",
 eps:[6.336,11.738,7.156,4.577,4.688],pe:[8.0,15.0,18.0,24.2],profit:[53.1,98.2,60.0,40.6,41.6],pace:84.3,paceNote:"3Q26 profit x 4",flagOpen:true,flagShort:"US export bill",
 steady:[true,"Profit in all 5 years"],safe:[true,"Cash S$49.0m, debt S$5.0m at 30 Sep 2026, before S$138.6m of placement money"],flag:"US Export Control Modernization Act passed Congress about 21 Dec 2026. Trump said on 24 Dec he will sign it. No confirmed signing found as of 27 Dec. China has promised countermeasures.",
 gate:[["Revenue growth, 2+ quarters",1,"2Q26 +29%, 3Q26 +61%"],["Profitable",1,"3Q26 profit S$21.1m, +102%"],["No new red flag",0,"US export bill is open"]],
 fin:[["2023","299.9","60.0"],["2024","242.1","40.6"],["2025","251.1","41.6"],["3Q 2026","95.4","21.1"]],
 harsh:0.55,harshNote:"Two falls like 2023 and 2024 in a row and the 2023 margin, with the average P/E",bear:.93,mid:1.61,bull:2.28,range:[[1.51,1.85,78],[1.37,2.04,79]],
 agree:"Not fully. Profit x P/E gives S$1.61 at the current pace. The cash flow model gives S$1.35 at 10% yearly growth, and needs about 16% a year for 5 years to justify S$1.67.",
 change:["Final US export rules are published and UMS says orders are unaffected","4Q26 revenue holds near S$95m and material margin stops falling","Big tech spending plans for 2027 stay strong"],
 unknown:["Whether parts suppliers fall under the final export rules","Current share of sales from the largest customer (sources disagree: 69% to 90%)","The rule price does not adjust for the 2026 share placement"]},
FRENCKEN:{name:"Frencken Group",short:"Frencken",find:"e28",fy0:2021,ticker:"SGX: E28",price:1.64,time:"24 Dec 2026, 12:04 SGT",
 line:"Sales are recovering, but the price is above the rule price, cash flow is uneven and a US export bill is an open risk.",
 eps:[13.8,12.2,7.6,8.69,9.16],pe:[7.7,17.8,13.0,15.1],profit:[58.7,51.9,32.5,37.1,39.1],pace:52.0,paceNote:"3Q26 profit x 4",flagOpen:true,flagShort:"US export bill",
 steady:[true,"Profit in all 5 years"],safe:[true,"Net cash S$166.8m at 30 Sep 2026, including S$97.1m of placement money. About S$64m of leases not counted"],flag:"The US export bill targets DUV machines. Frencken supplies ASML, and its 3Q26 growth came from parts for them. Trump said on 24 Dec he will sign it. No confirmed signing found as of 27 Dec. China has promised countermeasures.",
 gate:[["Revenue growth, 2+ quarters",1,"2Q26 +4.7%, 3Q26 +12.8%"],["Profitable",1,"3Q26 profit S$13.0m, +31.3%"],["No new red flag",0,"US export bill is open"]],
 fin:[["2023","742.9","32.5"],["2024","794.3","37.1"],["2025","865.1","39.1"],["3Q 2026","238.5","13.0"]],
 harsh:0.92,harshNote:"The 2023 sales fall twice in a row and the 2023 margin, with the average P/E",bear:1.01,mid:1.68,bull:1.99,range:[[1.50,1.79,77],[1.38,1.95,72]],
 agree:"No. Profit x P/E gives S$1.68 at the current pace. The cash flow model gives S$1.76 or S$0.69 depending on the starting year, so cash is too uneven to rely on.",
 change:["Final US export rules are published and Frencken says orders are unaffected","Full-year operating cash flow turns positive","Gross margin holds near 15.9%"],
 unknown:["How much of sales the export bill could reach","Bear and bull profits are rough: the cost rule was 2% and 9% off in checks","The rule price does not adjust for the 2026 share placement"]},
AEM:{"name": "AEM Holdings", "short": "AEM", "find": "awx aem sgd", "fy0": 2021, "ticker": "SGX: AWX", "price": 4.6, "time": "24 Dec 2026, 12:15 SGT", "line": "Sales are booming, but the price is above the rule price, a US lawsuit and an export bill are open risks, and AEM's rule price is less reliable than the others.", "eps": [31.46, 40.66, -0.4, 3.655, 5.402], "pe": [8.33, 0, 39.4, 31.84], "profit": [92.0, 126.8, -1.2, 11.4, 17.0], "pace": 139.1, "paceNote": "3Q26 profit x 4, without a one-off tax credit", "flagOpen": true, "flagShort": "US lawsuit and US export bill", "steady": [true, "One loss year (2023), then profit and higher net assets. The rule allows this"], "safe": [true, "Cash S$69.0m, debt S$25.0m at 30 Sep 2026"], "flag": "<b>Lawsuit:</b> Cohu and Delta Design sued AEM in the US on 24 Nov 2026 over thermal control technology. They want damages, a court order and ownership of some AEM patents. AEM says the claims have no merit and kept its 2026 guidance. No ruling yet.<br><b>Export bill:</b> it covers some chip test equipment, and China was about 24% of AEM's sales in the first half of 2026. Trump said on 24 Dec he will sign it. No confirmed signing found as of 27 Dec. China has promised countermeasures.", "gate": [["Revenue growth, 2+ quarters", 1, "2Q26 +25%, 3Q26 +111%"], ["Profitable", 1, "3Q26 profit S$42.6m, or S$34.8m without a one-off tax credit"], ["No new red flag", 0, "US lawsuit and export bill are open"]], "fin": [["2023", "481.3", "−1.2"], ["2024", "380.4", "11.4"], ["2025", "399.3", "17.0"], ["3Q 2026", "204.9", "42.6"]], "finNote": "3Q 2026 profit includes a one-off tax credit of S$7.8m.", "harsh": 1.55, "harshNote": "Two falls like 2023 and 2024 in a row and the lowest recent margin, with the average P/E", "bear": 2.79, "mid": 11.57, "bull": 13.26, "bullNote": "the top of AEM's own 2026 guidance, which implies 12.5 cents a share in 4Q26, x 4", "warn": {"text": "<b>Do not rely on the high values here.</b> AEM's average P/E of 26.5x is pushed up by 2024 and 2025, when its profit was tiny. In 2022, its last big profit year, the P/E was only 8.3x.", "head": ["Case", "At 26.5x", "At 8.3x"], "rows": [["Harsh", "S$1.55", "S$0.49"], ["Bear", "S$2.79", "S$0.88"], ["Rule price", "S$4.28", "S$1.35"], ["Current pace", "S$11.57", "S$3.63"], ["Bull", "S$13.26", "S$4.16"]]}, "lossNote": "At AEM's 2022 P/E of 8.3x, the bear value would be S$0.88 and the harsh value S$0.49.", "range": [[3.97, 5.33, 83], [3.42, 6.18, 77]], "agree": "No, so the honest answer is <b>not sure</b>. The current pace is worth S$11.57 at the average P/E but only S$3.63 at the 2022 P/E. Cash is too uneven to settle it: operations brought in S$136.0m in 2025, helped by selling down stock, and S$12.5m in the first half of 2026.", "change": ["The lawsuit is dismissed or settled for an amount AEM can afford", "Results show AEM keeping its customers after Advantest's rival system ships", "Final US export rules are published and AEM says orders are unaffected", "Full-year 2026 results in early 2027, which will reset the rule price"], "unknown": ["What the lawsuit could cost. The amount claimed is not stated", "How much of sales each of the two largest customers makes up", "Gross margin for 3Q26. The cases use the first-half figure of 33.1%"]},
MMH:{"name": "Micro-Mechanics", "short": "Micro-Mechanics", "find": "5dd mmh micro mechanics", "fy0": 2022, "fyNote": "Years end in June", "ticker": "SGX: 5DD", "price": 2.32, "time": "24 Dec 2026, 12:04 SGT", "line": "The closest to a buy signal on this page. The price is only just above the rule price, but the US export bill is an open risk.", "eps": [14.25, 7.03, 5.78, 8.92, 11.44], "pe": [24.89, 27.16, 18.16, 24.87], "profit": [19.8, 9.8, 8.0, 12.4, 15.9], "pace": 25.6, "paceNote": "July to September 2026 profit x 4", "flagOpen": true, "flagShort": "US export bill", "steady": [true, "Profit in all 5 years"], "safe": [true, "Cash S$33.3m, no bank borrowings at 30 Sep 2026"], "flag": "The US export bill targets chipmaking equipment. Micro-Mechanics makes tools and parts for chip factories, and China was 30.7% of sales in July to September 2026. No company statement on the bill was found. Trump said on 24 Dec he will sign it. No confirmed signing found as of 27 Dec. China has promised countermeasures.", "gate": [["Revenue growth, 2+ quarters", 1, "Apr to Jun 2026 +29%, Jul to Sep +45%"], ["Profitable", 1, "Jul to Sep 2026 profit S$6.4m, +103%"], ["No new red flag", 0, "US export bill is open"]], "fin": [["Year to Jun 2024", "57.9", "8.0"], ["Year to Jun 2025", "65.2", "12.4"], ["Year to Jun 2026", "75.5", "15.9"], ["Jul to Sep 2026", "24.2", "6.4"]], "harsh": 1.85, "harshNote": "The 2023 and 2024 sales falls in a row and the 2023 margin, with the average P/E", "bear": 2.34, "mid": 4.39, "bull": 5.01, "bullNote": "one year of the growth needed for the company's own S$150m sales goal by 2031", "lossNote": "These cases start from a record quarter, so they may be too kind. If profit went back to S$8.0m, as in the year to June 2024, the same P/E gives S$1.37.", "range": [[2.19, 2.45, 82], [2.07, 2.6, 78]], "agree": "Partly. Profit x P/E gives S$4.39 at the current pace, using a record quarter. The cash flow model starts from last year's free cash flow of about S$15.3m. It gives S$2.41 at 10% yearly growth, and today's price needs about 9% a year for 5 years.", "change": ["Final US export rules are published and Micro-Mechanics says orders are unaffected", "The price falls to the rule price or lower", "Gross margin stays above 50%, as the company aims for"], "unknown": ["Whether its tools and parts fall under the final export rules", "Bear and harsh profits are rough: the cost rule was 8% and 5% off in checks", "Whether the 55.0% gross margin will last. It is the highest in 20 quarters", "Few shares trade each day, so buying or selling at the shown price may be hard"]},
BIREN:{"kind":"a","cur":"HK$","name":"Biren Technology","short":"Biren","find":"6082 06082 hk gpu shanghai","ticker":"HKEX: 6082","price":15.06,"time":"24 Dec 2026, 12:08 SGT","lot":200,"fx":6.03,"fxNote":"S$1 = HK$6.03, Yahoo, 27 Dec 2026","line":"Sales are growing fast, but Biren loses money, burns cash and has a big share unlock around 2 Jan 2027.","risk":"High","flagOpen":true,"flagShort":"Share unlock and US chip rules","why":[["Chip supplier","No","fail","Biren designs AI chips. The rule failed on US chip makers in our test"],["Steady profit","Fail","fail","A loss in every year from 2022 to 2025"],["More cash than debt","Pass","pass","About RMB 6.2bn cash, RMB 0.3bn debt including leases at 30 Jun 2026, before two share sales"],["Fair price","Cannot check","warn","No profit, so there is no P/E"],["No open red flag","Fail","fail","Share unlock and US chip rules"]],"unlock":"<b>Pre-IPO shares cannot be sold before 2 Jan 2027.</b> That is a Saturday, so the first trading day is Monday 4 Jan. Estimates of how many shares come free differ widely: about 0.87 billion (my reading of the filings) to 71% of all 2.73 billion shares (Aequitas Research). Owners can sell, but do not have to. When an earlier lock-up ended, the price fell 21% on 2 Jul 2026.","cases":[["Cash per share",5.49],["Bear case",7.63],["Base case",18.0],["Bull case",37.22]],"caseRows":[["Bear","RMB 2.5bn","5x (4 to 6)","HK$6.65 to 8.61"],["Base","RMB 5bn","7x (6 to 8)","HK$15.95 to 20.04"],["Bull","RMB 9bn","9x (8 to 10)","HK$33.54 to 40.91"]],"need":"At 7x sales, today's price already needs about RMB 4.0bn of sales in 2027. That is 1.8x the last 12 months (RMB 2.2bn).","cash":[["Cash used by operations","1,073","2,015"],["Equipment and software","109","305"],["Lease payments","9","11"],["Total cash out","1,191","2,331"]],"cashNote":"I estimate about RMB 12.8bn of net cash now, after two share sales (net HK$11.1bn) and an assumed RMB 2.5bn of spending since June. At the first-half pace that lasts about 2.7 years.","fy0":2022,"revNote":"Yearly sales in RMB million. <b>Sales tripled in 2025, and the first half of 2026 (RMB 1,236m) beat the whole of 2025.</b>","fin":[["2024","336.8","−767"],["2025","1,034.6","−874"],["1H 2026","1,235.5","−337"]],"finNote":"Adjusted loss leaves out one-off accounting items. The full 2025 loss was RMB 16,493m, mostly a non-cash charge on pre-IPO investor rights. The full 1H 2026 loss was RMB 377m.","gate":[["Revenue growth, 2+ periods",1,"Second half 2025 +228%, first half 2026 +1,998%, from a tiny base"],["Profitable, or a clear path",0,"Losses are shrinking, but cash use nearly doubled","Not yet"],["No new red flag",0,"Share unlock and US chip rules"]],"range":[[13.04,17.39],[11.17,20.31]],"change":["The price holds for 4 to 6 weeks after the unlock on 4 Jan","A confirmed volume order for the new BR20X chip","Full-year 2026 results show less cash going out and customers paying faster","No third share sale at a lower price"],"agree":"No. The cases run from HK$7.63 to HK$37.22, so the honest answer is \"not sure\". Almost all of the value depends on 2027 sales, which nobody knows. This method is for loss-making companies and has not been tested.","flag":"<b>Share unlock:</b> see the date above. Biren also sold new shares twice in 2026, at HK$46.20 in July and HK$31.08 in October.<br><b>US rules:</b> Biren has been on the US Entity List since October 2023. A US rule in force since 19 Nov 2026 tightens checks before chip factories accept advanced orders. The export bill passed by Congress covers chipmaking equipment, which could slow Chinese factories. Trump said on 24 Dec he will sign it. No confirmed signing found as of 27 Dec.<br><b>The other side:</b> tighter US rules can also push Chinese buyers to local chips like Biren's.","unknown":["How many shares can really be sold from 4 Jan","Sales and cash since 30 June 2026. No third-quarter figures found","Which factories make the new BR20X chip, and how many they can make. The 2027 timetable comes from news reports, not a filing","Three customers made up 74% of first-half sales. Their names were not found"],"how":"Value = (2027 sales x a sales multiple + cash left at the end of 2027) / number of shares, turned into HK$ at 0.8518 RMB (Yahoo, 26 Dec 2026). These are my assumptions, not forecasts: cash left of RMB 7bn, 9bn and 10bn, and 3.0 billion shares in the bear case (more share sales) or 2.87 billion in the others. Today the company trades at 15.8x last-12-month sales, or about 10x after taking out cash."}};
const HL={"UMS":{"h":[1.144,1.216,1.224,1.176,1.168,1.056,0.984,1.04,1.008,1.0,1.0,0.944,0.952,0.992,0.992,1.008,0.968,0.976,0.96,0.96,0.984,0.952,0.944,0.968,0.96,0.92,0.912,0.92,0.904,0.896,0.928,0.96,0.96,0.984,1.024,1.088,1.088,1.072,1.088,1.088,1.048,1.032,1.016,0.816,0.74,0.748,0.856,1.0,1.032,1.016,1.024,1.032,1.016,0.952,0.992,1.024,1.032,1.072,1.08,1.072,0.936,0.936,0.904,0.848,0.856,0.872,0.896,0.904,0.896,0.864,0.848,0.848,0.832,0.796,0.864,0.872,0.88,0.872,0.872,0.856,0.872,0.864,0.888,0.88,0.88,0.856,0.912,0.96,1.0,1.024,1.024,1.024,1.04,1.056,1.072,1.072,1.04,1.072,1.064,1.04,1.024,1.024,1.032,1.056,1.056,1.08,1.08,1.056,1.064,1.128,1.072,1.072,1.168,1.208,1.264,1.128,1.088,1.088,1.104,1.096,1.096,1.08,1.064,1.08,1.072,1.008,0.936,0.992,0.992,0.984,1.008,0.984,0.968,0.96,0.984,0.936,0.92,0.84,0.864,0.864,0.848,0.832,0.808,0.856,0.872,0.872,0.872,0.848,0.84,0.824,0.84,0.864,0.848,0.832,0.848,0.816,0.808,0.832,0.848,0.856,0.84,0.84,0.84,0.84,0.84,0.872,0.88,0.904,0.904,0.92,0.896,0.896,0.816,0.816,0.864,0.864,0.864,0.936,0.928,0.952,0.976,0.992,0.992,1.096,1.112,1.088,1.168,1.216,1.256,1.28,1.2,1.128,1.128,1.104,1.096,1.16,1.168,1.2,1.2,1.136,1.152,1.192,1.264,1.224,1.152,1.128,1.112,1.096,1.112,1.152,1.168,1.22,1.35,1.33,1.35,1.34,1.39,1.38,1.45,1.64,1.57,1.61,1.64,1.62,1.73,1.98,2.21,2.28,2.4,3.15,2.9,2.83,2.79,2.59,2.83,2.88,2.74,2.66,2.7,2.66,2.52,2.49,2.92,2.91,2.8,2.69,2.64,2.7,2.81,2.89,2.97,2.84,2.41,2.28,2.14,1.94,1.85,1.73,1.86,1.74,1.68,1.72],"l":[1.136,1.136,1.144,1.128,1.04,0.944,0.944,0.96,0.968,0.92,0.944,0.84,0.856,0.928,0.96,0.952,0.92,0.936,0.92,0.912,0.896,0.912,0.888,0.92,0.92,0.88,0.864,0.88,0.864,0.872,0.872,0.912,0.936,0.944,0.968,1.008,1.04,1.032,1.016,1.04,0.976,0.984,0.808,0.688,0.692,0.712,0.736,0.88,0.968,0.976,0.992,0.984,0.928,0.928,0.936,0.976,0.984,1.024,1.008,0.904,0.88,0.896,0.816,0.808,0.8,0.832,0.84,0.872,0.856,0.832,0.808,0.816,0.74,0.724,0.764,0.84,0.808,0.824,0.8,0.808,0.832,0.832,0.856,0.824,0.84,0.824,0.816,0.872,0.952,0.968,0.976,0.984,0.992,1.032,1.032,0.96,0.96,0.976,1.016,0.976,0.992,0.984,0.976,0.992,1.024,1.032,1.024,1.024,1.032,1.056,1.008,1.04,1.048,1.144,1.08,1.064,1.056,1.048,1.056,1.072,1.064,1.016,1.024,1.04,1.032,0.816,0.832,0.92,0.944,0.96,0.944,0.944,0.92,0.928,0.928,0.872,0.856,0.8,0.816,0.824,0.808,0.788,0.776,0.808,0.824,0.848,0.824,0.808,0.816,0.8,0.8,0.808,0.816,0.808,0.808,0.796,0.772,0.776,0.808,0.808,0.8,0.816,0.816,0.816,0.816,0.832,0.808,0.816,0.856,0.888,0.88,0.816,0.728,0.78,0.8,0.84,0.832,0.84,0.904,0.904,0.912,0.944,0.96,0.936,1.056,1.04,1.072,1.144,1.2,1.144,1.112,1.072,1.088,1.064,1.056,1.072,1.104,1.096,1.152,1.056,1.064,1.144,1.176,1.128,1.096,1.096,1.08,1.08,1.032,1.12,1.12,1.136,1.18,1.26,1.28,1.23,1.28,1.34,1.3,1.32,1.42,1.47,1.5,1.52,1.54,1.66,1.89,2.12,2.17,2.28,2.44,2.67,2.44,2.37,2.55,2.5,2.45,2.46,2.43,2.42,2.08,2.25,2.4,2.73,2.6,2.49,2.53,2.49,2.62,2.63,2.72,2.29,2.13,2.01,1.51,1.73,1.56,1.51,1.62,1.56,1.52,1.64]},"FRENCKEN":{"h":[1.82,1.98,2.0,1.9,1.84,1.73,1.8,1.83,1.78,1.69,1.7,1.62,1.64,1.72,1.71,1.72,1.61,1.58,1.48,1.45,1.36,1.33,1.19,1.23,1.19,1.14,1.15,1.16,1.13,1.11,1.2,1.26,1.26,1.31,1.23,1.2,1.17,1.16,1.19,1.14,1.11,1.02,0.96,0.91,0.855,0.885,1.04,1.12,1.2,1.2,1.04,1.02,0.965,0.955,0.985,0.995,0.975,1.19,1.23,1.18,1.21,1.19,1.13,1.03,1.04,1.07,1.16,1.17,1.18,1.11,1.06,1.06,1.03,0.955,0.92,0.885,0.92,0.95,0.94,0.935,0.925,0.93,0.925,0.89,0.88,0.85,1.0,1.05,1.05,1.07,1.14,1.12,1.13,1.13,1.19,1.18,1.13,1.12,1.15,1.1,1.17,1.2,1.29,1.32,1.34,1.38,1.37,1.35,1.32,1.44,1.39,1.35,1.43,1.61,1.66,1.74,1.72,1.7,1.71,1.68,1.64,1.59,1.54,1.5,1.41,1.43,1.49,1.53,1.62,1.65,1.64,1.66,1.69,1.68,1.68,1.53,1.38,1.28,1.44,1.41,1.38,1.33,1.27,1.35,1.38,1.38,1.37,1.3,1.26,1.2,1.26,1.27,1.25,1.22,1.23,1.19,1.18,1.15,1.18,1.2,1.14,1.16,1.14,1.13,1.13,1.15,1.1,1.09,1.1,1.13,1.11,1.06,0.995,0.99,1.06,1.05,1.05,1.18,1.17,1.17,1.2,1.21,1.2,1.29,1.29,1.32,1.49,1.69,1.72,1.72,1.62,1.51,1.45,1.46,1.44,1.51,1.51,1.53,1.57,1.49,1.59,1.67,1.68,1.65,1.56,1.45,1.42,1.43,1.38,1.41,1.42,1.46,1.62,1.59,1.69,1.76,1.9,1.92,2.18,2.16,2.07,2.12,2.27,2.16,2.43,2.58,2.72,2.79,3.03,3.52,3.24,3.32,3.31,2.99,3.2,3.54,3.1,2.96,2.9,2.85,2.72,2.72,2.82,2.81,2.61,2.36,2.57,2.57,2.74,2.71,2.73,2.55,2.32,2.16,2.06,1.94,1.84,1.66,1.77,1.68,1.65,1.67],"l":[1.8,1.78,1.84,1.81,1.7,1.5,1.61,1.7,1.64,1.57,1.57,1.43,1.48,1.62,1.64,1.59,1.52,1.49,1.4,1.35,1.27,1.13,1.06,1.14,1.14,1.04,1.04,1.08,1.06,1.07,1.1,1.16,1.17,1.2,1.12,1.12,1.12,1.1,1.13,1.11,0.955,0.9,0.83,0.765,0.775,0.81,0.87,1.03,1.05,0.98,0.97,0.935,0.915,0.915,0.92,0.94,0.94,0.97,1.11,1.11,1.11,1.13,0.96,0.97,0.96,0.99,1.04,1.12,1.09,1.04,1.0,1.01,0.93,0.895,0.785,0.85,0.87,0.895,0.86,0.865,0.87,0.87,0.88,0.835,0.835,0.81,0.805,0.965,1.01,0.995,0.995,1.03,1.06,1.06,1.04,1.06,1.06,1.04,1.08,1.05,1.07,1.12,1.18,1.23,1.28,1.3,1.28,1.27,1.26,1.31,1.28,1.28,1.3,1.42,1.47,1.64,1.61,1.6,1.64,1.59,1.58,1.48,1.42,1.37,1.3,1.25,1.36,1.43,1.44,1.53,1.56,1.59,1.59,1.6,1.51,1.31,1.21,1.12,1.28,1.34,1.26,1.18,1.16,1.26,1.29,1.31,1.27,1.2,1.19,1.16,1.16,1.17,1.17,1.17,1.18,1.17,1.08,1.08,1.11,1.11,1.1,1.1,1.09,1.1,1.09,1.09,1.04,1.04,1.0,1.08,1.04,0.975,0.825,0.93,0.945,1.0,1.0,1.07,1.11,1.12,1.12,1.15,1.14,1.12,1.23,1.22,1.32,1.47,1.63,1.58,1.44,1.4,1.4,1.38,1.39,1.39,1.39,1.38,1.46,1.4,1.44,1.59,1.56,1.54,1.41,1.4,1.37,1.37,1.31,1.37,1.36,1.39,1.43,1.49,1.55,1.59,1.7,1.86,1.86,1.93,1.87,1.95,1.91,2.01,2.03,2.33,2.44,2.62,2.61,2.89,2.54,3.0,2.79,2.72,2.87,2.96,2.86,2.7,2.62,2.61,2.32,2.44,2.55,2.56,2.33,2.23,2.31,2.35,2.52,2.57,2.48,2.2,2.03,1.99,1.68,1.75,1.53,1.46,1.54,1.52,1.52,1.6]},"AEM":{"h":[5.1,5.24,5.26,5.29,5.11,4.97,4.61,4.72,4.43,4.26,4.24,4.31,4.41,4.68,4.72,4.81,4.88,4.92,4.81,4.92,4.79,4.49,4.45,4.56,4.51,4.35,4.18,4.2,4.1,4.02,4.15,4.32,4.38,4.4,4.64,4.66,4.57,4.49,4.44,4.29,4.13,4.11,4.04,3.26,3.26,3.35,3.63,3.65,3.82,3.93,3.89,3.8,3.63,3.52,3.5,3.53,3.44,3.54,3.54,3.49,3.33,3.4,3.1,2.86,3.01,2.99,3.19,3.31,3.37,3.33,3.42,3.73,3.58,3.33,3.52,3.71,3.7,3.98,3.98,3.78,3.88,3.87,3.9,3.93,3.88,3.63,3.35,3.5,3.57,3.55,3.42,3.38,3.43,3.43,3.66,3.68,3.5,3.56,3.55,3.31,3.56,3.36,3.32,3.45,3.36,3.47,3.46,3.42,3.22,2.95,2.8,2.66,2.75,2.83,2.75,2.4,2.33,2.27,2.22,2.45,2.5,2.45,2.41,2.48,2.35,1.95,1.93,1.97,2.0,2.03,1.95,1.89,1.85,1.97,1.91,1.8,1.73,1.5,1.51,1.34,1.31,1.38,1.29,1.4,1.39,1.47,1.48,1.37,1.37,1.33,1.34,1.43,1.45,1.37,1.42,1.39,1.4,1.39,1.55,1.77,1.62,1.61,1.55,1.49,1.47,1.64,1.55,1.36,1.4,1.38,1.35,1.32,1.16,1.12,1.23,1.23,1.23,1.3,1.25,1.27,1.29,1.32,1.27,1.58,1.54,1.49,1.56,1.74,1.72,1.65,1.61,1.49,1.53,1.58,1.57,1.87,1.96,2.04,2.04,1.85,1.87,1.95,1.92,1.86,1.81,1.72,1.71,1.7,1.65,1.75,1.76,1.78,1.9,1.92,1.99,1.93,2.08,2.05,2.99,3.27,3.42,4.1,4.68,4.5,4.84,5.15,6.19,8.36,7.89,10.68,9.84,10.51,10.4,10.19,11.02,10.91,11.05,10.23,9.88,9.45,8.9,9.16,11.54,10.73,9.5,9.0,9.85,9.57,10.65,10.45,11.2,11.28,9.09,8.65,8.11,7.69,7.06,6.8,6.33,5.89,5.09,5.0],"l":[5.06,5.1,4.94,4.93,4.85,4.5,4.4,4.46,4.17,3.91,4.06,3.87,4.03,4.38,4.55,4.62,4.65,4.76,4.65,4.72,4.45,4.26,4.22,4.33,4.29,4.07,3.98,4.05,4.01,3.92,3.95,4.11,4.25,4.25,4.44,4.45,4.46,4.32,4.26,4.13,3.87,3.87,3.1,3.0,3.05,3.13,3.28,3.48,3.43,3.56,3.64,3.58,3.47,3.38,3.34,3.3,3.23,3.39,3.36,3.28,3.24,3.27,2.67,2.73,2.81,2.78,2.91,3.16,3.24,3.22,3.22,3.33,3.24,3.02,3.1,3.5,3.54,3.63,3.5,3.5,3.65,3.64,3.77,3.59,3.66,3.33,3.05,3.1,3.42,3.37,3.29,3.23,3.29,3.29,3.32,3.47,3.33,3.38,3.25,3.12,3.24,3.24,3.19,3.24,3.24,3.25,3.32,3.33,2.87,2.72,2.57,2.53,2.54,2.69,2.07,2.19,2.18,2.12,2.14,2.11,2.32,2.23,2.29,2.33,1.91,1.78,1.81,1.83,1.85,1.9,1.88,1.73,1.76,1.8,1.79,1.69,1.55,1.33,1.18,1.16,1.24,1.24,1.22,1.28,1.3,1.39,1.33,1.31,1.32,1.26,1.22,1.28,1.37,1.31,1.33,1.33,1.28,1.28,1.38,1.55,1.5,1.52,1.41,1.42,1.42,1.47,1.32,1.29,1.25,1.32,1.3,1.22,1.0,1.05,1.08,1.16,1.15,1.2,1.2,1.22,1.2,1.25,1.22,1.19,1.45,1.4,1.43,1.54,1.6,1.49,1.41,1.41,1.48,1.49,1.5,1.53,1.8,1.75,1.85,1.71,1.75,1.85,1.78,1.78,1.66,1.67,1.66,1.64,1.58,1.63,1.69,1.7,1.73,1.81,1.83,1.78,1.84,2.0,1.95,2.73,2.91,3.26,3.77,4.1,4.16,4.71,4.91,6.33,7.18,7.42,7.98,9.53,9.01,8.56,9.93,9.65,9.56,9.26,8.6,8.65,7.21,8.07,8.91,9.28,8.8,8.55,8.74,8.8,9.51,9.13,10.34,8.57,7.78,7.23,5.5,6.67,5.56,5.65,5.1,4.43,4.42,4.54]},"MMH":{"h":[3.28,3.4,3.43,3.35,3.31,3.35,3.36,3.35,3.33,3.3,3.28,3.25,3.22,3.3,3.25,3.24,3.2,3.19,3.18,3.18,3.07,3.11,3.12,3.08,3.04,3.05,3.03,3.0,3.0,3.0,2.98,3.0,3.02,3.06,3.04,3.1,3.27,3.24,3.19,3.2,3.15,3.1,3.06,2.84,2.9,2.79,2.75,2.8,2.76,2.77,2.76,2.7,2.65,2.65,2.64,2.62,2.59,2.61,2.61,2.41,2.32,2.38,2.35,2.18,2.1,2.15,2.03,2.03,1.99,2.03,2.12,2.1,2.0,1.96,1.99,1.88,1.84,1.86,1.76,1.75,1.96,2.01,2.03,1.98,1.95,1.92,1.94,1.84,1.95,1.92,1.97,1.97,1.94,1.95,1.91,1.91,1.89,1.86,1.79,1.81,1.82,1.83,1.82,1.89,1.89,1.93,2.01,2.03,2.03,2.02,2.01,1.79,1.66,1.69,1.68,1.67,1.64,1.5,1.44,1.53,1.51,1.48,1.47,1.49,1.5,1.53,1.59,1.68,1.63,1.6,1.6,1.59,1.59,1.59,1.62,1.62,1.59,1.52,1.54,1.49,1.54,1.54,1.54,1.63,1.63,1.7,1.73,1.78,1.71,1.75,1.74,1.62,1.63,1.66,1.69,1.73,1.66,1.66,1.69,1.68,1.67,1.67,1.79,1.77,1.73,1.71,1.68,1.64,1.6,1.62,1.63,1.63,1.57,1.5,1.54,1.7,1.65,1.66,1.64,1.65,1.62,1.6,1.6,1.63,1.65,1.63,1.82,1.9,1.86,1.84,1.85,1.85,1.87,1.83,1.83,1.84,1.82,1.83,1.82,1.79,1.77,1.82,1.8,1.78,1.7,1.7,1.67,1.64,1.62,1.62,1.64,1.64,1.63,1.64,1.7,1.72,1.72,1.79,1.99,1.98,1.96,1.96,2.38,2.51,2.75,3.22,3.37,3.56,3.39,3.89,3.62,3.48,3.18,2.96,3.07,3.15,3.08,2.87,2.91,2.8,2.8,2.77,2.85,2.87,3.0,2.8,2.69,2.74,2.82,2.75,2.77,2.68,2.62,2.64,2.53,2.41,2.41,2.34,2.44,2.43,2.35,2.36],"l":[3.25,3.25,3.3,3.28,3.26,3.2,3.22,3.23,3.26,3.19,3.2,3.11,3.12,3.2,3.17,3.17,3.13,3.11,3.11,3.05,3.02,3.03,3.05,3.01,2.98,2.95,2.95,2.9,2.95,2.93,2.91,2.95,2.96,3.0,3.0,3.0,3.12,3.17,3.12,3.12,2.9,2.9,2.51,2.51,2.65,2.66,2.66,2.68,2.72,2.7,2.64,2.65,2.62,2.62,2.55,2.55,2.56,2.55,2.42,2.17,2.18,2.28,2.14,2.08,2.03,2.0,1.98,1.99,1.94,1.95,2.02,1.98,1.96,1.87,1.87,1.82,1.74,1.7,1.67,1.66,1.75,1.9,1.97,1.9,1.88,1.8,1.62,1.73,1.8,1.88,1.89,1.9,1.9,1.88,1.85,1.83,1.8,1.76,1.76,1.76,1.77,1.76,1.77,1.78,1.79,1.86,1.91,1.85,1.95,1.95,1.73,1.62,1.63,1.63,1.64,1.6,1.49,1.41,1.37,1.37,1.45,1.43,1.4,1.39,1.42,1.45,1.52,1.55,1.6,1.55,1.56,1.55,1.55,1.55,1.58,1.56,1.51,1.43,1.42,1.44,1.45,1.48,1.48,1.54,1.57,1.61,1.65,1.67,1.64,1.62,1.63,1.54,1.56,1.6,1.63,1.64,1.6,1.63,1.66,1.65,1.63,1.64,1.72,1.7,1.64,1.65,1.63,1.57,1.58,1.59,1.59,1.56,1.4,1.42,1.48,1.55,1.59,1.58,1.54,1.56,1.56,1.57,1.56,1.55,1.6,1.6,1.6,1.79,1.78,1.73,1.73,1.78,1.77,1.76,1.78,1.79,1.78,1.73,1.79,1.69,1.71,1.74,1.72,1.69,1.66,1.65,1.62,1.61,1.57,1.58,1.6,1.6,1.6,1.6,1.61,1.59,1.62,1.65,1.73,1.78,1.8,1.8,1.83,2.24,2.4,2.65,3.01,3.0,2.87,3.07,3.16,3.1,2.76,2.72,2.89,2.79,2.76,2.7,2.65,2.6,2.51,2.45,2.73,2.72,2.72,2.61,2.62,2.6,2.65,2.65,2.61,2.39,2.4,2.32,2.11,2.13,2.19,2.15,2.25,2.25,2.25,2.28]},
"BIREN":{"h":[42.88,35.8,41.76,39.4,37.0,34.58,37.6,37.08,41.98,37.8,35.4,34.32,31.1,32.1,35.98,49.26,51.55,48.24,60.45,60.1,51.2,63.8,65.9,63.4,61.45,70.75,66.85,52.5,46.48,41.58,36.66,40.64,40.58,39.54,40.88,47.18,43.18,37.94,44.5,38.98,37.2,30.98,26.18,23.7,22.12,24.9,23.28,20.56,20.48,19.87,19.05,17.44],"l":[33.5,30.1,34.16,35.28,33.62,30.8,32.08,35.2,35.04,30.8,30.1,31.1,27.32,27.36,31.28,34.24,43.4,42.4,46.1,46.62,43.74,48.6,55.15,47.36,51.35,55.85,47.26,44.6,35.3,33.32,27.68,30.18,35.46,33.76,33.82,37.7,34.2,31.84,36.82,34.7,29.38,24.66,21.7,19.94,17.88,19.23,19.17,12.91,16.47,16.86,16.05,14.58]}};
const SRC={
"UMS": {
"change": [
[
"UMS 3Q26 results",
"https://links.sgx.com/1.0.0/corporate-announcements/ULZPM1UUWYJ69SNN/910868_UMS%20-%20Results%20Announcement%20-%20Q3FY2026.pdf",
"Company filing, SGX"
],
[
"Applied Materials 4Q26 call script",
"https://ir.appliedmaterials.com/static-files/14fd85ae-ff29-4756-879c-c899da301ae6",
"Company"
],
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
]
],
"agree": [
[
"UMS 3Q26 results",
"https://links.sgx.com/1.0.0/corporate-announcements/ULZPM1UUWYJ69SNN/910868_UMS%20-%20Results%20Announcement%20-%20Q3FY2026.pdf",
"Company filing, SGX"
]
],
"flag": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Law firm summary of the bill",
"https://www.lexology.com/library/detail.aspx?g=9511dd5a-160d-45af-8c92-ef6e7124f5f9",
"Analysis, Lexology"
],
[
"China's response, 25 Dec",
"https://www.axios.com/2026/12/25/china-us-chips-rare-earths",
"News, Axios"
]
],
"unknown": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Share placement, Sep 2026",
"https://links.sgx.com/1.0.0/corporate-announcements/D901D10XJUOZINFS/bc7e16df5868a34747599932b4044ac531a241efe75f728203cae3cacc40a4fe",
"Company filing, SGX"
]
],
"rule": [
[
"Yearly profit per share",
"https://stockanalysis.com/quote/sgx/558/financials/",
"Data, StockAnalysis"
],
[
"Year-end P/E",
"https://stockanalysis.com/quote/sgx/558/financials/ratios/",
"Data, StockAnalysis"
]
]
},
"FRENCKEN": {
"change": [
[
"Frencken 3Q26 update",
"https://links.sgx.com/FileOpen/Frencken%20-%203Q26%20Business%20Update.ashx?App=Announcement&FileID=911825",
"Company filing, SGX"
],
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
]
],
"agree": [
[
"Frencken 3Q26 update",
"https://links.sgx.com/FileOpen/Frencken%20-%203Q26%20Business%20Update.ashx?App=Announcement&FileID=911825",
"Company filing, SGX"
],
[
"Frencken 1H26 results",
"https://links.sgx.com/1.0.0/corporate-announcements/LQ0P3ZB0TGI8QEAU/900813_Frencken_Result%20Announcement_1H2026.pdf",
"Company filing, SGX"
]
],
"flag": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Law firm summary of the bill",
"https://www.lexology.com/library/detail.aspx?g=9511dd5a-160d-45af-8c92-ef6e7124f5f9",
"Analysis, Lexology"
],
[
"China's response, 25 Dec",
"https://www.axios.com/2026/12/25/china-us-chips-rare-earths",
"News, Axios"
],
[
"Frencken 3Q26 update",
"https://links.sgx.com/FileOpen/Frencken%20-%203Q26%20Business%20Update.ashx?App=Announcement&FileID=911825",
"Company filing, SGX"
]
],
"unknown": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Share placement, Aug 2026",
"https://links.sgx.com/FileOpen/Frencken%20-%20Placement%20Announcement.ashx?App=Announcement&FileID=902647",
"Company filing, SGX"
]
],
"rule": [
[
"Yearly profit per share",
"https://stockanalysis.com/quote/sgx/E28/financials/",
"Data, StockAnalysis"
],
[
"Year-end P/E",
"https://stockanalysis.com/quote/sgx/E28/financials/ratios/",
"Data, StockAnalysis"
]
]
},
"AEM": {
"change": [
[
"AEM 3Q26 investor update",
"https://links.sgx.com/FileOpen/AEM_9M2026_Investor_Update.ashx?App=Announcement&FileID=911112",
"Company filing, SGX"
],
[
"Rival product and broker downgrade",
"https://www.theedgesingapore.com/capital/brokers-calls/jefferies-slashed-target-price-aem-1320-640-growing-competitive-risks",
"News, The Edge Singapore"
],
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
]
],
"agree": [
[
"AEM 3Q26 investor update",
"https://links.sgx.com/FileOpen/AEM_9M2026_Investor_Update.ashx?App=Announcement&FileID=911112",
"Company filing, SGX"
],
[
"AEM Annual Report 2025",
"https://links.sgx.com/1.0.0/corporate-announcements/0U7KS35RHRVW7EH7/882962_AEM_Annual%20Report%202025.pdf",
"Company filing, SGX"
],
[
"AEM 1H26 results",
"https://aem.com.sg/wp-content/uploads/2026/08/AEM_1H2026_Results_Announcement.pdf",
"Company"
]
],
"flag": [
[
"Cohu lawsuit report",
"https://sg.news.yahoo.com/top-stock-market-highlights-week-233000924.html",
"News, Yahoo / The Smart Investor"
],
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Law firm summary of the bill",
"https://www.lexology.com/library/detail.aspx?g=9511dd5a-160d-45af-8c92-ef6e7124f5f9",
"Analysis, Lexology"
],
[
"China's response, 25 Dec",
"https://www.axios.com/2026/12/25/china-us-chips-rare-earths",
"News, Axios"
],
[
"AEM 1H26 results",
"https://aem.com.sg/wp-content/uploads/2026/08/AEM_1H2026_Results_Announcement.pdf",
"Company"
]
],
"unknown": [
[
"Cohu lawsuit report",
"https://sg.news.yahoo.com/top-stock-market-highlights-week-233000924.html",
"News, Yahoo / The Smart Investor"
],
[
"AEM 1H26 results",
"https://aem.com.sg/wp-content/uploads/2026/08/AEM_1H2026_Results_Announcement.pdf",
"Company"
]
],
"rule": [
[
"Yearly profit per share",
"https://stockanalysis.com/quote/sgx/AWX/financials/",
"Data, StockAnalysis"
],
[
"Year-end P/E",
"https://stockanalysis.com/quote/sgx/AWX/financials/ratios/",
"Data, StockAnalysis"
],
[
"AEM Annual Report 2025",
"https://links.sgx.com/1.0.0/corporate-announcements/0U7KS35RHRVW7EH7/882962_AEM_Annual%20Report%202025.pdf",
"Company filing, SGX"
]
]
},
"MMH": {
"change": [
[
"July to September 2026 results",
"https://micro-mechanics.listedcompany.com/news.rev/id/2630979",
"Company"
],
[
"Micro-Mechanics Annual Report 2026",
"https://links.sgx.com/FileOpen/MMH%20-%20Annual%20Report%202026.ashx?App=Announcement&FileID=904975",
"Company filing, SGX"
],
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
]
],
"agree": [
[
"July to September 2026 results",
"https://micro-mechanics.listedcompany.com/news.rev/id/2630979",
"Company"
],
[
"Micro-Mechanics Annual Report 2026",
"https://links.sgx.com/FileOpen/MMH%20-%20Annual%20Report%202026.ashx?App=Announcement&FileID=904975",
"Company filing, SGX"
]
],
"flag": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"Law firm summary of the bill",
"https://www.lexology.com/library/detail.aspx?g=9511dd5a-160d-45af-8c92-ef6e7124f5f9",
"Analysis, Lexology"
],
[
"China's response, 25 Dec",
"https://www.axios.com/2026/12/25/china-us-chips-rare-earths",
"News, Axios"
],
[
"China share and margin analysis",
"https://fsm.global/sg/article/rcms406562/micro-mechanics-small-tools-critical-to-advanced-packaging",
"Analysis, FSMOne"
]
],
"unknown": [
[
"US bill text (S. 6088)",
"https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm",
"Government"
],
[
"China share and margin analysis",
"https://fsm.global/sg/article/rcms406562/micro-mechanics-small-tools-critical-to-advanced-packaging",
"Analysis, FSMOne"
]
],
"rule": [
[
"Micro-Mechanics Annual Report 2026",
"https://links.sgx.com/FileOpen/MMH%20-%20Annual%20Report%202026.ashx?App=Announcement&FileID=904975",
"Company filing, SGX"
],
[
"Year-end P/E",
"https://stockanalysis.com/quote/sgx/5DD/financials/ratios/",
"Data, StockAnalysis"
]
]
},
"BIREN":{"change":[["Biren 2026 interim report","https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0917/2026091700530.pdf","Company filing, HKEX"],["New chip timetable","https://finance.sina.com.cn/tech/discovery/2026-10-03/doc-initxnhc4025376.shtml","News in Chinese, Sina"]],"agree":[["Biren first-half 2026 results","https://www.hkexnews.hk/listedco/listconews/sehk/2026/0828/2026082800453.pdf","Company filing, HKEX"],["October 2026 share sale","https://www.tipranks.com/news/company-announcements/shanghai-biren-completes-hk4-billion-h-share-placing-to-boost-capital-base","Filing summary, TipRanks"],["Yearly sales, losses and cash flow","https://stockanalysis.com/quote/hkg/6082/financials/","Data, StockAnalysis"]],"unlock":[["Biren 2026 interim report","https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0917/2026091700530.pdf","Company filing, HKEX"],["Share unlock estimate","https://www.smartkarma.com/entities/shanghai-biren-technology-co-ltd","Research listing, Smartkarma"]],"flag":[["Biren 2026 interim report","https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0917/2026091700530.pdf","Company filing, HKEX"],["October 2026 share sale","https://www.tipranks.com/news/company-announcements/shanghai-biren-completes-hk4-billion-h-share-placing-to-boost-capital-base","Filing summary, TipRanks"],["US rule of 16 Nov and the 25 Nov fall","https://finance.biggo.com/news/ff790feb-9810-4354-8d88-8c0b47b8ec9a","News, BigGo"],["US bill text (S. 6088)","https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm","Government"],["US Entity List, October 2023","https://en.wikipedia.org/wiki/Biren_Technology","Wikipedia"]],"unknown":[["Share unlock estimate","https://www.smartkarma.com/entities/shanghai-biren-technology-co-ltd","Research listing, Smartkarma"],["New chip timetable","https://finance.sina.com.cn/tech/discovery/2026-10-03/doc-initxnhc4025376.shtml","News in Chinese, Sina"]],"rule":[["Yearly sales, losses and cash flow","https://stockanalysis.com/quote/hkg/6082/financials/","Data, StockAnalysis"],["Biren 2025 results","https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0330/2026033002096.pdf","Company filing, HKEX"]]}};
const REV={
"UMS":[271.22,372.39,299.91,242.12,251.06],
"FRENCKEN":[767.07,786.11,742.86,794.33,865.12],
"AEM":[565.46,870.49,481.28,380.41,399.34],
"MMH":[82.46,67.02,57.89,65.21,75.52],
"BIREN":[0.5,62.03,336.8,1034.61]};
// Daily prices for the 1-month Trading Chaos view. Dates in d are shared by every SGX stock. A stock on another exchange has its own d.
const HLD={"d":["2026-08-03","2026-08-04","2026-08-05","2026-08-06","2026-08-07","2026-08-11","2026-08-12","2026-08-13","2026-08-14","2026-08-17","2026-08-18","2026-08-19","2026-08-20","2026-08-21","2026-08-24","2026-08-25","2026-08-26","2026-08-27","2026-08-28","2026-08-31","2026-09-01","2026-09-02","2026-09-03","2026-09-04","2026-09-07","2026-09-08","2026-09-09","2026-09-10","2026-09-11","2026-09-14","2026-09-15","2026-09-16","2026-09-17","2026-09-18","2026-09-21","2026-09-22","2026-09-23","2026-09-24","2026-09-25","2026-09-28","2026-09-29","2026-09-30","2026-10-01","2026-10-02","2026-10-05","2026-10-06","2026-10-07","2026-10-08","2026-10-09","2026-10-12","2026-10-13","2026-10-14","2026-10-15","2026-10-16","2026-10-19","2026-10-20","2026-10-21","2026-10-22","2026-10-23","2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30","2026-11-02","2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-21","2026-12-22","2026-12-23","2026-12-24"],
"UMS":{"c":[2.3,2.4,2.47,2.4,2.41,2.52,2.57,2.7,2.72,2.87,2.82,2.86,2.82,2.77,2.66,2.71,2.71,2.74,2.67,2.66,2.57,2.54,2.52,2.54,2.57,2.58,2.59,2.61,2.56,2.51,2.51,2.58,2.57,2.69,2.74,2.69,2.65,2.72,2.72,2.63,2.63,2.71,2.75,2.89,2.91,2.88,2.88,2.77,2.81,2.74,2.63,2.59,2.33,2.39,2.35,2.28,2.31,2.22,2.14,2.1,2.15,2.26,2.18,2.01,2.05,1.98,2.11,1.78,1.69,1.75,1.89,1.8,1.84,1.77,1.69,1.74,1.73,1.59,1.59,1.65,1.59,1.6,1.64,1.71,1.79,1.73,1.79,1.74,1.7,1.73,1.68,1.66,1.57,1.61,1.57,1.59,1.62,1.63,1.71,1.65,1.68,1.67],"h":[2.34,2.41,2.49,2.44,2.43,2.53,2.58,2.71,2.92,2.88,2.91,2.88,2.89,2.83,2.8,2.76,2.76,2.77,2.77,2.69,2.65,2.6,2.58,2.58,2.6,2.61,2.64,2.63,2.6,2.57,2.53,2.58,2.6,2.7,2.74,2.81,2.73,2.8,2.79,2.75,2.63,2.82,2.78,2.89,2.95,2.92,2.97,2.9,2.81,2.84,2.71,2.66,2.49,2.43,2.41,2.36,2.34,2.32,2.21,2.16,2.2,2.28,2.27,2.1,2.07,2.02,2.14,2.05,1.75,1.79,1.94,1.94,1.89,1.85,1.75,1.75,1.73,1.64,1.63,1.73,1.63,1.66,1.65,1.74,1.86,1.82,1.8,1.83,1.74,1.74,1.72,1.71,1.63,1.63,1.6,1.59,1.62,1.68,1.72,1.71,1.7,1.7],"l":[2.25,2.33,2.44,2.39,2.34,2.4,2.51,2.6,2.67,2.73,2.79,2.73,2.8,2.73,2.65,2.6,2.68,2.71,2.64,2.61,2.56,2.54,2.49,2.5,2.53,2.54,2.57,2.54,2.54,2.5,2.49,2.49,2.54,2.59,2.68,2.66,2.62,2.66,2.7,2.63,2.63,2.69,2.67,2.74,2.87,2.85,2.85,2.72,2.73,2.73,2.63,2.55,2.31,2.29,2.34,2.26,2.3,2.18,2.13,2.07,2.15,2.19,2.17,2.01,1.95,1.97,1.95,1.75,1.51,1.73,1.82,1.79,1.83,1.75,1.67,1.65,1.66,1.56,1.51,1.65,1.57,1.58,1.59,1.62,1.69,1.73,1.73,1.73,1.69,1.68,1.65,1.65,1.56,1.58,1.55,1.52,1.58,1.61,1.64,1.64,1.65,1.66]},
"FRENCKEN":{"c":[2.5,2.6,2.63,2.55,2.57,2.66,2.68,2.79,2.63,2.76,2.67,2.71,2.61,2.58,2.5,2.54,2.54,2.54,2.35,2.34,2.29,2.27,2.25,2.3,2.4,2.46,2.51,2.47,2.45,2.38,2.35,2.45,2.43,2.57,2.58,2.59,2.68,2.62,2.63,2.6,2.64,2.62,2.63,2.69,2.65,2.63,2.62,2.51,2.54,2.46,2.39,2.35,2.2,2.26,2.27,2.19,2.21,2.12,2.05,2.03,2.05,2.14,2.12,2.01,2.03,1.96,2.04,1.84,1.73,1.78,1.89,1.84,1.84,1.79,1.7,1.71,1.7,1.56,1.56,1.61,1.55,1.55,1.58,1.62,1.65,1.64,1.72,1.69,1.65,1.67,1.62,1.61,1.54,1.61,1.57,1.57,1.6,1.6,1.66,1.62,1.64,1.64],"h":[2.55,2.62,2.72,2.6,2.6,2.66,2.71,2.82,2.68,2.78,2.81,2.74,2.73,2.63,2.61,2.57,2.54,2.54,2.47,2.36,2.34,2.34,2.29,2.32,2.43,2.47,2.57,2.52,2.49,2.46,2.41,2.45,2.46,2.57,2.59,2.66,2.73,2.72,2.74,2.65,2.67,2.69,2.67,2.71,2.73,2.67,2.69,2.63,2.54,2.55,2.43,2.43,2.28,2.3,2.32,2.27,2.25,2.21,2.09,2.05,2.11,2.16,2.16,2.07,2.06,2.0,2.05,2.0,1.77,1.83,1.9,1.94,1.89,1.84,1.73,1.75,1.7,1.62,1.59,1.66,1.58,1.6,1.59,1.62,1.67,1.69,1.74,1.77,1.68,1.67,1.65,1.64,1.56,1.63,1.59,1.58,1.6,1.65,1.67,1.67,1.66,1.66],"l":[2.44,2.53,2.62,2.54,2.51,2.55,2.63,2.71,2.57,2.65,2.63,2.59,2.6,2.56,2.5,2.44,2.54,2.54,2.33,2.23,2.28,2.25,2.25,2.26,2.31,2.38,2.46,2.44,2.4,2.38,2.35,2.35,2.41,2.46,2.52,2.54,2.62,2.61,2.62,2.57,2.61,2.62,2.59,2.63,2.65,2.61,2.6,2.51,2.48,2.46,2.37,2.34,2.2,2.2,2.22,2.18,2.21,2.09,2.03,1.99,2.03,2.09,2.09,1.99,1.92,1.93,1.91,1.81,1.68,1.75,1.79,1.82,1.82,1.76,1.68,1.65,1.64,1.53,1.46,1.6,1.54,1.54,1.52,1.54,1.61,1.63,1.63,1.67,1.64,1.63,1.6,1.6,1.52,1.56,1.56,1.52,1.56,1.58,1.6,1.61,1.61,1.63]},
"AEM":{"c":[8.26,8.53,8.93,8.83,9.15,9.54,9.63,10.98,10.46,10.48,9.96,9.85,9.65,9.36,9.14,9.3,9.06,9.07,8.85,8.86,8.64,8.66,8.55,8.7,8.87,8.92,9.32,9.8,9.73,9.18,8.9,9.2,9.07,9.41,9.95,10.35,9.96,9.6,9.61,9.34,9.75,9.8,10.17,10.44,10.6,10.9,11.09,10.74,11.18,10.79,10.02,9.77,8.8,8.9,8.9,8.51,8.79,8.24,7.95,7.74,7.96,8.53,8.15,7.45,7.62,7.43,7.96,6.37,6.2,6.84,7.05,6.8,7.1,6.67,6.33,6.55,6.3,5.69,6.0,6.21,5.79,5.88,6.09,5.43,5.76,5.72,5.98,5.91,5.78,5.81,5.0,4.85,4.49,4.75,4.61,4.77,4.9,4.83,4.99,4.77,4.73,4.6],"h":[8.48,8.62,9.1,9.04,9.16,9.58,9.72,11.0,11.54,10.73,10.63,10.01,10.06,9.74,9.5,9.42,9.32,9.33,9.27,9.0,8.9,8.95,8.83,8.8,9.04,9.08,9.43,9.85,9.78,9.57,9.28,9.25,9.28,9.46,9.95,10.65,10.53,9.98,9.84,9.67,9.83,9.89,10.3,10.45,10.72,10.94,11.2,11.13,11.2,11.28,10.66,10.16,9.35,9.14,9.09,8.92,9.01,8.78,8.19,7.96,8.19,8.57,8.65,7.61,7.78,7.58,8.11,7.7,6.46,7.06,7.16,7.69,7.46,7.06,6.55,6.65,6.52,5.84,6.02,6.8,6.1,6.06,6.09,6.16,5.97,6.02,6.07,6.33,5.89,5.86,5.66,5.16,4.74,4.84,4.76,4.77,4.94,5.09,5.0,4.94,4.84,4.79],"l":[8.07,8.33,8.74,8.72,8.68,8.91,9.46,10.0,10.32,10.36,9.9,9.5,9.62,9.28,9.07,8.95,9.06,8.95,8.8,8.56,8.64,8.62,8.55,8.57,8.74,8.85,9.04,9.16,9.5,9.16,8.89,8.8,9.01,9.11,9.51,10.17,9.79,9.59,9.58,9.25,9.13,9.61,9.78,10.12,10.51,10.34,10.84,10.55,10.64,10.78,9.93,9.57,8.72,8.57,8.66,8.48,8.73,8.09,7.78,7.55,7.94,8.2,8.05,7.23,7.3,7.32,7.23,6.17,5.5,6.67,6.86,6.76,7.05,6.61,6.3,6.23,6.01,5.56,5.65,6.21,5.76,5.81,5.8,5.1,5.48,5.6,5.66,5.88,5.69,5.69,4.84,4.84,4.43,4.56,4.57,4.42,4.71,4.75,4.8,4.75,4.68,4.54]},
"MMH":{"c":[2.68,2.74,2.74,2.7,2.73,2.77,2.8,2.83,2.8,2.82,2.78,2.78,2.76,2.76,2.81,2.81,2.79,2.8,2.8,2.75,2.72,2.66,2.63,2.64,2.65,2.63,2.65,2.67,2.64,2.64,2.6,2.61,2.62,2.63,2.66,2.71,2.72,2.72,2.72,2.66,2.7,2.68,2.72,2.73,2.72,2.72,2.68,2.64,2.68,2.6,2.58,2.53,2.56,2.62,2.58,2.52,2.57,2.52,2.47,2.6,2.55,2.58,2.55,2.53,2.48,2.42,2.47,2.36,2.19,2.26,2.36,2.3,2.35,2.33,2.28,2.35,2.4,2.23,2.21,2.26,2.21,2.26,2.32,2.32,2.41,2.37,2.38,2.4,2.37,2.42,2.38,2.36,2.26,2.26,2.28,2.32,2.3,2.3,2.36,2.36,2.31,2.32],"h":[2.72,2.75,2.77,2.72,2.76,2.78,2.83,2.85,2.85,2.87,2.86,2.81,2.8,2.79,2.84,2.82,2.83,3.0,2.83,2.8,2.75,2.7,2.66,2.66,2.67,2.69,2.68,2.67,2.67,2.74,2.65,2.61,2.65,2.65,2.68,2.82,2.75,2.72,2.72,2.72,2.72,2.71,2.72,2.75,2.77,2.75,2.72,2.69,2.69,2.68,2.61,2.58,2.56,2.66,2.62,2.54,2.62,2.55,2.51,2.64,2.64,2.6,2.58,2.59,2.53,2.5,2.52,2.48,2.31,2.26,2.37,2.38,2.41,2.36,2.32,2.35,2.41,2.36,2.22,2.34,2.23,2.3,2.32,2.32,2.44,2.41,2.38,2.43,2.4,2.42,2.43,2.38,2.34,2.29,2.28,2.35,2.32,2.33,2.36,2.36,2.36,2.32],"l":[2.45,2.7,2.72,2.69,2.67,2.73,2.75,2.77,2.8,2.8,2.75,2.74,2.75,2.72,2.77,2.81,2.78,2.72,2.74,2.73,2.7,2.66,2.61,2.62,2.62,2.62,2.63,2.65,2.64,2.64,2.6,2.6,2.62,2.61,2.65,2.69,2.7,2.65,2.7,2.65,2.66,2.68,2.66,2.71,2.72,2.66,2.66,2.62,2.61,2.6,2.55,2.52,2.39,2.44,2.56,2.51,2.51,2.5,2.4,2.32,2.54,2.54,2.55,2.53,2.4,2.42,2.4,2.35,2.11,2.13,2.26,2.3,2.32,2.32,2.25,2.22,2.35,2.19,2.15,2.23,2.19,2.22,2.25,2.25,2.3,2.34,2.35,2.35,2.36,2.33,2.37,2.34,2.25,2.25,2.26,2.27,2.27,2.29,2.31,2.34,2.29,2.28]},
"BIREN":{"d":["2026-08-03","2026-08-04","2026-08-05","2026-08-06","2026-08-07","2026-08-10","2026-08-11","2026-08-12","2026-08-13","2026-08-14","2026-08-17","2026-08-18","2026-08-19","2026-08-20","2026-08-21","2026-08-24","2026-08-25","2026-08-26","2026-08-27","2026-08-28","2026-08-31","2026-09-01","2026-09-02","2026-09-03","2026-09-04","2026-09-07","2026-09-08","2026-09-09","2026-09-10","2026-09-11","2026-09-14","2026-09-15","2026-09-16","2026-09-17","2026-09-18","2026-09-21","2026-09-22","2026-09-23","2026-09-24","2026-09-25","2026-09-28","2026-09-29","2026-09-30","2026-10-02","2026-10-05","2026-10-06","2026-10-07","2026-10-08","2026-10-09","2026-10-12","2026-10-13","2026-10-14","2026-10-15","2026-10-16","2026-10-20","2026-10-21","2026-10-22","2026-10-23","2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30","2026-11-02","2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-09","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27","2026-11-30","2026-12-01","2026-12-02","2026-12-03","2026-12-04","2026-12-07","2026-12-08","2026-12-09","2026-12-10","2026-12-11","2026-12-14","2026-12-15","2026-12-16","2026-12-17","2026-12-18","2026-12-21","2026-12-22","2026-12-23","2026-12-24"],"c":[31.38,33.56,37.9,37.78,40.02,38.06,37.36,39.0,38.2,36.44,38.98,37.56,34.12,35.32,37.74,34.74,35.68,36.66,39.26,39.24,46.62,45.92,43.3,42.08,41.6,41.16,38.2,38.22,37.48,35.46,33.1,32.06,32.88,33.86,37.94,42.58,42.9,40.16,39.32,38.16,35.04,37.36,37.38,35.9,36.82,35.6,34.44,30.36,31.0,29.9,28.24,28.34,24.98,25.12,24.92,25.2,22.54,23.7,22.56,22.1,23.56,21.06,20.1,20.08,18.18,20.36,21.06,19.39,19.33,21.08,21.28,22.48,20.98,19.97,21.6,22.38,21.48,19.42,18.9,17.32,13.04,13.11,16.44,18.66,17.86,18.53,18.89,17.64,17.68,17.89,17.74,18.27,18.37,17.96,17.05,16.55,16.5,16.6,17.05,15.05,14.92,15.06],"h":[31.9,33.68,38.9,38.96,40.64,40.58,38.98,39.7,40.42,38.76,39.14,39.54,36.5,35.94,38.38,38.8,36.74,38.14,39.5,40.88,47.18,46.78,45.92,44.98,43.52,43.18,41.26,39.5,38.5,36.98,34.74,35.8,34.16,34.4,37.94,44.1,44.5,43.88,40.0,39.32,38.98,37.36,38.3,36.82,37.2,36.8,35.6,34.44,31.56,30.98,29.24,28.94,26.58,25.98,25.74,26.18,25.4,24.1,23.7,23.48,23.6,23.5,20.92,20.7,19.84,20.74,22.12,20.2,20.48,21.44,21.78,23.68,24.9,21.76,22.2,23.28,23.0,21.9,20.04,20.56,16.49,13.93,17.06,19.17,19.26,19.2,19.52,20.48,18.8,18.36,18.66,19.87,18.99,19.05,17.59,17.21,17.14,17.25,17.44,17.05,15.72,15.34],"l":[30.18,31.9,33.88,36.5,37.24,37.4,37.16,37.88,37.8,35.46,37.02,37.54,33.76,34.22,35.26,34.74,33.82,35.84,37.6,39.12,37.7,44.3,41.84,41.44,41.34,40.32,38.0,37.66,36.8,34.2,32.72,31.84,31.9,33.02,34.62,37.44,41.88,39.74,38.0,36.82,34.7,34.72,35.5,35.3,35.3,35.04,34.14,30.24,29.38,29.52,27.5,27.72,24.66,24.72,24.26,25.06,22.4,21.7,22.14,21.84,22.78,21.0,19.94,19.66,17.88,17.94,19.5,18.58,19.23,20.64,19.72,21.46,20.58,19.65,19.66,21.74,20.1,19.17,17.89,16.99,12.91,12.96,13.34,16.47,17.5,17.47,18.14,17.64,17.22,16.86,17.51,17.95,17.33,17.53,16.64,16.33,16.05,16.09,16.52,14.91,14.58,14.92]}};
const LOG=[["24 Dec 2026","UMS","S$1.67","S$1.12","Wait","Starting point"],["24 Dec 2026","Frencken","S$1.64","S$1.38","Wait","Starting point"],["24 Dec 2026","AEM","S$4.60","S$4.28","Wait","Starting point. Average P/E is inflated"],["24 Dec 2026","Micro-Mechanics","S$2.32","S$2.25","Wait","Starting point"],["24 Dec 2026","Biren","HK$15.06","None","Analysis only","Starting point. Not covered by the buy rule"]];
// ===== BEAR HISTORY DATA =====
const L1="https://longbridge.com/news/302379476",L3="https://www.businesstoday.com.my/2026/11/08/ai-fears-send-singapore-stocks-into-a-tailspin/",L4="https://www.npr.org/2026/11/20/g-s1-154797/nasdaq-sp500-stock-market-ai-sink-negative",L5="https://247wallst.com/investing/2026/12/10/applied-materials-tumbles-8-as-a-broad-tech-selloff-deepens-leaving-the-chip-equipment-maker-down-19-in-a-month/";
const ln=(u,n)=>`<a href="${u}" style="color:var(--blue)">${n}</a>`;
const E1="Global chip selloff, third day in a row. US rate worries and doubts about AI funding",E4="AI selloff spread worldwide. That night the US chip index lost 10.7%",E5="Fed raised rates on 9 Dec, and Applied Materials fell 8.9% on 10 Dec on export and funding worries";
const BH={
UMS:{daily:"2026-09-24:2.72 2026-09-25:2.72 2026-09-28:2.63 2026-09-29:2.63 2026-09-30:2.71 2026-10-01:2.75 2026-10-02:2.89 2026-10-05:2.91 2026-10-06:2.88 2026-10-07:2.88 2026-10-08:2.77 2026-10-09:2.81 2026-10-12:2.74 2026-10-13:2.63 2026-10-14:2.59 2026-10-15:2.33 2026-10-16:2.39 2026-10-19:2.35 2026-10-20:2.28 2026-10-21:2.31 2026-10-22:2.22 2026-10-23:2.14 2026-10-26:2.10 2026-10-27:2.15 2026-10-28:2.26 2026-10-29:2.18 2026-10-30:2.01 2026-11-02:2.05 2026-11-03:1.98 2026-11-04:2.11 2026-11-05:1.78 2026-11-06:1.69 2026-11-10:1.75 2026-11-11:1.89 2026-11-12:1.80 2026-11-13:1.84 2026-11-16:1.77 2026-11-17:1.69 2026-11-18:1.74 2026-11-19:1.73 2026-11-20:1.59 2026-11-23:1.59 2026-11-24:1.65 2026-11-25:1.59 2026-11-26:1.60 2026-11-27:1.64 2026-11-30:1.71 2026-12-01:1.79 2026-12-02:1.73 2026-12-03:1.79 2026-12-04:1.74 2026-12-07:1.70 2026-12-08:1.73 2026-12-09:1.68 2026-12-10:1.66 2026-12-11:1.57 2026-12-14:1.61 2026-12-15:1.57 2026-12-16:1.59 2026-12-17:1.62 2026-12-18:1.63 2026-12-21:1.71 2026-12-22:1.65 2026-12-23:1.68 2026-12-24:1.67",
 since:"2026-11-20",
 head:"UMS since October 2026: the P/E fell, profit did not",
 lead:"From S$2.91 on 5 Oct to S$1.67 on 24 Dec 2026, down 43%. Its main customer, Applied Materials, fell 45% over the same dates. That points to a sector selloff, not a problem reported by UMS.",
 ev:[["2026-10-15","−10.0%",E1,L1],["2026-10-30","−7.8%","Chip stocks fell again after Intel's weak outlook the week before. Link to this exact day: possible","https://intellectia.ai/blog/ai-infrastructure-stocks-selloff-november-2026"],["2026-11-05","−15.6%","US midterm results raised fears that AI data centres will be slowed. UMS's worst day, then −5.1% on 6 Nov",L3],["2026-11-20","−8.1%",E4,L4],["2026-12-11","−5.4%",E5,L5]],
 q:[["1Q26",20],["2Q26",29],["3Q26",61]],
 trend:"<b>Business: speeding up. Price: flat since late November</b>, after the big fall.",
 pe:["5 Oct","S$2.91","about 42x","about 24x","16.3x"],peNote:"3Q26 profit, reported 10 Nov, was up 102%. The price had been very high, so doubt alone was enough to pull it down.",
 signs:[["Applied Materials outlook","pass","Good","Record sales on 12 Nov. Expects chip equipment demand up over 30% in 2027"],["Sales and profit","pass","Good","3Q26 sales +61%, profit +102%"],["Material margin","warn","Watch","51.8%, down from 58.2% a year earlier"],["AI funding","warn","Watch","Big tech spending now exceeds its cash flow, and rates are rising"],["US export rules","fail","Risk","Trump said on 24 Dec he will sign the bill. China has promised countermeasures"],["Customer stock levels","warn","Unknown","This hurt UMS in 2024. No current figure found"]],
 past:[["Mar to Dec 2018","−51%","2018 sales −21%, profit −17%","Memory chip prices plunged and memory makers cut spending. "+ln("https://www.umsgroup.com.sg/annual_report/ar2018.pdf","UMS report")],["Dec 2019 to Mar 2020","−39%","2020 sales +25%","Covid market crash"],["Dec 2021 to Oct 2022","−43%","2022 sales +37%, then <b>2023 −19%</b>, profit −39%","Price fell first. Too many chips in stock, US export curbs on 7 Oct 2022, then customers delayed spending. "+ln("https://links.sgx.com/FileOpen/UMS%20-%20Annual%20Report%20FY2023.ashx?App=Announcement&FileID=795251","UMS report")],["Feb 2024 to Apr 2025","−36%","2024 sales −19%, profit −32%","Key customer had too much stock and could ship less to China. US tariffs in April 2025. "+ln("https://www.umsgroup.com.sg/annual_report/ar2024.pdf","UMS report")],["Oct to Dec 2026","−46% at the low","3Q26 profit still rising","AI spending doubts, higher rates, US politics and export rules"]],
 learn:["<b>Price can fall long before sales do.</b> In 2022 the price hit its low during a record sales year. Sales fell in 2023 and 2024","<b>Good industry totals can hide a bad year for UMS.</b> World equipment sales fell only 1.3% in 2023, but UMS fell 19%","<b>One customer matters most.</b> Its orders, stock levels and China sales reach UMS directly"],
 end:"<p><b>Not confirmed.</b> Today looks like 2022 in one way: price is down while profit is still strong. It differs in another: in late 2022 toolmakers expected 2023 demand to fall about 20%, and now Applied Materials expects a rise of over 30%.</p><p>First signs to watch: lower guidance from Applied Materials, or two quarters of falling UMS sales.</p>"},
FRENCKEN:{daily:"2026-09-24:2.62 2026-09-25:2.63 2026-09-28:2.60 2026-09-29:2.64 2026-09-30:2.62 2026-10-01:2.63 2026-10-02:2.69 2026-10-05:2.65 2026-10-06:2.63 2026-10-07:2.62 2026-10-08:2.51 2026-10-09:2.54 2026-10-12:2.46 2026-10-13:2.39 2026-10-14:2.35 2026-10-15:2.20 2026-10-16:2.26 2026-10-19:2.27 2026-10-20:2.19 2026-10-21:2.21 2026-10-22:2.12 2026-10-23:2.05 2026-10-26:2.03 2026-10-27:2.05 2026-10-28:2.14 2026-10-29:2.12 2026-10-30:2.01 2026-11-02:2.03 2026-11-03:1.96 2026-11-04:2.04 2026-11-05:1.84 2026-11-06:1.73 2026-11-10:1.78 2026-11-11:1.89 2026-11-12:1.84 2026-11-13:1.84 2026-11-16:1.79 2026-11-17:1.70 2026-11-18:1.71 2026-11-19:1.70 2026-11-20:1.56 2026-11-23:1.56 2026-11-24:1.61 2026-11-25:1.55 2026-11-26:1.55 2026-11-27:1.58 2026-11-30:1.62 2026-12-01:1.65 2026-12-02:1.64 2026-12-03:1.72 2026-12-04:1.69 2026-12-07:1.65 2026-12-08:1.67 2026-12-09:1.62 2026-12-10:1.61 2026-12-11:1.54 2026-12-14:1.61 2026-12-15:1.57 2026-12-16:1.57 2026-12-17:1.60 2026-12-18:1.60 2026-12-21:1.66 2026-12-22:1.62 2026-12-23:1.64 2026-12-24:1.64",
 since:"2026-11-20",
 head:"Frencken since October 2026: down more than ASML",
 lead:"From S$2.69 on 2 Oct to S$1.64 on 24 Dec 2026, down 39%. Its customer ASML fell 28% over the same dates, and UMS fell 42%. Frencken moved with the other SGX chip stocks, even though only about half its sales come from chips.",
 ev:[["2026-10-15","−6.4%",E1,L1],["2026-11-05","−9.8%","US midterm results raised fears that AI data centres will be slowed. Worst day, then −6.0% on 6 Nov",L3],["2026-11-17","−5.0%","New US limits on AI chips sent to Southeast Asia hit chip and data centre shares in the region","https://srnnews.com/us-ai-chip-curbs-threaten-southeast-asia-data-centre-boom-shares-tumble/"],["2026-11-20","−8.2%",E4+". Two days after strong 3Q results",L4],["2026-12-11","−4.3%",E5,L5]],
 q:[["1Q26",-6.4],["2Q26",4.7],["3Q26",12.8]],
 trend:"<b>Business: recovering. Price: flat since late November</b>, after the big fall.",
 pe:["2 Oct","S$2.69","about 31x","about 19x","13.4x"],peNote:"3Q26 profit, reported 18 Nov, was up 31%. The share price barely moved the next day, then fell with the sector.",
 signs:[["Company outlook","pass","Good","Expects 2026 sales and profit above 2025"],["Sales and profit","pass","Good","3Q26 sales +12.8%, profit +31.3%. Chip sales +25.9%"],["Gross margin","pass","Good","15.9%, up from 14.8% a year earlier"],["Operating cash flow","warn","Watch","−S$4.8m in 1H26, against +S$57.6m a year earlier"],["US export rules","fail","Risk","The bill targets DUV machines, which ASML makes and Frencken supplies parts for. China has promised countermeasures"],["ASML order changes","warn","Unknown","No figure found for how much of Frencken's sales is at risk"]],
 past:[["Jan to Nov 2018","−41%","2018 sales <b>+21%</b>, profit −9%","US-China trade tension and a slower tech cycle. "+ln("https://sg.finance.yahoo.com/news/si-research-time-buy-frencken-030048053.html","Source")],["Dec 2019 to Mar 2020","−38%","2020 sales −6%, profit flat","Covid market crash"],["Aug 2021 to Oct 2022","−64%","2022 profit −12%, then <b>2023 −37%</b>","Costs rose faster than sales, then the chip downturn and a key data-storage customer slowed its orders. "+ln("https://frenckengroup.listedcompany.com/newsroom/20240227_173223_E28_QZJKZZCSDCJL9ND2.1.pdf","Frencken filing")],["Mar 2024 to Apr 2025","−46%","2024 sales <b>+7%</b>, profit <b>+14%</b>","Recovery slower than hoped, ASML cut its forecast in Oct 2024, then US tariffs in April 2025. "+ln("https://mkefactsettd.maybank-ke.com/PDFS/420253.pdf","Broker note")],["May to Dec 2026","−53% at the low","3Q26 profit rising","AI spending doubts, higher rates, US politics and export rules"]],
 learn:["<b>Its price can nearly halve even in a good year.</b> In 2018 and 2024 sales grew, yet the price fell 41% and 46%","<b>Costs hurt more than sales.</b> In 2023 sales fell only 5.5%, but profit fell 37% because margin dropped to 13.2%","<b>It is less tied to one customer than UMS,</b> but ASML news still moves it"],
 end:"<p><b>Not confirmed.</b> Sales, profit and margin are all improving, which is the opposite of 2023. The biggest open risk is the export bill, because it targets the type of machine behind Frencken's 3Q growth.</p><p>First signs to watch: gross margin falling below 15%, ASML cutting its outlook, or cash flow staying negative.</p>"},
AEM:{"daily": "2026-09-24:9.60 2026-09-25:9.61 2026-09-28:9.34 2026-09-29:9.75 2026-09-30:9.80 2026-10-01:10.17 2026-10-02:10.44 2026-10-05:10.60 2026-10-06:10.90 2026-10-07:11.09 2026-10-08:10.74 2026-10-09:11.18 2026-10-12:10.79 2026-10-13:10.02 2026-10-14:9.77 2026-10-15:8.80 2026-10-16:8.90 2026-10-19:8.90 2026-10-20:8.51 2026-10-21:8.79 2026-10-22:8.24 2026-10-23:7.95 2026-10-26:7.74 2026-10-27:7.96 2026-10-28:8.53 2026-10-29:8.15 2026-10-30:7.45 2026-11-02:7.62 2026-11-03:7.43 2026-11-04:7.96 2026-11-05:6.37 2026-11-06:6.20 2026-11-10:6.84 2026-11-11:7.05 2026-11-12:6.80 2026-11-13:7.10 2026-11-16:6.67 2026-11-17:6.33 2026-11-18:6.55 2026-11-19:6.30 2026-11-20:5.69 2026-11-23:6.00 2026-11-24:6.21 2026-11-25:5.79 2026-11-26:5.88 2026-11-27:6.09 2026-11-30:5.43 2026-12-01:5.76 2026-12-02:5.72 2026-12-03:5.98 2026-12-04:5.91 2026-12-07:5.78 2026-12-08:5.81 2026-12-09:5.00 2026-12-10:4.85 2026-12-11:4.49 2026-12-14:4.75 2026-12-15:4.61 2026-12-16:4.77 2026-12-17:4.90 2026-12-18:4.83 2026-12-21:4.99 2026-12-22:4.77 2026-12-23:4.73 2026-12-24:4.60", "since": "2026-12-11", "head": "AEM since October 2026: a sector fall, plus its own problems", "lead": "From S$11.18 on 9 Oct to S$4.60 on 24 Dec 2026, down 59%. UMS fell 41% over the same dates, so AEM fell much further. The extra fall came around a US lawsuit and a broker downgrade.", "ev": [["2026-10-15", "−9.9%", E1, L1], ["2026-10-30", "−8.6%", "Chip stocks fell again after Intel's weak outlook the week before. Link to this exact day: possible", "https://intellectia.ai/blog/ai-infrastructure-stocks-selloff-november-2026"], ["2026-11-05", "−20.0%", "US midterm results raised fears that AI data centres will be slowed. AEM's worst day", L3], ["2026-11-20", "−9.7%", E4, L4], ["2026-11-30", "−10.8%", "AEM announced that Cohu had sued it in the US", "https://littlebigreddot.com/aem-holdings-shares-halve-lawsuit-buy-small-position/"], ["2026-12-09", "−13.9%", "Jefferies cut its rating and expects AEM to lose some market share to Advantest", "https://www.theedgesingapore.com/capital/brokers-calls/jefferies-slashed-target-price-aem-1320-640-growing-competitive-risks"], ["2026-12-11", "−7.4%", E5, L5]], "q": [["1Q26", 36], ["2Q26", 25], ["3Q26", 111]], "trend": "<b>Business: speeding up fast. Price: near its low</b>, after losing more than half its value.", "pe": ["9 Oct", "S$11.18", "about 45x", "about 19x", "26.5x (inflated)"], "peNote": "Last-12-month profit here leaves out the one-off tax credit. Profit kept rising, so the fall is about doubt over future profit.", "signs": [["Company outlook", "pass", "Good", "Raised 2026 guidance three times. Now S$680m to S$705m of sales"], ["Sales and profit", "pass", "Good", "3Q26 sales +111%. AI chip testing is the main driver"], ["Rival products", "fail", "Risk", "Advantest has started shipping a competing test system"], ["Lawsuit", "fail", "Risk", "Cohu wants damages and some of AEM's patents. No ruling yet"], ["Customers", "warn", "Watch", "Two large customers buy most of its main test system"], ["Stock and cash", "warn", "Watch", "Stock rose 22.9% in 3Q26 to S$326.3m, while cash fell to S$69.0m"], ["US export rules", "fail", "Risk", "China was about 24% of first-half sales. The bill covers some test equipment"]], "past": [["Mar to Aug 2018", "−64%", "2018 sales <b>+18%</b>, profit +4%", "A broker cut its view because 2019 orders were unclear. One customer made up 94% of sales. <a href=\"https://blog.investingnote.com/aem-fall-38-3days-hurting-investors/\" style=\"color:var(--blue)\">Source</a>"], ["Dec 2021 to Apr 2025", "−80%", "2022 sales <b>+54%</b>, then <b>2023 −45% and a loss</b>, 2024 −21%", "Price fell first. Then Intel, its key customer, bought less and customers had too much stock. US tariffs in April 2025. <a href=\"https://www.theedgesingapore.com/capital/brokers-calls/analysts-lower-target-prices-aem-holdings-following-96-y-o-y-plunge-1hfy2024\" style=\"color:var(--blue)\">Broker view</a>"], ["Oct to Dec 2026", "−60% at the low", "3Q26 profit still rising", "AI spending doubts, a US lawsuit, a new rival product and export rules"]], "learn": ["<b>Good profit did not protect the price.</b> In 2022 AEM made record profit, yet the price was already falling. It lost 80% in the end", "<b>A few customers decide everything.</b> When Intel cut back, sales fell 45% in one year", "<b>A low P/E was a trap.</b> At the end of 2022 the P/E was only 8.3x, and a loss followed"], "end": "<p><b>Not confirmed, but this one has the most warning signs.</b> Profit is now about 2.8 times its 5-year average, the highest on this page. Profit was also at a record in 2022, just before the 2023 loss.</p><p>First signs to watch: 4Q26 sales below the S$228m its guidance needs, a customer moving to Advantest, or a court order in the Cohu case.</p>"},
MMH:{"daily": "2026-09-24:2.72 2026-09-25:2.72 2026-09-28:2.66 2026-09-29:2.70 2026-09-30:2.68 2026-10-01:2.72 2026-10-02:2.73 2026-10-05:2.72 2026-10-06:2.72 2026-10-07:2.68 2026-10-08:2.64 2026-10-09:2.68 2026-10-12:2.60 2026-10-13:2.58 2026-10-14:2.53 2026-10-15:2.56 2026-10-16:2.62 2026-10-19:2.58 2026-10-20:2.52 2026-10-21:2.57 2026-10-22:2.52 2026-10-23:2.47 2026-10-26:2.60 2026-10-27:2.55 2026-10-28:2.58 2026-10-29:2.55 2026-10-30:2.53 2026-11-02:2.48 2026-11-03:2.42 2026-11-04:2.47 2026-11-05:2.36 2026-11-06:2.19 2026-11-10:2.26 2026-11-11:2.36 2026-11-12:2.30 2026-11-13:2.35 2026-11-16:2.33 2026-11-17:2.28 2026-11-18:2.35 2026-11-19:2.40 2026-11-20:2.23 2026-11-23:2.21 2026-11-24:2.26 2026-11-25:2.21 2026-11-26:2.26 2026-11-27:2.32 2026-11-30:2.32 2026-12-01:2.41 2026-12-02:2.37 2026-12-03:2.38 2026-12-04:2.40 2026-12-07:2.37 2026-12-08:2.42 2026-12-09:2.38 2026-12-10:2.36 2026-12-11:2.26 2026-12-14:2.26 2026-12-15:2.28 2026-12-16:2.32 2026-12-17:2.30 2026-12-18:2.30 2026-12-21:2.36 2026-12-22:2.36 2026-12-23:2.31 2026-12-24:2.32", "since": "2026-11-06", "head": "Micro-Mechanics: the big fall started in May, not October", "lead": "The weekly close peaked at S$3.57 in mid-May 2026 and is now S$2.32, down 35%. Since 2 Oct it is down 15%, while UMS fell 42%. The chart shows September onwards.", "ev": [["2026-10-26", "+5.3%", "Record quarter reported: sales +45%, profit +103%", "https://thesmartinvestor.com.sg/3-hidden-gem-stocks-that-just-reported-their-latest-results/"], ["2026-11-06", "−7.2%", "Second day of the selloff after the US midterm results", L3], ["2026-11-20", "−7.1%", E4, L4], ["2026-12-11", "−4.2%", E5, L5]], "q": [["Jan-Mar", 16], ["Apr-Jun", 29], ["Jul-Sep", 45]], "trend": "<b>Business: speeding up. Price: flat since early November</b>, after falling from May.", "pe": ["Mid-May", "S$3.57", "about 26x", "about 17x", "23.8x"], "peNote": "The price had more than doubled in the first months of 2026. On profit known in May, the P/E was about 36x, so a lot of good news was already in the price.", "signs": [["Sales and profit", "pass", "Good", "Jul to Sep 2026 sales +45%, profit +103%, both records"], ["Gross margin", "pass", "Good", "55.0%, up from 51.5% a year earlier"], ["Customers", "pass", "Good", "Over 600 active. None is above 10% of sales"], ["Free cash flow", "warn", "Watch", "S$3.7m in the latest quarter, down 10.6% while profit doubled"], ["Profit level", "warn", "Watch", "Current pace is about 1.9 times the 5-year average"], ["US export rules", "fail", "Risk", "China was 30.7% of sales, and China has promised countermeasures"]], "past": [["Jan 2018 to Jun 2019", "−39%", "9 months to Mar 2019: sales −6%, profit −22%", "World chip downturn from the second half of 2018. <a href=\"https://links.sgx.com/1.0.0/corporate-announcements/17XICQOUO7ZJ3V9T/556544_MMH-3Q19%20News%20release-27Apr2019.pdf\" style=\"color:var(--blue)\">Company release</a>"], ["Dec 2021 to Mar 2024", "−59%", "Year to Jun 2023: sales −19%, profit <b>−51%</b>. Next year: −14% and −18%", "Chip downturn and customers with too much stock. Fixed costs stayed, so profit fell much faster than sales. <a href=\"https://links.sgx.com/1.0.0/corporate-announcements/LDQGHBY5WWDZYWD9/773585_MMH-Annual%20Report%202023.pdf\" style=\"color:var(--blue)\">Company report</a>"], ["May to Nov 2026", "−39% at the low", "Profit still rising, and doubled in Jul to Sep", "Fell back after a fast rise, then the sector selloff in November. No company problem found"]], "learn": ["<b>Profit falls much faster than sales.</b> In the year to June 2023 sales fell 19% and profit fell 51%, because factory costs stayed", "<b>It stayed profitable</b> in all of the last 5 years, even in the downturn", "<b>The price fell for over two years</b> last time, so cheap can get cheaper"], "end": "<p><b>Not confirmed.</b> Sales, profit and margin are all at or near records. But records are also what a peak looks like, so the current pace should not be treated as normal.</p><p>First signs to watch: gross margin falling below 50%, or two quarters of falling sales.</p>"},
BIREN:{"daily":"2026-09-21:42.58 2026-09-22:42.90 2026-09-23:40.16 2026-09-24:39.32 2026-09-25:38.16 2026-09-28:35.04 2026-09-29:37.36 2026-09-30:37.38 2026-10-02:35.90 2026-10-05:36.82 2026-10-06:35.60 2026-10-07:34.44 2026-10-08:30.36 2026-10-09:31.00 2026-10-12:29.90 2026-10-13:28.24 2026-10-14:28.34 2026-10-15:24.98 2026-10-16:25.12 2026-10-20:24.92 2026-10-21:25.20 2026-10-22:22.54 2026-10-23:23.70 2026-10-26:22.56 2026-10-27:22.10 2026-10-28:23.56 2026-10-29:21.06 2026-10-30:20.10 2026-11-02:20.08 2026-11-03:18.18 2026-11-04:20.36 2026-11-05:21.06 2026-11-06:19.39 2026-11-09:19.33 2026-11-10:21.08 2026-11-11:21.28 2026-11-12:22.48 2026-11-13:20.98 2026-11-16:19.97 2026-11-17:21.60 2026-11-18:22.38 2026-11-19:21.48 2026-11-20:19.42 2026-11-23:18.90 2026-11-24:17.32 2026-11-25:13.04 2026-11-26:13.11 2026-11-27:16.44 2026-11-30:18.66 2026-12-01:17.86 2026-12-02:18.53 2026-12-03:18.89 2026-12-04:17.64 2026-12-07:17.68 2026-12-08:17.89 2026-12-09:17.74 2026-12-10:18.27 2026-12-11:18.37 2026-12-14:17.96 2026-12-15:17.05 2026-12-16:16.55 2026-12-17:16.50 2026-12-18:16.60 2026-12-21:17.05 2026-12-22:15.05 2026-12-23:14.92 2026-12-24:15.06","since":"2026-11-27","head":"Biren since late September 2026: far worse than the market","lead":"From HK$42.90 on 22 Sep to HK$15.06 on 24 Dec 2026, down 65%. From 24 Sep it fell 62%, while a Hang Seng Tech fund (3067) fell 18%. So most of this fall is about Biren and Chinese AI chips, not the whole market.","ev":[["2026-10-08","−11.8%","Announced 130 million new shares at HK$31.08, below the market price","https://scmp.com/tech/tech-trends/article/3370177/chinas-ai-chipmaker-biren-tumbles-12-it-seeks-us510-million-share-placement"],["2026-10-15","−11.9%","Global chip selloff on US inflation, rate and AI funding worries","https://longbridge.com/news/302379476"],["2026-11-25","−24.7%","New US rule on chip factories, plus an unconfirmed rumour that Samsung was checking Chinese orders. Record low close","https://finance.biggo.com/news/ff790feb-9810-4354-8d88-8c0b47b8ec9a"],["2026-11-27","+25.4%","Guangdong told data centres to favour Chinese chips, and Biren was due to join the Hang Seng Tech Index","https://www.caiwennews.com/article/1721071.shtml"],["2026-12-22","−11.7%","US Congress passed the chip export bill the night before","https://www.techtarget.com/news/senate-passes-sweeping-expansion-of-ai-chip-export-controls/886481/"]],"q":[["1H25",59],["2H25",976],["1H26",1236]],"qText":"Sales in each half-year, RMB million. Biren does not have quarterly figures I could find","trend":"<b>Business: growing very fast. Price: still near its low</b>, and it slipped again in December.","pe":["22 Sep","HK$42.90"],"peRows":[["Price / last-12-month sales","about 43x","about 16x"],["IPO price, 2 Jan 2026","HK$19.60","HK$19.60"]],"peNote":"Sales figures did not change between these dates, so the price fell because buyers paid less for the same sales. Biren also added 5% more shares in October.","signs":[["Sales growth","pass","Good","First half 2026 sales were 21x a year earlier"],["Gross margin","warn","Watch","42.7%, down from 53.8% for 2025"],["Cash use","fail","Risk","RMB 2.3bn went out in the first half, nearly double a year earlier"],["Getting paid","warn","Watch","Customers owed RMB 1.1bn at 30 June. Only 23% had been collected by late August"],["Share supply","fail","Risk","Two share sales in 2026 and a big unlock from 4 Jan 2027"],["US export rules","fail","Risk","On the US Entity List. New factory checks since November, and a new bill"]],"pastHead":"Biren has fallen by a third or more twice since listing in January 2026","past":[["25 Jun to 30 Jul 2026","−59%","First-half sales still rising","An IPO lock-up ended (−21% on 2 Jul), then 153 million new shares were sold at HK$46.20"],["22 Sep to 25 Nov 2026","−70%","No new results found","Second share sale at HK$31.08, global chip selloffs, then the US factory rule"]],"learn":["<b>New share supply hurts.</b> Both big falls came with an unlock or a share sale","<b>Great sales growth did not protect the price.</b> It fell by more than half twice in a record sales year","<b>One year is too short</b> to know what is normal for this stock"],"end":"<p><b>The stock is already in one.</b> It closed 78% below its June peak on 24 Dec.</p><p>The next test is close: how the price behaves in the weeks after 4 Jan, when pre-IPO owners can first sell.</p>"}};
