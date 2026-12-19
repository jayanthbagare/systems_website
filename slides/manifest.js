/* Slide order for the deck.
 *
 * Each entry is a file in this folder. The show plays them top to bottom.
 *   - To insert a slide: add its file here, at the position you want.
 *   - To hide a slide without deleting it: add  hidden: true
 *   - To reorder: move lines. File names do not need to match the order.
 * Press H during the show to include hidden slides.
 */
window.DECK_MANIFEST = [
  // ---- Day 1 · Seeing ----
  { file: "s001-seeing-the-system.html" },                                   // Seeing the System
  { file: "s112-we-don-t-know.html" },                         // We Don’t Know
  { file: "s022-morpheus.html" },                              // What is the difference?
  { file: "s002-what-is-the-difference.html" },                              // What is the difference?
  { file: "s003-financial-chief-architect.html" },                           // Financial & Chief Architect
  { file: "s004-day-one-seeing.html" },                                      // Day One · Seeing
  { file: "s005-how-these-two-days-run.html" },                              // How these two days run
  { file: "s006-your-pod-in-the-lab.html" },                                 // Your pod in the lab
  { file: "s007-set-up-before-the-first-lab.html" },                         // Set up before the first lab
  { file: "s008-seeing-the-system.html" },                                   // Seeing the System
  { file: "s009-a-system-is-not-the-sum.html" },                             // A system is not the sum of its parts.
  { file: "s119-slide-119.html"},                             // Slide 119
  { file: "s017-i-systems-thinking.html"},                    // I · Systems thinking
  { file: "s033-systems-constraints-agents.html",hidden:true },                          // Systems · Constraints · Agents
  { file: "s012-slide-12.html" },                                            // Slide 12
  { file: "s013-slide-13.html" },                                            // Slide 13
  { file: "s015-slide-15.html"},                              // Slide 15
  { file: "s014-slide-14.html" },                                            // Slide 14
  { file: "s121-slide-121.html",hidden:true },                             // Slide 121
  { file: "s122-structure-generates-behaviour.html" },                       // Structure generates behaviour.
  { file: "s016-loopy-demo.html" },                                          // LOOPY DEMO
  { file: "s021-local-optimisation-global-optimisation.html" },              // Local optimisation ≠ global optimisation
  { file: "s022-a-procurement-operation-plant-supply-chain.html" },          // A procurement operation — plant & supply chain
  { file: "s023-from-sales-order-to-vendor-shortlist.html" },                // From sales order to vendor shortlist
  { file: "s024-180.html" },                                                 // ~180
  { file: "s025-draw-the-loops.html" },                                      // Draw the loops
  { file: "s026-i-the-cld.html" },                                           // I · The CLD
  { file: "s027-i-the-stocks-and-flows.html" },                              // I · The Stocks and Flows
  { file: "s028-what-a-good-loop-map-shows.html" },                          // What a good loop map shows
  { file: "s125-not-one-loop-loops-interacting.html" },                      // Not one loop. Loops interacting.
  { file: "s020-i-systems-thinking.html"},                    // I · Systems thinking
  { file: "s030-the-constraint.html" },                                      // The Constraint
  { file: "s031-i-an-image-to-keep.html" },                                  // I · An image to keep
  { file: "s032-exactly-one-binding-constraint-at-a.html" },                 // exactly one binding constraint at a time.
  { file: "s035-the-bottleneck-moves.html" },                                // The bottleneck moves.
  { file: "s036-the-five-focusing-steps.html" },                             // The Five Focusing Steps
  { file: "s038-exploit-it.html",hidden:true },                                          // Exploit it.
  { file: "s039-subordinate-everything-else.html",hidden:true },           // Subordinate everything else.
  { file: "s040-elevate-the-constraint.html",hidden:true },                              // Elevate the constraint.
  { file: "s041-repeat-the-constraint-will-move.html",hidden:true },       // Repeat. The constraint will move.
  // Four questions: before Lab 2. Uses its own case, so Meridian's answer stays hidden
  { file: "q01-is-this-the-real-problem.html" },                             // Is this the real problem?
  { file: "q02-what-a-summary-would-say.html" },                             // What a summary would say
  { file: "q03-write-one-sentence-first.html" },                             // Write one sentence first
  { file: "q04-four-questions-test-the-sentence.html" },                     // Four questions test the sentence
  { file: "q05-boundary.html" },                                             // Boundary
  { file: "q06-compression.html" },                                          // Compression
  { file: "q07-observer.html" },                                             // Observer
  { file: "q08-feedback.html" },                                             // Feedback
  { file: "q09-rewrite-the-sentence.html" },                                 // Rewrite the sentence
  { file: "q10-take-it-into-the-lab.html" },                                 // Take it into the lab
  { file: "s042-find-the-bottleneck.html" },                                 // Find the bottleneck
  { file: "s044-four-defensible-answers-one-is-the.html" },                  // Four defensible answers. One is the constraint.
  { file: "s046-the-constraint-is-the-healthy-vendor.html" },                // The constraint is the healthy vendor pool.
  { file: "s047-one-shock-seven-steps-a-constraint.html" },                  // One shock, seven steps, a constraint nobody named
  { file: "s048-the-loudest-signal-is-not-the.html",hidden:true },                       // The loudest signal is not the constraint
  { file: "s123-when-the-limit-itself-is-eroding.html",hidden:true },                    // When the limit itself is eroding.
  { file: "s050-iii.html" },                                                 // III
  { file: "s052-i.html" },                                                   // I
  { file: "s053-slide-53.html" },                                            // Slide 53
  { file: "s055-when-the-agent-proposal-lands-on.html" },                    // When the agent proposal lands on someone's desk…
  { file: "s057-is-this-agent-worth-building.html" },                        // Is this agent worth building?
  { file: "s058-what-is-it-worth.html" },                                    // What is it worth?
  { file: "s059-36.html" },                                                  // +36%
  { file: "s060-one-page-each-then-we-stop.html" },                          // One page each. Then we stop.
  { file: "s061-slide-61.html" },                                            // Slide 61
  // ---- Day 2 · Building ----
  { file: "s062-day-two-building.html" },                                    // Day Two · Building
  { file: "s063-today-you-build-at-the-constraint.html" },                   // Today you build at the constraint
  { file: "s065-you-found-your-bottleneck-now-what.html" },                  // You found your bottleneck. Now what?
  { file: "s089-seeing-the-shape.html" },                                    // SEEING THE SHAPE
  { file: "s090-the-three-altitudes.html" },                                 // The Three Altitudes
  { file: "s091-frozen-thinking-vs-runtime-thinking.html" },                 // Frozen Thinking vs Runtime Thinking
  { file: "s092-the-method-imagine-first-then-let.html" },                   // The Method: Imagine First, Then Let It Settle
  { file: "s094-run-this-on-any-problem.html" },                             // Run This on Any Problem
  { file: "s095-running-the-method-rfp-bid-response.html" },                 // Running the Method: RFP → Bid Response
  { file: "s124-who-climbs-and-who-jumps.html",hidden:true },                            // Who climbs, and who jumps.
  { file: "s097-fast-and-slow-as-an-architecture.html" },                    // Fast and slow, as an architecture question.
  { file: "s098-your-erp-already-runs-this-split.html" },                    // Your ERP already runs this split.
  { file: "s099-the-middle-tier-just-became-buyable.html" },                 // The middle tier just became buyable.
  { file: "s100-system-2-is-your-constraint.html" },                         // System 2 is your constraint.
  { file: "s064-building-at-the-constraint.html" },                          // Building at the Constraint
  { file: "s066-slide-66.html" },                                            // Slide 66
  { file: "s068-slide-68.html"},                              // Slide 68
  { file: "s067-slide-67.html", hidden:true },                                            // Slide 67
  { file: "s069-five-subsystems-like-a-kitchen-s.html" },                    // Five subsystems — like a kitchen's five areas
  { file: "s083-the-rfq-agent-what-it-does.html" },                          // The RFQ-agent — what it does
  { file: "s084-five-subsystems-in-concrete-terms.html" },                   // Five subsystems, in concrete terms
  { file: "s080-what-a-skill-is-and-is.html" },                              // What a skill is, and is not
  { file: "s076-install-a-harness-build-the-watchdog.html" },                // Install a harness. Build the Watchdog.
  { file: "s077-what-separates-an-agent-from-a.html" },                      // What separates an agent from a threshold alert
  { file: "s079-building-skills.html", hidden:true },                                     // Building Skills
  { file: "s081-loop-engineering.html", hidden:true },                                    // Loop Engineering
  { file: "s082-converging-vs-diverging.html", hidden:true },                             // Converging vs Diverging
  { file: "s086-build-the-tactician.html", hidden:true },                                 // Build the Tactician
  { file: "s087-three-months-three-plans-or-you.html", hidden:true},                     // Three months. Three plans. Or you built a sorting function.
  { file: "s088-the-agent-returns-the-human-to.html" },                      // The agent returns the human to where their attention belongs
  { file: "s102-take-it-back.html" },                                        // Take it back
  { file: "s103-the-constraint-hides-at-the-boundary.html" },                // The Constraint Hides at the Boundary
  { file: "s104-why-the-seam-chokes-impedance-mismatch.html" },              // Why the Seam Chokes: Impedance Mismatch
  { file: "s105-sort-the-choke-before-you-treat.html" },                     // Sort the Choke Before You Treat It
  { file: "s106-ontology-unbundle-what-each-side-thinks.html" },             // Ontology — Unbundle What Each Side Thinks Exists
  { file: "s107-your-delivery-cycle-is-a-system.html",hidden:true },                     // Your delivery cycle is a system too
  { file: "c01-from-seeing-to-building.html" },                              // From seeing to building (closing takeaway)
  { file: "s110-discussion.html" },                                          // Discussion
  { file: "s111-where-this-draws-from.html" },                               // Where this draws from
  { file: "s109-what-kind-of-being-is-the.html" },                           // What kind of being is the agent
  // ---- Hidden (press H to include) — kept for reference, not deleted ----
  { file: "s010-slide-10.html", hidden: true },                              // Slide 10
  { file: "s011-what-is-a-system.html", hidden: true },                      // What is a System?
  { file: "s015-slide-15.html", hidden: true },                              // Slide 15
  { file: "s017-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s018-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s019-slide-19.html", hidden: true },                              // Slide 19
  { file: "s020-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s029-takeaway.html", hidden: true },                              // Takeaway
  { file: "s034-i-the-cld.html", hidden: true },                             // I · The CLD
  { file: "s037-identify-the-constraint.html", hidden: true },               // Identify the constraint.
  { file: "s039-subordinate-everything-else.html", hidden: true },           // Subordinate everything else.
  { file: "s041-repeat-the-constraint-will-move.html", hidden: true },       // Repeat. The constraint will move.
  { file: "s043-the-scenario.html", hidden: true },                          // The Scenario
  { file: "s045-where-is-the-constraint.html", hidden: true },               // Where is the constraint?
  { file: "s049-right-action-requires-right-seeing.html", hidden: true },    // Right action requires right seeing.
  { file: "s051-cost-accounting-answers-only-cogs.html", hidden: true },     // Cost accounting answers only COGS
  { file: "s054-slide-54.html", hidden: true },                              // Slide 54
  { file: "s056-should-we-invest-in-vendor-relationships.html", hidden: true },// Should we invest in vendor relationships?
  { file: "s068-slide-68.html", hidden: true },                              // Slide 68
  { file: "s070-skills-instructions.html", hidden: true },                   // Skills/Instructions
  { file: "s071-tools.html", hidden: true },                                 // Tools
  { file: "s072-sandbox-environment.html", hidden: true },                   // Sandbox/Environment
  { file: "s073-memory-state.html", hidden: true },                          // Memory/State
  { file: "s074-feedback-evals.html", hidden: true },                        // Feedback/Evals
  { file: "s075-the-five-subsystems-seen-across-three.html", hidden: true }, // The five subsystems, seen across three harnesses
  { file: "s078-hermes-agent.html", hidden: true },                          // Hermes Agent
  { file: "s085-what-stays-with-the-buyer.html", hidden: true },             // What stays with the buyer
  { file: "s093-agents-when-the-route-must-be.html", hidden: true },         // Agents — When the Route Must Be Walked
  { file: "s096-which-bottlenecks-are-agent-shaped.html", hidden: true },    // Which bottlenecks are agent-shaped?
  { file: "s101-jev-and-laya-as-at-september.html", hidden: true },          // Jev and Laya, as at September 2026.
  { file: "s112-we-don-t-know.html", hidden: true },                         // We Don’t Know
  { file: "s113-what-we-will-do-today.html", hidden: true },                 // What we will do today
  { file: "s114-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s115-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s116-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s117-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s118-i-systems-thinking.html", hidden: true },                    // I · Systems thinking
  { file: "s119-slide-119.html", hidden: true },                             // Slide 119
  { file: "s120-slide-120.html", hidden: true },                             // Slide 120
  { file: "s121-slide-121.html", hidden: true },                             // Slide 121
  { file: "s126-slide-126.html", hidden: true },                             // Slide 126
  { file: "s127-slide-127.html", hidden: true },                             // Slide 127
  { file: "s128-slide-128.html", hidden: true },                             // Slide 128
  { file: "s129-slide-129.html", hidden: true },                             // Slide 129
  { file: "s130-slide-130.html", hidden: true },                             // Slide 130
  { file: "s131-slide-131.html", hidden: true },                             // Slide 131
  { file: "s132-slide-132.html", hidden: true },                             // Slide 132
  { file: "s133-slide-133.html", hidden: true },                             // Slide 133
  { file: "s134-slide-134.html", hidden: true },                             // Slide 134
  { file: "s135-slide-135.html", hidden: true },                             // Slide 135
  { file: "s136-slide-136.html", hidden: true },                             // Slide 136
  { file: "s137-slide-137.html", hidden: true },                             // Slide 137
  { file: "s138-slide-138.html", hidden: true },                             // Slide 138
  { file: "s139-slide-139.html", hidden: true },                             // Slide 139
  { file: "s140-slide-140.html", hidden: true },                             // Slide 140
  { file: "s141-slide-141.html", hidden: true },                             // Slide 141
  { file: "s142-slide-142.html", hidden: true },                             // Slide 142
  { file: "s143-slide-143.html", hidden: true },                             // Slide 143
  { file: "s144-slide-144.html", hidden: true },                             // Slide 144
  { file: "s145-slide-145.html", hidden: true },                             // Slide 145
  { file: "s146-slide-146.html", hidden: true },                             // Slide 146
  { file: "s147-slide-147.html", hidden: true },                             // Slide 147
  { file: "s148-slide-148.html", hidden: true },                             // Slide 148
  { file: "s149-slide-149.html", hidden: true },                             // Slide 149
  { file: "s150-slide-150.html", hidden: true },                             // Slide 150
  { file: "s151-slide-151.html", hidden: true },                             // Slide 151
  { file: "s152-slide-152.html", hidden: true },                             // Slide 152
  { file: "s153-slide-153.html", hidden: true },                             // Slide 153
  { file: "s154-challenge-1-draw-the-loops.html", hidden: true },            // Challenge 1: Draw the Loops
  { file: "s155-feedback-loops.html", hidden: true },                        // Feedback Loops
  { file: "s156-slide-156.html", hidden: true },                             // Slide 156
  { file: "s157-slide-157.html", hidden: true },                             // Slide 157
  { file: "s158-slide-158.html", hidden: true },                             // Slide 158
  { file: "s159-slide-159.html", hidden: true },                             // Slide 159
  { file: "s160-slide-160.html", hidden: true },                             // Slide 160
  { file: "s161-slide-161.html", hidden: true },                             // Slide 161
  { file: "s162-slide-162.html", hidden: true },                             // Slide 162
  { file: "s163-slide-163.html", hidden: true },                             // Slide 163
  { file: "s164-slide-164.html", hidden: true },                             // Slide 164
  { file: "s165-the-bottleneck-is-rarely-where-attention.html", hidden: true },// The bottleneck is rarely where attention naturally goes.
  { file: "s166-slide-166.html", hidden: true },                             // Slide 166
  { file: "s167-in-your-tables-where-is-the.html", hidden: true },           // In your tables — where is the constraint?
  { file: "s168-why-this-work-is-hard-to.html", hidden: true },              // Why this work is hard to scale
  { file: "s169-10-minute-break.html", hidden: true },                       // 10-minute break
  { file: "s170-what-is-an-llm-really.html", hidden: true },                 // What Is an LLM, Really?
  { file: "s171-what-is-a-prompt.html", hidden: true },                      // What is a Prompt?
  { file: "s172-good-vs-bad-prompts-by-example.html", hidden: true },        // Good vs Bad Prompts — By Example
  { file: "s173-prompt-patterns-that-work.html", hidden: true },             // Prompt Patterns That Work
  { file: "s174-system-prompts-model-parameters.html", hidden: true },       // System Prompts & Model Parameters
  { file: "s175-slide-175.html", hidden: true },                             // Slide 175
  { file: "s176-memory.html", hidden: true },                                // Memory
  { file: "s177-three-real-harnesses-three-design-choices.html", hidden: true },// Three real harnesses, three design choices
  { file: "s178-slide-178.html", hidden: true },                             // Slide 178
  { file: "s179-10-minute-break.html", hidden: true },                       // 10-minute break
  { file: "s180-an-agent-is-not-magic-it.html", hidden: true },              // An agent is not magic. It is a workshop.
  { file: "s181-you-don-t-leap-to-the.html", hidden: true },                 // You Don't Leap to the Frontier — You're Provoked There
  { file: "s182-seeing-what-you-can-t-yet.html", hidden: true },             // Seeing What You Can't Yet See
  { file: "s183-it-adds-a-dimension-to-it.html", hidden: true },             // It adds a dimension to it.
  { file: "s184-what-can-t-you-see-yet.html", hidden: true },                // What can't you see yet —
  { file: "s185-automation-now-almost-free-to-build.html", hidden: true },   // Automation — Now Almost Free to Build
  { file: "s186-epistemology-ground-how-each-side-knows.html", hidden: true },// Epistemology — Ground How Each Side Knows
  { file: "s187-the-seam-was-never-real.html", hidden: true },               // The Seam Was Never Real
  { file: "s188-pushing-the-limits.html", hidden: true },                    // Pushing the Limits
  { file: "s189-you-ve-already-seen-the-frontier.html", hidden: true },      // You've Already Seen the Frontier
  { file: "s190-your-customer-your-constraint-your-agent.html", hidden: true },// Your customer. Your constraint. Your agent.
  { file: "s191-67.html", hidden: true },                                    // −67%
  { file: "s192-one-task-is-not-one-call.html", hidden: true },              // One task is not one call.
  { file: "s193-the-stopping-condition-is-the-oe.html", hidden: true },      // The stopping condition is the OE control.
  { file: "s194-oe-is-a-range-not-a.html", hidden: true },                   // ΔOE is a range, not a number.
  { file: "s108-2.html", hidden: true },                                     // Three anchors to carry out (replaced by the hourglass)
  // ---- Presenter's guide — hidden, never shown to the room (press H, or ?all) ----
  { file: "g01-presenters-guide.html", hidden: true },                       // Presenter's guide
  { file: "g02-the-arc.html", hidden: true },                                // The arc
  { file: "g03-day-one-acts.html", hidden: true },                           // Day 1, act by act
  { file: "g04-day-two-acts.html", hidden: true },                           // Day 2, act by act
  { file: "g05-the-threads.html", hidden: true },                            // The threads
  { file: "g06-the-clock.html", hidden: true },                              // The clock
  { file: "g07-at-the-front.html", hidden: true },                           // At the front
  { file: "g08-the-week-before.html", hidden: true },                        // The week before
];
