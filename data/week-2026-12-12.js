window.CCARF_WEEKS = window.CCARF_WEEKS || {};
window.CCARF_WEEKS["2026-12-12"] = {
 "exam": "Claude Certified Architect – Foundations (CCAR-F)",
 "guideVersion": "Exam Guide v1.1 (effective November 2026; same content as v1.0)",
 "weekOf": "2026-12-12",
 "generated": "2026-12-13",
 "domainWeights": {
  "1": 27,
  "2": 18,
  "3": 20,
  "4": 20,
  "5": 15
 },
 "questions": [
  {
   "id": 1,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "Your support agent built on the Claude API runs a loop that calls the model, executes any requested tools and calls the model again. What condition should keep the loop going?",
   "options": [
    "Keep looping while the response's stop_reason is \"tool_use\"; stop when it is \"end_turn\"",
    "Stop as soon as the response contains any text block",
    "Keep looping until the assistant's text contains the word \"DONE\"",
    "Always run exactly five iterations, then return the last text block"
   ],
   "answer": [
    "A"
   ],
   "explanation": "stop_reason is the model's structured signal. \"tool_use\" means it wants a tool result back; \"end_turn\" means it has finished. Reading the text for a keyword, or using a fixed count, are anti-patterns."
  },
  {
   "id": 2,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "A developer's agent sometimes stops halfway through a task. The loop ends whenever the response includes a text block. Responses often contain a short explanation and a tool_use block. What is the best fix?",
   "options": [
    "Tell the model in the system prompt never to write text before calling tools",
    "Raise max_tokens so the model writes less text",
    "Add an iteration cap of 20 so the loop runs longer",
    "End the loop based on stop_reason, not on whether a text block is present"
   ],
   "answer": [
    "D"
   ],
   "explanation": "A response can hold text and tool_use blocks together. Only stop_reason says whether the model is waiting for a tool result."
  },
  {
   "id": 3,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "After your code runs a tool that Claude asked for, how should the result go back to the model?",
   "options": [
    "Start a fresh conversation that contains only the tool output",
    "Put the tool output into the system prompt and resend the last user message",
    "Replace the assistant's tool_use message with the tool output",
    "Append the assistant message that holds the tool_use block, then a user message with a tool_result block that references the same tool_use_id"
   ],
   "answer": [
    "D"
   ],
   "explanation": "The conversation history must keep the tool_use request and the matching tool_result, linked by id, so the model can reason over what happened."
  },
  {
   "id": 4,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "During a long extraction run, a response comes back with stop_reason \"max_tokens\". How should the loop treat it?",
   "options": [
    "As incomplete output: raise the token limit or continue the generation, and never treat it as a finished answer",
    "As equivalent to end_turn, because the model has stopped generating",
    "As a fatal error, and end the whole workflow",
    "As a request for a tool call, and run the last tool again"
   ],
   "answer": [
    "A"
   ],
   "explanation": "max_tokens means the output was cut off. Treating it as completion passes truncated data downstream."
  },
  {
   "id": 5,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "In the hub-and-spoke research system, why should subagents send all their findings through the coordinator instead of messaging each other directly?",
   "options": [
    "The coordinator gets one place for observability, consistent error handling and control over what information flows where",
    "The Agent SDK only lets the coordinator call tools",
    "Direct messaging between subagents always costs more tokens",
    "Subagents cannot produce text that other agents can read"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Routing everything through the coordinator keeps information flow and error handling in one place you can observe."
  },
  {
   "id": 6,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "The synthesis subagent writes a well-organised report, but it has no source URLs, although the search subagent found them. What is the most likely root cause?",
   "options": [
    "Subagents automatically inherit the coordinator's history, so the URLs were overwritten",
    "The coordinator did not include the search results and their source metadata in the synthesis subagent's prompt",
    "The synthesis subagent's model is too small to keep URLs",
    "The web search tool removes URLs from its results"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Subagents have isolated context and do not inherit the coordinator's history. Anything they need, including citation metadata, must be passed explicitly."
  },
  {
   "id": 7,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Your coordinator agent never spawns subagents. Its configuration has allowedTools: [\"WebSearch\", \"Read\"]. What should you change?",
   "options": [
    "Add \"Task\" to allowedTools so the coordinator can call the Task tool to spawn subagents",
    "Give the coordinator a higher temperature so it explores delegation",
    "Add a system prompt line that says \"you may delegate\"",
    "Move the subagent definitions into CLAUDE.md"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Subagents are invoked through the Task tool. If Task is not allowed, the coordinator cannot delegate however it is prompted."
  },
  {
   "id": 8,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Four independent research subtopics each need their own subagent. How do you get them to run in parallel?",
   "options": [
    "Have the coordinator emit several Task tool calls in a single response",
    "Spawn one subagent per turn across four coordinator turns",
    "Give one subagent all four subtopics in a single prompt",
    "Start four separate processes from a Bash tool call"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Several Task calls in one response run concurrently. Spreading them across turns makes them run one after another."
  },
  {
   "id": 9,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Asked to research \"the impact of remote work on cities\", the system produces a report that covers only housing prices. Each subagent did its assigned work correctly. What is the root cause?",
   "options": [
    "The report generator truncated the output",
    "The coordinator's task decomposition was too narrow and missed transport, retail, tax base and other angles",
    "The web search subagent returned too few results",
    "The synthesis subagent dropped findings it did not like"
   ],
   "answer": [
    "B"
   ],
   "explanation": "When every subagent did its job and coverage is still narrow, the gap comes from how the coordinator split the topic."
  },
  {
   "id": 10,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Which subagent prompt style best fits the exam guide's advice for delegation?",
   "options": [
    "Give an exact 12-step procedure the subagent must follow in order",
    "Give only a one-word topic so the subagent is not biased",
    "Pass the coordinator's whole conversation history and nothing else",
    "State the goal, the scope and the quality criteria for the result, and let the subagent decide the steps"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Goals and quality criteria let a subagent adapt. Rigid step lists break when the real data does not match what you expected."
  },
  {
   "id": 11,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "How should the search subagent pass its findings so that the synthesis subagent can cite them accurately?",
   "options": [
    "As a list of URLs only, which synthesis then re-fetches",
    "As raw HTML of every page it visited",
    "As one merged paragraph of prose with the sources mentioned somewhere in it",
    "As structured records that keep the content apart from metadata such as source URL, document name and page number"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Keeping content and metadata apart keeps attribution intact through the handoff."
  },
  {
   "id": 12,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "Logs show that the support agent sometimes calls process_refund before it has confirmed that the customer owns the order. What is the most reliable fix?",
   "options": [
    "Move process_refund later in the tool list",
    "Add three few-shot examples that show verification before refunds",
    "Add a programmatic prerequisite that blocks process_refund until get_customer has returned a verified customer ID that matches the order",
    "Add \"always verify the customer first\" in bold to the system prompt"
   ],
   "answer": [
    "C"
   ],
   "explanation": "For steps that touch money or compliance, code-enforced ordering is deterministic. Prompt and few-shot fixes only make the right behaviour more likely."
  },
  {
   "id": 13,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "The agent has to escalate a complex case to a human, who cannot see the chat transcript. What should the handoff contain?",
   "options": [
    "The full raw transcript pasted into the ticket",
    "A one-line note saying \"customer needs help\"",
    "Only the customer's last message",
    "A structured summary: customer ID, issue, root cause found, actions already taken, amounts involved and a recommended next step"
   ],
   "answer": [
    "D"
   ],
   "explanation": "A structured handoff lets the human act straight away without redoing the investigation."
  },
  {
   "id": 14,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "Different MCP tools return timestamps as Unix epoch, ISO 8601 and \"MM/DD/YY\", and the agent misreads the order of events. What is the best fix?",
   "options": [
    "Asking the model to convert the timestamps itself before reasoning",
    "Removing timestamps from the tool outputs",
    "A system prompt that explains all three formats",
    "A PostToolUse hook that converts every timestamp to one format before the model sees the result"
   ],
   "answer": [
    "D"
   ],
   "explanation": "PostToolUse hooks deterministically normalise tool output, which removes the ambiguity at its source."
  },
  {
   "id": 15,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "Policy says refunds over $500 must go to a human. Sometimes the agent processes larger refunds anyway. Which approach guarantees the policy is followed?",
   "options": [
    "A hook that intercepts process_refund calls over $500, blocks them and redirects the case to escalate_to_human",
    "Few-shot examples of escalating large refunds",
    "A nightly audit that reverses refunds over $500",
    "A firmer system prompt rule with the $500 limit"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Interception hooks enforce the rule before the action runs. Prompts are probabilistic and audits act only after the harm is done."
  },
  {
   "id": 16,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": true,
   "question": "Which TWO mechanisms give deterministic guarantees rather than probabilistic ones? (Choose TWO)",
   "options": [
    "A programmatic prerequisite check in the tool-execution code",
    "A hook that blocks a tool call that breaks policy",
    "Few-shot examples that show the required order",
    "A capitalised \"NEVER\" instruction in the system prompt",
    "Setting temperature to 0"
   ],
   "answer": [
    "A",
    "B"
   ],
   "explanation": "Code that runs outside the model (hooks and prerequisite gates) is deterministic. Instructions, examples and sampling settings only shift probabilities."
  },
  {
   "id": 17,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "Every pull request needs the same review: security, then performance, then style, then a summary. Which decomposition fits best?",
   "options": [
    "A coordinator that spawns a random number of subagents",
    "Fully adaptive decomposition, where the agent decides the steps fresh for every PR",
    "Prompt chaining: a fixed sequence of focused steps, each passing its output to the next",
    "A single prompt that asks for all four aspects at once"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Predictable, repeatable work suits a fixed prompt chain. Adaptive decomposition is for open-ended work."
  },
  {
   "id": 18,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "An engineer asks the agent to \"add meaningful test coverage to this legacy codebase\". Which decomposition fits best?",
   "options": [
    "Adaptive decomposition: map the structure first, find high-impact untested areas, then plan and adjust as new findings appear",
    "Writing every test in one pass before reading any code",
    "Asking the user for a full list of test cases up front",
    "A fixed chain that writes one test per file in alphabetical order"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Open-ended investigation needs a plan that changes as the agent learns what the code actually does."
  },
  {
   "id": 19,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "Yesterday you ran a long Claude Code investigation named \"auth-refactor\". Today you want to carry on with its context. What do you use?",
   "options": [
    "Run /compact in a new session",
    "claude --resume with that session, to pick up the named session",
    "Start a new session and paste in yesterday's terminal output",
    "Run /memory and select yesterday's session"
   ],
   "answer": [
    "B"
   ],
   "explanation": "--resume restores a previous session and its conversation context."
  },
  {
   "id": 20,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "From one shared analysis, you want to try two different refactoring approaches without them affecting each other. What is the right tool?",
   "options": [
    "Use --resume twice on the same session at the same time",
    "fork_session, to branch two independent sessions from the shared baseline",
    "Create two CLAUDE.md files",
    "Run both approaches one after the other in the same session"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Forking keeps the shared context and isolates each branch's exploration."
  },
  {
   "id": 21,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "You resume a session, but meanwhile a teammate has changed three files the agent analysed earlier. What should you do?",
   "options": [
    "Run the same prompt again and hope it notices",
    "Delete the session and start again with no context",
    "Nothing, because resumed sessions detect file changes automatically",
    "Tell the resumed session exactly which files changed so it re-analyses those files"
   ],
   "answer": [
    "D"
   ],
   "explanation": "The resumed context holds old tool results. Naming the changed files lets the agent refresh only what is stale."
  },
  {
   "id": 22,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "After a week of heavy changes, most of the tool results in a saved session are out of date. What is the most reliable way to continue?",
   "options": [
    "Start a new session and seed it with a structured summary of the key decisions and findings",
    "Paste the full old transcript into the new session",
    "Resume the old session and trust its earlier tool results",
    "Fork the old session so both copies are stale"
   ],
   "answer": [
    "A"
   ],
   "explanation": "When most of the context is stale, a fresh session with a clean summary avoids reasoning from outdated observations."
  },
  {
   "id": 23,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "The coordinator reviews the synthesis draft and finds that a subtopic has thin coverage. What pattern should it follow?",
   "options": [
    "Iterative refinement: send targeted follow-up searches for the gap, re-synthesise, and repeat until coverage is enough",
    "Restart the whole research pipeline from scratch",
    "Publish the draft and note the gap as future work",
    "Ask synthesis to fill the gap from its own background knowledge"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Evaluate, re-delegate to fill the gap, then re-synthesise. This closes gaps without redoing work that was already good."
  },
  {
   "id": 24,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "A user asks a simple factual question, and the coordinator still runs search, document analysis, synthesis and report generation. What improves this?",
   "options": [
    "Remove the coordinator and always use one agent",
    "Choose subagents dynamically according to how complex the query is, instead of always running the full pipeline",
    "Cache every report forever",
    "Run all four subagents in parallel to cut latency"
   ],
   "answer": [
    "B"
   ],
   "explanation": "The coordinator should invoke only the subagents a request actually needs."
  },
  {
   "id": 25,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "Which of these is an anti-pattern for ending an agentic loop?",
   "options": [
    "Parsing the assistant's text for phrases like \"I'm finished\" and ending the loop on them",
    "Keeping a safety limit while still relying on stop_reason as the main signal",
    "Passing tool results back with matching tool_use_id values",
    "Ending the loop when stop_reason is \"end_turn\""
   ],
   "answer": [
    "A"
   ],
   "explanation": "Natural-language cues are unreliable completion signals. stop_reason is the structured one."
  },
  {
   "id": 26,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "With the Agent SDK, you want a \"code-explorer\" subagent that can only use read-only tools. Where do you define that?",
   "options": [
    "In the main CLAUDE.md file",
    "In the coordinator's system prompt, as the sentence \"explorer must not write\"",
    "In ~/.claude.json, under MCP servers",
    "In an AgentDefinition, with its description, its system prompt and a restricted tools list"
   ],
   "answer": [
    "D"
   ],
   "explanation": "AgentDefinition sets a subagent's identity, prompt and allowed tools in configuration."
  },
  {
   "id": 27,
   "domain": 1,
   "domainName": "Agentic Architecture & Orchestration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "One customer message asks for a refund, an address change and an explanation of a duplicate charge. What is the best approach?",
   "options": [
    "Split it into separate items, investigate each one using the shared customer context, then reply with one combined resolution",
    "Escalate at once, because there are several issues",
    "Answer all three from memory without calling any tools",
    "Handle only the first request and ask the customer to send the others separately"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Splitting a multi-concern request into items, then combining the answers, resolves everything on first contact."
  },
  {
   "id": 28,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "The agent keeps calling analyze_document when it should call extract_citations. Both tool descriptions are one line long. What is the best first step?",
   "options": [
    "Expand both descriptions with each tool's purpose, input format, an example and when to use it rather than the other tool",
    "Raise the temperature so the model tries both",
    "Add a routing classifier in front of the agent",
    "Merge both tools into one generic tool"
   ],
   "answer": [
    "A"
   ],
   "explanation": "The model chooses tools from their descriptions. Clear, differentiated descriptions fix misrouting at its root and cost little."
  },
  {
   "id": 29,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "A generic tool, process_document, is used for extraction, summaries and claim checks, and the model often uses it wrongly. What redesign helps most?",
   "options": [
    "Rename it to do_everything so its purpose is clear",
    "Split it into focused tools such as extract_data_points, summarize_content and verify_claim_against_source",
    "Keep it as it is and add more few-shot examples",
    "Add a \"mode\" string parameter and describe the modes in the system prompt"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Tools with one clear purpose each are easier for the model to select correctly than one overloaded tool."
  },
  {
   "id": 30,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "The system prompt says \"Always check order history first.\" Now the agent calls lookup_order even for password-reset requests. What should you check first?",
   "options": [
    "Whether the MCP server is down",
    "Whether the model needs fine-tuning",
    "The system prompt wording: the keyword-like instruction is pulling tool selection toward lookup_order",
    "Whether lookup_order's schema has too many fields"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Absolute instructions in the system prompt can override good tool descriptions and cause misrouting."
  },
  {
   "id": 31,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "An MCP tool returns only \"Operation failed\" for every error, and the agent keeps retrying invalid account numbers. What should the tool return?",
   "options": [
    "The full server stack trace",
    "isError: true, plus an errorCategory (such as validation), isRetryable: false and a clear description of what was wrong",
    "An empty success response, so the agent moves on",
    "An HTTP 500 page"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Structured error metadata tells the agent whether a retry can help and what to fix."
  },
  {
   "id": 32,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "A search tool finds zero matches for a valid query. Another call times out. How should the tool report each case?",
   "options": [
    "Zero matches as a successful result with empty results; the timeout as isError with a transient, retryable category",
    "Both as errors, so the agent retries both",
    "Both as empty successes, so the workflow keeps moving",
    "The timeout as an empty success and the zero matches as an error"
   ],
   "answer": [
    "A"
   ],
   "explanation": "An empty result is valid information. An access failure is not. Mixing them up leads to wrong conclusions."
  },
  {
   "id": 33,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "A refund request breaks policy (it is past the 90-day window). How should process_refund respond?",
   "options": [
    "isError with a business category, isRetryable: false and a message the agent can explain to the customer",
    "Silently process a partial refund",
    "A permission error that asks for admin credentials",
    "A transient error, so the agent keeps retrying"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Business-rule violations cannot be fixed by retrying. A clear, non-retryable explanation lets the agent communicate correctly."
  },
  {
   "id": 34,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "A subagent's web fetch hits a temporary network blip. Where should the retry happen?",
   "options": [
    "In the synthesis subagent",
    "Always in the coordinator, which retries the whole subagent",
    "Inside the subagent: retry transient failures there, and pass to the coordinator only errors it cannot resolve, along with partial results",
    "Nowhere: report it to the user at once"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Recovering locally from transient errors keeps the coordinator simple, and failures that matter still get passed up."
  },
  {
   "id": 35,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "A single agent has 18 tools, and it picks the wrong tool more and more often. What is the recommended structure?",
   "options": [
    "Alphabetise the tool list",
    "Give each specialised agent a small set of tools for its role (around 4 or 5)",
    "Add five more tools to cover the edge cases",
    "Repeat the tool list in the system prompt"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Many tools make selection harder. Scoped tool sets per role improve accuracy."
  },
  {
   "id": 36,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Document types vary, and the model must call one of several extraction tools (invoice, receipt, contract). It must never reply with plain text. Which tool_choice setting fits?",
   "options": [
    "tool_choice: {\"type\": \"any\"}",
    "tool_choice: {\"type\": \"auto\"}",
    "Leave tool_choice unset and ask for JSON in the prompt",
    "tool_choice: {\"type\": \"none\"}"
   ],
   "answer": [
    "A"
   ],
   "explanation": "\"any\" forces a tool call but lets the model choose which tool. \"auto\" allows plain text replies."
  },
  {
   "id": 37,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Every document must first go through extract_metadata, before any other processing. How do you guarantee that?",
   "options": [
    "Use tool_choice \"any\"",
    "Use tool_choice \"auto\" and list extract_metadata first",
    "Force the tool with tool_choice {\"type\": \"tool\", \"name\": \"extract_metadata\"} on the first call, then handle later steps in follow-up turns",
    "Write \"start with metadata\" in the user message"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Forced tool selection guarantees that specific tool runs."
  },
  {
   "id": 38,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "With tool_choice \"auto\", what is possible?",
   "options": [
    "The model cannot see the tool definitions",
    "The model may reply with plain text and call no tool at all",
    "The model must call every tool once",
    "The model must call exactly one tool"
   ],
   "answer": [
    "B"
   ],
   "explanation": "\"auto\" lets the model decide, and that includes not calling a tool."
  },
  {
   "id": 39,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "The whole team needs the same GitHub MCP server in a repository, and one developer wants a personal experimental server. Where does each go?",
   "options": [
    "Both in ~/.claude.json",
    "Team server in ~/.claude.json; personal server in .mcp.json",
    "Both in the project's CLAUDE.md",
    "Team server: .mcp.json in the project (in version control). Personal server: user scope in ~/.claude.json"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Project scope shares configuration through the repo. User scope stays personal."
  },
  {
   "id": 40,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "The project's .mcp.json needs a GitHub token. What is the right way to handle it?",
   "options": [
    "Paste the token into CLAUDE.md",
    "Hard-code it into every developer's command line history",
    "Reference it through environment variable expansion such as ${GITHUB_TOKEN}, so the secret never goes into the repo",
    "Commit the token, because the repo is private"
   ],
   "answer": [
    "C"
   ],
   "explanation": ".mcp.json is shared through version control, so secrets must come from environment variables."
  },
  {
   "id": 41,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "The agent makes dozens of exploratory tool calls just to find out which database tables exist. What MCP feature reduces this?",
   "options": [
    "Add a tool that returns one random table",
    "Expose the schema and catalogue as MCP resources, so the agent can read what is available up front",
    "Put the schema in the tool's name",
    "Raise the agent's iteration limit"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Resources give the agent catalogue content to read, which avoids discovery by trial and error."
  },
  {
   "id": 42,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "The team wants Claude Code to work with Jira in a standard way. What should they do first?",
   "options": [
    "Copy Jira tickets into CLAUDE.md every morning",
    "Build a custom Jira MCP server from scratch straight away",
    "Check for and use an existing, well-maintained community MCP server for Jira, and build custom servers only for team-specific workflows",
    "Scrape Jira's web pages with Bash"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Standard integrations are usually already covered. Custom work should go where it adds unique value."
  },
  {
   "id": 43,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "You need to find every file that calls the function processPayment(. Which built-in tool fits best?",
   "options": [
    "Write, to create an index file",
    "Glob, to match file names",
    "Read every file one by one",
    "Grep, to search file contents for the pattern"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Grep searches content. Glob matches file paths."
  },
  {
   "id": 44,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "Edit fails because the anchor text you chose appears several times in the file. What is the recommended fallback?",
   "options": [
    "Delete the file and ask the user to recreate it",
    "Read the whole file, then Write the full updated contents (or choose a longer anchor that is unique)",
    "Run Edit repeatedly until it succeeds",
    "Switch to Glob"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Edit needs a unique anchor. When there isn't one, Read plus Write is the reliable fallback."
  },
  {
   "id": 45,
   "domain": 2,
   "domainName": "Tool Design & MCP Integration",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": true,
   "question": "Which TWO fields belong in a well-structured MCP tool error? (Choose TWO)",
   "options": [
    "A generic \"Something went wrong\"",
    "errorCategory (for example transient, validation, permission, business)",
    "The full HTML of the upstream error page",
    "The raw stack trace of the server",
    "isRetryable"
   ],
   "answer": [
    "B",
    "E"
   ],
   "explanation": "Category and retryability tell the agent how to react. Raw dumps and generic messages do not."
  },
  {
   "id": 46,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "A new team member's Claude Code does not follow the team's coding standards. The standards live in a senior developer's ~/.claude/CLAUDE.md. What is the fix?",
   "options": [
    "Put the standards in .mcp.json",
    "Email the file to every new hire",
    "Move the standards into the project's CLAUDE.md, which is in version control",
    "Ask new hires to type the standards into each session"
   ],
   "answer": [
    "C"
   ],
   "explanation": "User-level CLAUDE.md is personal and not shared. Project-level CLAUDE.md is shared through the repo."
  },
  {
   "id": 47,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "In a monorepo, each package should load only the standards relevant to it, without duplicating text. Which CLAUDE.md feature helps?",
   "options": [
    "One huge root CLAUDE.md that contains everything",
    "@import, to include specific standards files from each package's CLAUDE.md",
    "A copy of all the standards in every directory",
    "Command-line flags on every run"
   ],
   "answer": [
    "B"
   ],
   "explanation": "@import keeps CLAUDE.md modular and avoids duplication."
  },
  {
   "id": 48,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "Claude Code behaves differently in two directories, and you suspect different instruction files are loaded. What should you use to check?",
   "options": [
    "The /memory command, to see which memory files are loaded",
    "--resume",
    "/compact",
    "Glob for **/*.md"
   ],
   "answer": [
    "A"
   ],
   "explanation": "/memory shows which CLAUDE.md files are actually in effect."
  },
  {
   "id": 49,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "A developer created a /deploy-check command in ~/.claude/commands/, but teammates cannot see it. Where should it go?",
   "options": [
    ".claude/commands/ in the project repository",
    "A .mcp.json server entry",
    "The developer's ~/.claude.json",
    "The root CLAUDE.md"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Project commands in .claude/commands/ are version-controlled and shared. User commands are personal."
  },
  {
   "id": 50,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "A codebase-analysis skill produces very long output that fills the main conversation. Which skill frontmatter setting helps?",
   "options": [
    "description: short",
    "model: smallest",
    "argument-hint",
    "context: fork, so the skill runs in an isolated sub-agent context and returns only its result"
   ],
   "answer": [
    "D"
   ],
   "explanation": "context: fork keeps verbose skill work out of the main context."
  },
  {
   "id": 51,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "A \"cleanup\" skill must only read and search files, and never delete anything. Which frontmatter setting enforces that?",
   "options": [
    "A sentence in the skill body that says \"do not delete\"",
    "allowed-tools, listing only the read and search tools the skill may use",
    "argument-hint",
    "context: fork"
   ],
   "answer": [
    "B"
   ],
   "explanation": "allowed-tools limits the tools available while the skill runs."
  },
  {
   "id": 52,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "Users keep running the /migrate skill without saying the target version. What frontmatter field helps?",
   "options": [
    "context: fork",
    "argument-hint, to show which arguments the skill expects",
    "paths",
    "allowed-tools"
   ],
   "answer": [
    "B"
   ],
   "explanation": "argument-hint tells users what to pass when they invoke the skill."
  },
  {
   "id": 53,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "The team wants TypeScript strict-mode conventions always applied, and a release-notes workflow used only when someone asks for it. Where does each belong?",
   "options": [
    "Both in CLAUDE.md",
    "Both as skills",
    "Conventions as a skill; release notes in CLAUDE.md",
    "Conventions in CLAUDE.md (always on); release notes as a skill (on demand)"
   ],
   "answer": [
    "D"
   ],
   "explanation": "CLAUDE.md holds standards that always apply. Skills package workflows you call when needed."
  },
  {
   "id": 54,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "Terraform files are spread across many directories, and Terraform conventions should load only when Claude edits them. What is the most maintainable approach?",
   "options": [
    "Root CLAUDE.md text that says \"apply these to Terraform\"",
    "A CLAUDE.md file in every directory that has .tf files",
    "A .claude/rules/terraform.md file with YAML frontmatter paths: [\"**/*.tf\"]",
    "A skill the developer must remember to run"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Path-scoped rules load automatically for matching files, wherever they live."
  },
  {
   "id": 55,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "What is a key benefit of path-scoped rules in .claude/rules/?",
   "options": [
    "They run as shell scripts before each edit",
    "They load only when Claude works on matching files, which keeps irrelevant instructions out of context",
    "They override all CLAUDE.md content",
    "They are only for personal, unshared rules"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Loading rules conditionally saves context and keeps guidance relevant."
  },
  {
   "id": 56,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "You need to replace the logging library across 45 files, and there are several possible migration strategies. How should you start?",
   "options": [
    "Asking Claude to guess the best approach and commit straight away",
    "Direct execution, starting with the first file",
    "A single Edit call across all files",
    "In plan mode: explore and agree on a design before changing any files"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Large, architectural changes with several valid approaches benefit from planning first, which avoids costly rework."
  },
  {
   "id": 57,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "A stack trace points to a missing null check on one line. What is the most efficient mode?",
   "options": [
    "Spawning three subagents to investigate",
    "Plan mode with a multi-step design document",
    "Forking the session",
    "Direct execution: make the small, well-understood fix"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Small, clear changes do not need the overhead of plan mode."
  },
  {
   "id": 58,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "Exploring an unfamiliar codebase produces thousands of lines of output and drowns the main session. What helps?",
   "options": [
    "Paste the output into CLAUDE.md",
    "Use the Explore subagent to do the noisy discovery and return a short summary",
    "Turn off all tools",
    "Raise the model's max_tokens"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Delegating noisy exploration keeps the main context clean."
  },
  {
   "id": 59,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "You describe a data transformation in prose, and Claude's results are inconsistent. What is the most effective refinement?",
   "options": [
    "Split the prose into more paragraphs",
    "Repeat the prose description in capital letters",
    "Ask Claude to \"be more careful\"",
    "Give 2 or 3 concrete input and expected-output examples"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Concrete examples remove ambiguity that prose leaves open."
  },
  {
   "id": 60,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "You are adding a tricky date-parsing feature with many edge cases. Which iteration approach does the guide recommend?",
   "options": [
    "Skip the tests, because date parsing is standard",
    "Ask Claude to self-certify that it is correct",
    "Have Claude write the code, then write tests that match whatever it produced",
    "Write the tests first (covering the edge cases), then have Claude iterate against the failing tests"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Test-first gives an objective target and catches edge-case regressions."
  },
  {
   "id": 61,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": false,
   "question": "You must implement a caching strategy in a domain you know little about. What technique surfaces considerations you might miss?",
   "options": [
    "Using plan mode with no input from you",
    "Implementing immediately and fixing later",
    "Copying a cache from another project",
    "The interview pattern: have Claude ask you questions before it implements anything"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Being interviewed surfaces requirements and trade-offs you had not thought of."
  },
  {
   "id": 62,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "Your CI job must produce machine-parseable review findings that follow a fixed schema. Which invocation fits?",
   "options": [
    "claude -p with plain text output that you then parse with regex",
    "claude in interactive mode, piping in the keystrokes",
    "claude -p with --output-format json and --json-schema",
    "claude --resume with no flags"
   ],
   "answer": [
    "C"
   ],
   "explanation": "-p runs non-interactively. JSON output with a schema gives structured results you can parse."
  },
  {
   "id": 63,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "On a re-review after new commits, Claude posts the same comments it already posted. What fixes this?",
   "options": [
    "Include the prior findings in context and instruct it to report only new or still-unaddressed issues",
    "Delete the old comments before every run",
    "Lower the temperature",
    "Run the review twice and compare"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Giving the prior findings prevents duplicate feedback."
  },
  {
   "id": 64,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "Why should code generated by one Claude session be reviewed by a separate, independent instance?",
   "options": [
    "Self-review costs twice as many tokens",
    "The generating session keeps its own reasoning and tends to confirm its own choices; an independent instance catches more issues",
    "Independent instances always use a larger model",
    "The same session cannot read code it wrote"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Independent review avoids the bias of self-review."
  },
  {
   "id": 65,
   "domain": 3,
   "domainName": "Claude Code Configuration & Workflows",
   "scenario": 2,
   "scenarioName": "Code Generation with Claude Code",
   "multi": true,
   "question": "Which TWO locations are shared with the team through version control? (Choose TWO)",
   "options": [
    "~/.claude/commands/",
    "~/.claude.json",
    ".claude/commands/ in the repository",
    "The project-root CLAUDE.md",
    "~/.claude/CLAUDE.md"
   ],
   "answer": [
    "C",
    "D"
   ],
   "explanation": "Anything under your home directory is personal. Project files in the repo are shared."
  },
  {
   "id": 66,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "The review prompt says \"be conservative and only report high-confidence issues\", but false positives stay high. What works better?",
   "options": [
    "Raising the temperature",
    "Asking the model to rate its confidence and filtering above 0.9",
    "Adding \"be VERY conservative\"",
    "Explicit, categorical criteria for what to report and what to skip, with concrete examples"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Vague adjectives do not set a boundary. Categorical criteria do."
  },
  {
   "id": 67,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "One finding category (naming style) produces most of the false positives, and developers are starting to ignore all comments. What should you do right away?",
   "options": [
    "Double the number of review passes",
    "Keep it on and add a disclaimer",
    "Raise every finding's severity",
    "Temporarily turn off that category while you improve its prompt, to protect trust in the other findings"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Turning off a noisy category stops the loss of trust while you fix it."
  },
  {
   "id": 68,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "Severity ratings vary from run to run. What improves consistency?",
   "options": [
    "Let developers rerun until they like the result",
    "Define each severity level with concrete code examples of what belongs in it",
    "Use only one severity level",
    "Ask the model to \"use good judgement\""
   ],
   "answer": [
    "B"
   ],
   "explanation": "Example-anchored definitions make classification repeatable."
  },
  {
   "id": 69,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "The support agent handles ambiguous cases inconsistently (for example \"refund or replacement?\"). Which few-shot approach works best?",
   "options": [
    "2 to 4 targeted examples of ambiguous cases, each showing the reasoning for the action chosen",
    "One example with no explanation",
    "20 easy, unambiguous examples",
    "Examples only of what not to do"
   ],
   "answer": [
    "A"
   ],
   "explanation": "A few targeted examples that show reasoning teach the model how to decide."
  },
  {
   "id": 70,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Citation extraction works on documents with inline citations but fails on those with bibliography sections. What is the best fix?",
   "options": [
    "Use a bigger JSON schema",
    "Reject documents that have bibliographies",
    "Add few-shot examples that cover both structures, and cases where fields are missing",
    "Raise max_tokens"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Examples should cover the variety of document structures the system will see."
  },
  {
   "id": 71,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "You switched to tool_use with a JSON schema. Which problem does that remove, and which remains?",
   "options": [
    "Removes neither",
    "Removes semantic errors only",
    "Removed: JSON syntax errors. Remains: semantic errors, such as line items that don't add up to the total",
    "Removes both syntax and semantic errors"
   ],
   "answer": [
    "C"
   ],
   "explanation": "A schema guarantees structure, not correctness. You still need validation."
  },
  {
   "id": 72,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Some contracts have no termination date, yet the model invents one. What schema change helps most?",
   "options": [
    "Make the field required",
    "Add a default date of today",
    "Make the field nullable (optional) so the model can return null when the information is absent",
    "Remove the field"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Required fields push the model to fabricate. Nullable fields let it say \"not present\"."
  },
  {
   "id": 73,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Document categories sometimes fall outside your enum list. What pattern handles that cleanly?",
   "options": [
    "Add \"other\" with a companion detail string, and \"unclear\" for ambiguous cases",
    "Add 200 more enum values",
    "Drop documents that don't fit",
    "Force the closest enum value"
   ],
   "answer": [
    "A"
   ],
   "explanation": "\"other\" plus a detail field, and \"unclear\", preserve information without forcing a wrong category."
  },
  {
   "id": 74,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Validation finds that the extracted invoice date is in the wrong format. What retry approach works best?",
   "options": [
    "Ask the model to \"try harder\"",
    "Fix the date manually forever",
    "Retry with the original document, the failed extraction and the specific validation error",
    "Retry the same request without changes"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Specific error feedback gives the model what it needs to correct the output."
  },
  {
   "id": 75,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "The extraction keeps failing for a field that is only in a separate attachment you never sent. What should you expect from more retries?",
   "options": [
    "A stricter schema will make the model find it",
    "Three retries will usually fix it",
    "A higher temperature will eventually find it",
    "They won't help: retries cannot recover information that is not in the source"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Retries fix format and reasoning errors, not missing input."
  },
  {
   "id": 76,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "How can you catch invoices whose stated total does not match their line items?",
   "options": [
    "Extract only the total",
    "Ask the model whether the invoice looks right",
    "Trust the stated total",
    "Extract both a calculated_total (the sum of the items) and the stated_total, and flag any difference"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Extracting both values makes inconsistencies detectable in code."
  },
  {
   "id": 77,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "You want to learn why developers dismiss certain review findings. What schema addition helps?",
   "options": [
    "Removing all metadata",
    "A free-text mood field",
    "A random ID only",
    "A detected_pattern field that records which code construct triggered each finding"
   ],
   "answer": [
    "D"
   ],
   "explanation": "detected_pattern lets you analyse which patterns cause dismissals."
  },
  {
   "id": 78,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "Should a blocking pre-merge check and a nightly tech-debt report both move to the Message Batches API to save money?",
   "options": [
    "Only the nightly report: batches can take up to 24 hours with no latency guarantee, so they don't suit blocking checks",
    "Only the pre-merge check",
    "Both, because the 50% saving is worth it",
    "Neither, because batches cost more"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Batch processing saves 50% but has no latency SLA, so it fits only work that is not time-sensitive."
  },
  {
   "id": 79,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "In a batch of 10,000 documents, 120 failed because the documents were too long. What is the best recovery?",
   "options": [
    "Ignore the failures",
    "Use custom_id to identify the failures, then resubmit only those 120, split into chunks",
    "Resubmit all 10,000",
    "Process the 120 synchronously without changes"
   ],
   "answer": [
    "B"
   ],
   "explanation": "custom_id links results to requests, so you can resubmit only the failed items, fixed."
  },
  {
   "id": 80,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Which workflow is NOT suitable for the Message Batches API?",
   "options": [
    "An agent that needs several rounds of tool calls inside one request",
    "A weekly extraction over archived contracts",
    "Overnight classification of 50,000 support tickets",
    "Generating test descriptions for a backlog"
   ],
   "answer": [
    "A"
   ],
   "explanation": "A batch request can't execute tools between turns, so multi-turn tool use is out."
  },
  {
   "id": 81,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Extraction results must be ready within 30 hours of a document arriving, and batch processing can take up to 24 hours. How often should you submit batches?",
   "options": [
    "Once a week",
    "Only when 100,000 documents have built up",
    "At least every 6 hours, so that waiting time plus up to 24 hours of processing stays within 30",
    "Once a day"
   ],
   "answer": [
    "C"
   ],
   "explanation": "The worst case is waiting time plus 24 hours. A 6-hour window keeps it at 30 hours or under."
  },
  {
   "id": 82,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "Before submitting 200,000 documents as a batch, what should you do first?",
   "options": [
    "Add more fields to the schema",
    "Submit everything and fix the failures afterwards",
    "Submit one document only",
    "Refine the prompt on a representative sample until first-pass success is high"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Checking on a sample first saves money and avoids mass resubmissions."
  },
  {
   "id": 83,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "In a verification pass, how can model self-reported confidence be used appropriately?",
   "options": [
    "To decide whether to escalate a customer",
    "As the final pass/fail decision with no calibration",
    "It should never be recorded",
    "To route low-confidence findings to human review, once it has been calibrated against labelled data"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Confidence is useful for routing only after calibration, never as an unchecked final decision."
  },
  {
   "id": 84,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 5,
   "scenarioName": "Claude Code for CI/CD",
   "multi": false,
   "question": "A 14-file pull request gets inconsistent comments from one review pass. What is the best restructuring?",
   "options": [
    "Review each file in its own pass, then run a separate pass for cross-file integration issues",
    "Review only the five largest files",
    "Use a model with a larger context window for the same single pass",
    "Run the single pass three times and take a majority vote"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Focused passes avoid attention dilution, and the integration pass catches cross-file issues."
  },
  {
   "id": 85,
   "domain": 4,
   "domainName": "Prompt Engineering & Structured Output",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": true,
   "question": "Which TWO problems are NOT prevented by schema-enforced tool_use? (Choose TWO)",
   "options": [
    "Text before the JSON that breaks parsing",
    "Line items that don't add up to the total",
    "Malformed JSON that can't be parsed",
    "Missing closing braces",
    "A value placed in the wrong field (for example the due date in invoice_date)"
   ],
   "answer": [
    "B",
    "E"
   ],
   "explanation": "The schema enforces structure. Semantic and placement errors need separate validation."
  },
  {
   "id": 86,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "In long support conversations, summarisation keeps losing exact refund amounts and order dates. What is the best fix?",
   "options": [
    "Keep a persistent \"case facts\" block (amounts, dates, order IDs, statuses) outside the summarised history",
    "Ask the customer to repeat the details",
    "Summarise more often",
    "Increase the summary length to 5,000 words"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Critical exact values should not go through lossy summarisation."
  },
  {
   "id": 87,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "lookup_order returns 40 fields, but the agent needs five, and context fills up fast. What helps?",
   "options": [
    "Use a model with a larger context window and change nothing else",
    "Call the tool less often and guess the values",
    "Store the results in the system prompt",
    "Trim tool results to the relevant fields before adding them to the conversation"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Trimming verbose output keeps the context focused and lasting."
  },
  {
   "id": 88,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Key findings buried in the middle of a long synthesis input are often missed. What mitigates this?",
   "options": [
    "Put a summary of key findings at the start, and organise the details under clear section headers",
    "Repeat the full input twice",
    "Put the key findings in the middle so they are surrounded by context",
    "Remove all section headers"
   ],
   "answer": [
    "A"
   ],
   "explanation": "This counters the \"lost in the middle\" effect."
  },
  {
   "id": 89,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "The customer's first message is \"I want to talk to a human.\" What should the agent do?",
   "options": [
    "Ask why they want a human, three times",
    "Escalate promptly, honouring the explicit request, with a structured handoff",
    "Investigate fully first, to try to resolve it",
    "Ignore it, because the agent can probably help"
   ],
   "answer": [
    "B"
   ],
   "explanation": "An explicit request for a human is a clear trigger for escalation."
  },
  {
   "id": 90,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "A frustrated customer has a simple, policy-covered address change. What is the best response?",
   "options": [
    "Acknowledge the frustration and resolve the issue directly, offering escalation if they still ask for it",
    "Escalate at once, because the customer is upset",
    "Ignore the frustration and process the change silently",
    "Ask them to calm down first"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Sentiment alone is not a reason to escalate. Solve simple problems and stay empathetic."
  },
  {
   "id": 91,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "A customer asks for price matching against a competitor, and the policy says nothing about it. What should the agent do?",
   "options": [
    "Approve it, because customer satisfaction matters",
    "Deny it, because it isn't in the policy",
    "Invent a reasonable policy",
    "Escalate, because this is a policy gap the agent shouldn't fill on its own"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Gaps in policy call for human judgement."
  },
  {
   "id": 92,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 1,
   "scenarioName": "Customer Support Resolution Agent",
   "multi": false,
   "question": "get_customer returns three accounts that match \"J. Smith\". What should the agent do?",
   "options": [
    "Pick the most recent account",
    "Process the request on all three accounts",
    "Ask for another identifier (such as email or order number) to tell them apart",
    "Pick the account with the most orders"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Choosing with a heuristic risks acting on the wrong account."
  },
  {
   "id": 93,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "The web search subagent times out, but returns status \"success\" with empty results. Why is that a problem?",
   "options": [
    "It hides a failure: the coordinator will treat it as \"nothing found\" and may draw false conclusions",
    "It wastes tokens",
    "It forces the coordinator to retry forever",
    "It isn't a problem, because empty results are safe"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Silent suppression mixes up access failures and real empty results."
  },
  {
   "id": 94,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "What should a failing subagent return to the coordinator?",
   "options": [
    "Nothing; it should stop the whole workflow",
    "A success status, so the pipeline continues",
    "Structured context: the failure type, the query attempted, any partial results and possible alternatives",
    "A generic \"failed\" status"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Rich error context lets the coordinator decide whether to retry, re-route or continue."
  },
  {
   "id": 95,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "A multi-hour codebase investigation keeps losing earlier findings as the context fills up. What helps preserve them?",
   "options": [
    "Restart every 10 minutes without notes",
    "Rely on the model to remember everything",
    "Write key findings to scratchpad files the agent can re-read later",
    "Turn off all tool output"
   ],
   "answer": [
    "C"
   ],
   "explanation": "External scratchpads keep findings beyond the context window."
  },
  {
   "id": 96,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "A multi-agent job crashes halfway. How can it resume without redoing completed work?",
   "options": [
    "Each agent saves its state to a manifest, and the coordinator loads the manifest when it resumes",
    "Restart the whole job",
    "Rely on the session history only",
    "Ask the user what was done"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Manifests make the progress of long jobs recoverable."
  },
  {
   "id": 97,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 4,
   "scenarioName": "Developer Productivity with Claude",
   "multi": false,
   "question": "In Claude Code, the context is filling up with verbose output from earlier discovery work. What built-in command helps?",
   "options": [
    "/memory",
    "--json-schema",
    "/compact, to summarise the history and free up context",
    "/review"
   ],
   "answer": [
    "C"
   ],
   "explanation": "/compact condenses the conversation so work can continue."
  },
  {
   "id": 98,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "The extraction system reports 97% overall accuracy, and you plan to reduce human review. What should you check first?",
   "options": [
    "Nothing, because 97% is high",
    "Accuracy by document type and by field, because a weak segment (for example handwritten invoices) can hide behind the overall number",
    "Only the average confidence score",
    "Only the total processing time"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Overall metrics can hide segments that perform poorly."
  },
  {
   "id": 99,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 6,
   "scenarioName": "Structured Data Extraction",
   "multi": false,
   "question": "After you reduce human review, how should you keep measuring the error rate on high-confidence extractions?",
   "options": [
    "Check only items users complain about",
    "Check only low-confidence outputs",
    "Stop checking once confidence is high",
    "Stratified random sampling of high-confidence outputs for human checking"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Sampling high-confidence output catches new errors the confidence score misses."
  },
  {
   "id": 100,
   "domain": 5,
   "domainName": "Context Management & Reliability",
   "scenario": 3,
   "scenarioName": "Multi-Agent Research System",
   "multi": false,
   "question": "Two credible sources report different market-size figures. How should the report handle this?",
   "options": [
    "Average the two",
    "Show both figures with source attribution (and publication dates), and note the conflict",
    "Pick the bigger number",
    "Leave the statistic out without comment"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Keeping the provenance of conflicting figures lets readers judge for themselves."
  }
 ]
};
