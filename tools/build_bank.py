# Builds questions.json for the CCAR-F practice site.
# Each entry: (domain, scenario, question, [correct...], [wrong...], explanation)
# Options are shuffled with a fixed seed so answer positions vary.
import json, random, datetime

S = {1: "Customer Support Resolution Agent", 2: "Code Generation with Claude Code",
     3: "Multi-Agent Research System", 4: "Developer Productivity with Claude",
     5: "Claude Code for CI/CD", 6: "Structured Data Extraction"}
D = {1: "Agentic Architecture & Orchestration", 2: "Tool Design & MCP Integration",
     3: "Claude Code Configuration & Workflows", 4: "Prompt Engineering & Structured Output",
     5: "Context Management & Reliability"}

Q = []
def q(d, s, text, right, wrong, expl):
    Q.append((d, s, text, right, wrong, expl))

# ---------------- Domain 1: Agentic Architecture & Orchestration (27) ----------------
q(1,1,"Your support agent built on the Claude API runs a loop that calls the model, executes any requested tools and calls the model again. What condition should keep the loop going?",
  ["Keep looping while the response's stop_reason is \"tool_use\"; stop when it is \"end_turn\""],
  ["Keep looping until the assistant's text contains the word \"DONE\"","Always run exactly five iterations, then return the last text block","Stop as soon as the response contains any text block"],
  "stop_reason is the model's structured signal. \"tool_use\" means it wants a tool result back; \"end_turn\" means it has finished. Reading the text for a keyword, or using a fixed count, are anti-patterns.")
q(1,4,"A developer's agent sometimes stops halfway through a task. The loop ends whenever the response includes a text block. Responses often contain a short explanation and a tool_use block. What is the best fix?",
  ["End the loop based on stop_reason, not on whether a text block is present"],
  ["Raise max_tokens so the model writes less text","Tell the model in the system prompt never to write text before calling tools","Add an iteration cap of 20 so the loop runs longer"],
  "A response can hold text and tool_use blocks together. Only stop_reason says whether the model is waiting for a tool result.")
q(1,1,"After your code runs a tool that Claude asked for, how should the result go back to the model?",
  ["Append the assistant message that holds the tool_use block, then a user message with a tool_result block that references the same tool_use_id"],
  ["Start a fresh conversation that contains only the tool output","Put the tool output into the system prompt and resend the last user message","Replace the assistant's tool_use message with the tool output"],
  "The conversation history must keep the tool_use request and the matching tool_result, linked by id, so the model can reason over what happened.")
q(1,6,"During a long extraction run, a response comes back with stop_reason \"max_tokens\". How should the loop treat it?",
  ["As incomplete output: raise the token limit or continue the generation, and never treat it as a finished answer"],
  ["As equivalent to end_turn, because the model has stopped generating","As a request for a tool call, and run the last tool again","As a fatal error, and end the whole workflow"],
  "max_tokens means the output was cut off. Treating it as completion passes truncated data downstream.")
q(1,3,"In the hub-and-spoke research system, why should subagents send all their findings through the coordinator instead of messaging each other directly?",
  ["The coordinator gets one place for observability, consistent error handling and control over what information flows where"],
  ["Subagents cannot produce text that other agents can read","Direct messaging between subagents always costs more tokens","The Agent SDK only lets the coordinator call tools"],
  "Routing everything through the coordinator keeps information flow and error handling in one place you can observe.")
q(1,3,"The synthesis subagent writes a well-organised report, but it has no source URLs, although the search subagent found them. What is the most likely root cause?",
  ["The coordinator did not include the search results and their source metadata in the synthesis subagent's prompt"],
  ["The synthesis subagent's model is too small to keep URLs","Subagents automatically inherit the coordinator's history, so the URLs were overwritten","The web search tool removes URLs from its results"],
  "Subagents have isolated context and do not inherit the coordinator's history. Anything they need, including citation metadata, must be passed explicitly.")
q(1,3,"Your coordinator agent never spawns subagents. Its configuration has allowedTools: [\"WebSearch\", \"Read\"]. What should you change?",
  ["Add \"Task\" to allowedTools so the coordinator can call the Task tool to spawn subagents"],
  ["Give the coordinator a higher temperature so it explores delegation","Add a system prompt line that says \"you may delegate\"","Move the subagent definitions into CLAUDE.md"],
  "Subagents are invoked through the Task tool. If Task is not allowed, the coordinator cannot delegate however it is prompted.")
q(1,3,"Four independent research subtopics each need their own subagent. How do you get them to run in parallel?",
  ["Have the coordinator emit several Task tool calls in a single response"],
  ["Spawn one subagent per turn across four coordinator turns","Give one subagent all four subtopics in a single prompt","Start four separate processes from a Bash tool call"],
  "Several Task calls in one response run concurrently. Spreading them across turns makes them run one after another.")
q(1,3,"Asked to research \"the impact of remote work on cities\", the system produces a report that covers only housing prices. Each subagent did its assigned work correctly. What is the root cause?",
  ["The coordinator's task decomposition was too narrow and missed transport, retail, tax base and other angles"],
  ["The web search subagent returned too few results","The synthesis subagent dropped findings it did not like","The report generator truncated the output"],
  "When every subagent did its job and coverage is still narrow, the gap comes from how the coordinator split the topic.")
q(1,3,"Which subagent prompt style best fits the exam guide's advice for delegation?",
  ["State the goal, the scope and the quality criteria for the result, and let the subagent decide the steps"],
  ["Give an exact 12-step procedure the subagent must follow in order","Pass the coordinator's whole conversation history and nothing else","Give only a one-word topic so the subagent is not biased"],
  "Goals and quality criteria let a subagent adapt. Rigid step lists break when the real data does not match what you expected.")
q(1,3,"How should the search subagent pass its findings so that the synthesis subagent can cite them accurately?",
  ["As structured records that keep the content apart from metadata such as source URL, document name and page number"],
  ["As one merged paragraph of prose with the sources mentioned somewhere in it","As raw HTML of every page it visited","As a list of URLs only, which synthesis then re-fetches"],
  "Keeping content and metadata apart keeps attribution intact through the handoff.")
q(1,1,"Logs show that the support agent sometimes calls process_refund before it has confirmed that the customer owns the order. What is the most reliable fix?",
  ["Add a programmatic prerequisite that blocks process_refund until get_customer has returned a verified customer ID that matches the order"],
  ["Add \"always verify the customer first\" in bold to the system prompt","Add three few-shot examples that show verification before refunds","Move process_refund later in the tool list"],
  "For steps that touch money or compliance, code-enforced ordering is deterministic. Prompt and few-shot fixes only make the right behaviour more likely.")
q(1,1,"The agent has to escalate a complex case to a human, who cannot see the chat transcript. What should the handoff contain?",
  ["A structured summary: customer ID, issue, root cause found, actions already taken, amounts involved and a recommended next step"],
  ["The full raw transcript pasted into the ticket","A one-line note saying \"customer needs help\"","Only the customer's last message"],
  "A structured handoff lets the human act straight away without redoing the investigation.")
q(1,1,"Different MCP tools return timestamps as Unix epoch, ISO 8601 and \"MM/DD/YY\", and the agent misreads the order of events. What is the best fix?",
  ["A PostToolUse hook that converts every timestamp to one format before the model sees the result"],
  ["A system prompt that explains all three formats","Asking the model to convert the timestamps itself before reasoning","Removing timestamps from the tool outputs"],
  "PostToolUse hooks deterministically normalise tool output, which removes the ambiguity at its source.")
q(1,1,"Policy says refunds over $500 must go to a human. Sometimes the agent processes larger refunds anyway. Which approach guarantees the policy is followed?",
  ["A hook that intercepts process_refund calls over $500, blocks them and redirects the case to escalate_to_human"],
  ["A firmer system prompt rule with the $500 limit","Few-shot examples of escalating large refunds","A nightly audit that reverses refunds over $500"],
  "Interception hooks enforce the rule before the action runs. Prompts are probabilistic and audits act only after the harm is done.")
q(1,1,"Which TWO mechanisms give deterministic guarantees rather than probabilistic ones? (Choose TWO)",
  ["A hook that blocks a tool call that breaks policy","A programmatic prerequisite check in the tool-execution code"],
  ["A capitalised \"NEVER\" instruction in the system prompt","Few-shot examples that show the required order","Setting temperature to 0"],
  "Code that runs outside the model (hooks and prerequisite gates) is deterministic. Instructions, examples and sampling settings only shift probabilities.")
q(1,5,"Every pull request needs the same review: security, then performance, then style, then a summary. Which decomposition fits best?",
  ["Prompt chaining: a fixed sequence of focused steps, each passing its output to the next"],
  ["Fully adaptive decomposition, where the agent decides the steps fresh for every PR","A single prompt that asks for all four aspects at once","A coordinator that spawns a random number of subagents"],
  "Predictable, repeatable work suits a fixed prompt chain. Adaptive decomposition is for open-ended work.")
q(1,4,"An engineer asks the agent to \"add meaningful test coverage to this legacy codebase\". Which decomposition fits best?",
  ["Adaptive decomposition: map the structure first, find high-impact untested areas, then plan and adjust as new findings appear"],
  ["A fixed chain that writes one test per file in alphabetical order","Writing every test in one pass before reading any code","Asking the user for a full list of test cases up front"],
  "Open-ended investigation needs a plan that changes as the agent learns what the code actually does.")
q(1,2,"Yesterday you ran a long Claude Code investigation named \"auth-refactor\". Today you want to carry on with its context. What do you use?",
  ["claude --resume with that session, to pick up the named session"],
  ["Start a new session and paste in yesterday's terminal output","Run /compact in a new session","Run /memory and select yesterday's session"],
  "--resume restores a previous session and its conversation context.")
q(1,4,"From one shared analysis, you want to try two different refactoring approaches without them affecting each other. What is the right tool?",
  ["fork_session, to branch two independent sessions from the shared baseline"],
  ["Run both approaches one after the other in the same session","Use --resume twice on the same session at the same time","Create two CLAUDE.md files"],
  "Forking keeps the shared context and isolates each branch's exploration.")
q(1,2,"You resume a session, but meanwhile a teammate has changed three files the agent analysed earlier. What should you do?",
  ["Tell the resumed session exactly which files changed so it re-analyses those files"],
  ["Nothing, because resumed sessions detect file changes automatically","Delete the session and start again with no context","Run the same prompt again and hope it notices"],
  "The resumed context holds old tool results. Naming the changed files lets the agent refresh only what is stale.")
q(1,4,"After a week of heavy changes, most of the tool results in a saved session are out of date. What is the most reliable way to continue?",
  ["Start a new session and seed it with a structured summary of the key decisions and findings"],
  ["Resume the old session and trust its earlier tool results","Fork the old session so both copies are stale","Paste the full old transcript into the new session"],
  "When most of the context is stale, a fresh session with a clean summary avoids reasoning from outdated observations.")
q(1,3,"The coordinator reviews the synthesis draft and finds that a subtopic has thin coverage. What pattern should it follow?",
  ["Iterative refinement: send targeted follow-up searches for the gap, re-synthesise, and repeat until coverage is enough"],
  ["Publish the draft and note the gap as future work","Ask synthesis to fill the gap from its own background knowledge","Restart the whole research pipeline from scratch"],
  "Evaluate, re-delegate to fill the gap, then re-synthesise. This closes gaps without redoing work that was already good.")
q(1,3,"A user asks a simple factual question, and the coordinator still runs search, document analysis, synthesis and report generation. What improves this?",
  ["Choose subagents dynamically according to how complex the query is, instead of always running the full pipeline"],
  ["Run all four subagents in parallel to cut latency","Remove the coordinator and always use one agent","Cache every report forever"],
  "The coordinator should invoke only the subagents a request actually needs.")
q(1,4,"Which of these is an anti-pattern for ending an agentic loop?",
  ["Parsing the assistant's text for phrases like \"I'm finished\" and ending the loop on them"],
  ["Ending the loop when stop_reason is \"end_turn\"","Passing tool results back with matching tool_use_id values","Keeping a safety limit while still relying on stop_reason as the main signal"],
  "Natural-language cues are unreliable completion signals. stop_reason is the structured one.")
q(1,4,"With the Agent SDK, you want a \"code-explorer\" subagent that can only use read-only tools. Where do you define that?",
  ["In an AgentDefinition, with its description, its system prompt and a restricted tools list"],
  ["In the coordinator's system prompt, as the sentence \"explorer must not write\"","In ~/.claude.json, under MCP servers","In the main CLAUDE.md file"],
  "AgentDefinition sets a subagent's identity, prompt and allowed tools in configuration.")
q(1,1,"One customer message asks for a refund, an address change and an explanation of a duplicate charge. What is the best approach?",
  ["Split it into separate items, investigate each one using the shared customer context, then reply with one combined resolution"],
  ["Handle only the first request and ask the customer to send the others separately","Escalate at once, because there are several issues","Answer all three from memory without calling any tools"],
  "Splitting a multi-concern request into items, then combining the answers, resolves everything on first contact.")

# ---------------- Domain 2: Tool Design & MCP Integration (18) ----------------
q(2,3,"The agent keeps calling analyze_document when it should call extract_citations. Both tool descriptions are one line long. What is the best first step?",
  ["Expand both descriptions with each tool's purpose, input format, an example and when to use it rather than the other tool"],
  ["Add a routing classifier in front of the agent","Merge both tools into one generic tool","Raise the temperature so the model tries both"],
  "The model chooses tools from their descriptions. Clear, differentiated descriptions fix misrouting at its root and cost little.")
q(2,6,"A generic tool, process_document, is used for extraction, summaries and claim checks, and the model often uses it wrongly. What redesign helps most?",
  ["Split it into focused tools such as extract_data_points, summarize_content and verify_claim_against_source"],
  ["Add a \"mode\" string parameter and describe the modes in the system prompt","Keep it as it is and add more few-shot examples","Rename it to do_everything so its purpose is clear"],
  "Tools with one clear purpose each are easier for the model to select correctly than one overloaded tool.")
q(2,1,"The system prompt says \"Always check order history first.\" Now the agent calls lookup_order even for password-reset requests. What should you check first?",
  ["The system prompt wording: the keyword-like instruction is pulling tool selection toward lookup_order"],
  ["Whether the MCP server is down","Whether lookup_order's schema has too many fields","Whether the model needs fine-tuning"],
  "Absolute instructions in the system prompt can override good tool descriptions and cause misrouting.")
q(2,1,"An MCP tool returns only \"Operation failed\" for every error, and the agent keeps retrying invalid account numbers. What should the tool return?",
  ["isError: true, plus an errorCategory (such as validation), isRetryable: false and a clear description of what was wrong"],
  ["An HTTP 500 page","An empty success response, so the agent moves on","The full server stack trace"],
  "Structured error metadata tells the agent whether a retry can help and what to fix.")
q(2,3,"A search tool finds zero matches for a valid query. Another call times out. How should the tool report each case?",
  ["Zero matches as a successful result with empty results; the timeout as isError with a transient, retryable category"],
  ["Both as errors, so the agent retries both","Both as empty successes, so the workflow keeps moving","The timeout as an empty success and the zero matches as an error"],
  "An empty result is valid information. An access failure is not. Mixing them up leads to wrong conclusions.")
q(2,1,"A refund request breaks policy (it is past the 90-day window). How should process_refund respond?",
  ["isError with a business category, isRetryable: false and a message the agent can explain to the customer"],
  ["A transient error, so the agent keeps retrying","Silently process a partial refund","A permission error that asks for admin credentials"],
  "Business-rule violations cannot be fixed by retrying. A clear, non-retryable explanation lets the agent communicate correctly.")
q(2,3,"A subagent's web fetch hits a temporary network blip. Where should the retry happen?",
  ["Inside the subagent: retry transient failures there, and pass to the coordinator only errors it cannot resolve, along with partial results"],
  ["Always in the coordinator, which retries the whole subagent","Nowhere: report it to the user at once","In the synthesis subagent"],
  "Recovering locally from transient errors keeps the coordinator simple, and failures that matter still get passed up.")
q(2,4,"A single agent has 18 tools, and it picks the wrong tool more and more often. What is the recommended structure?",
  ["Give each specialised agent a small set of tools for its role (around 4 or 5)"],
  ["Add five more tools to cover the edge cases","Alphabetise the tool list","Repeat the tool list in the system prompt"],
  "Many tools make selection harder. Scoped tool sets per role improve accuracy.")
q(2,6,"Document types vary, and the model must call one of several extraction tools (invoice, receipt, contract). It must never reply with plain text. Which tool_choice setting fits?",
  ["tool_choice: {\"type\": \"any\"}"],
  ["tool_choice: {\"type\": \"auto\"}","tool_choice: {\"type\": \"none\"}","Leave tool_choice unset and ask for JSON in the prompt"],
  "\"any\" forces a tool call but lets the model choose which tool. \"auto\" allows plain text replies.")
q(2,6,"Every document must first go through extract_metadata, before any other processing. How do you guarantee that?",
  ["Force the tool with tool_choice {\"type\": \"tool\", \"name\": \"extract_metadata\"} on the first call, then handle later steps in follow-up turns"],
  ["Use tool_choice \"auto\" and list extract_metadata first","Write \"start with metadata\" in the user message","Use tool_choice \"any\""],
  "Forced tool selection guarantees that specific tool runs.")
q(2,4,"With tool_choice \"auto\", what is possible?",
  ["The model may reply with plain text and call no tool at all"],
  ["The model must call exactly one tool","The model must call every tool once","The model cannot see the tool definitions"],
  "\"auto\" lets the model decide, and that includes not calling a tool.")
q(2,4,"The whole team needs the same GitHub MCP server in a repository, and one developer wants a personal experimental server. Where does each go?",
  ["Team server: .mcp.json in the project (in version control). Personal server: user scope in ~/.claude.json"],
  ["Both in ~/.claude.json","Both in the project's CLAUDE.md","Team server in ~/.claude.json; personal server in .mcp.json"],
  "Project scope shares configuration through the repo. User scope stays personal.")
q(2,4,"The project's .mcp.json needs a GitHub token. What is the right way to handle it?",
  ["Reference it through environment variable expansion such as ${GITHUB_TOKEN}, so the secret never goes into the repo"],
  ["Commit the token, because the repo is private","Paste the token into CLAUDE.md","Hard-code it into every developer's command line history"],
  ".mcp.json is shared through version control, so secrets must come from environment variables.")
q(2,4,"The agent makes dozens of exploratory tool calls just to find out which database tables exist. What MCP feature reduces this?",
  ["Expose the schema and catalogue as MCP resources, so the agent can read what is available up front"],
  ["Add a tool that returns one random table","Raise the agent's iteration limit","Put the schema in the tool's name"],
  "Resources give the agent catalogue content to read, which avoids discovery by trial and error.")
q(2,4,"The team wants Claude Code to work with Jira in a standard way. What should they do first?",
  ["Check for and use an existing, well-maintained community MCP server for Jira, and build custom servers only for team-specific workflows"],
  ["Build a custom Jira MCP server from scratch straight away","Scrape Jira's web pages with Bash","Copy Jira tickets into CLAUDE.md every morning"],
  "Standard integrations are usually already covered. Custom work should go where it adds unique value.")
q(2,4,"You need to find every file that calls the function processPayment(. Which built-in tool fits best?",
  ["Grep, to search file contents for the pattern"],
  ["Glob, to match file names","Read every file one by one","Write, to create an index file"],
  "Grep searches content. Glob matches file paths.")
q(2,2,"Edit fails because the anchor text you chose appears several times in the file. What is the recommended fallback?",
  ["Read the whole file, then Write the full updated contents (or choose a longer anchor that is unique)"],
  ["Run Edit repeatedly until it succeeds","Delete the file and ask the user to recreate it","Switch to Glob"],
  "Edit needs a unique anchor. When there isn't one, Read plus Write is the reliable fallback.")
q(2,1,"Which TWO fields belong in a well-structured MCP tool error? (Choose TWO)",
  ["errorCategory (for example transient, validation, permission, business)","isRetryable"],
  ["The raw stack trace of the server","A generic \"Something went wrong\"","The full HTML of the upstream error page"],
  "Category and retryability tell the agent how to react. Raw dumps and generic messages do not.")

# ---------------- Domain 3: Claude Code Configuration & Workflows (20) ----------------
q(3,2,"A new team member's Claude Code does not follow the team's coding standards. The standards live in a senior developer's ~/.claude/CLAUDE.md. What is the fix?",
  ["Move the standards into the project's CLAUDE.md, which is in version control"],
  ["Email the file to every new hire","Ask new hires to type the standards into each session","Put the standards in .mcp.json"],
  "User-level CLAUDE.md is personal and not shared. Project-level CLAUDE.md is shared through the repo.")
q(3,2,"In a monorepo, each package should load only the standards relevant to it, without duplicating text. Which CLAUDE.md feature helps?",
  ["@import, to include specific standards files from each package's CLAUDE.md"],
  ["One huge root CLAUDE.md that contains everything","A copy of all the standards in every directory","Command-line flags on every run"],
  "@import keeps CLAUDE.md modular and avoids duplication.")
q(3,2,"Claude Code behaves differently in two directories, and you suspect different instruction files are loaded. What should you use to check?",
  ["The /memory command, to see which memory files are loaded"],
  ["/compact","--resume","Glob for **/*.md"],
  "/memory shows which CLAUDE.md files are actually in effect.")
q(3,2,"A developer created a /deploy-check command in ~/.claude/commands/, but teammates cannot see it. Where should it go?",
  [".claude/commands/ in the project repository"],
  ["The developer's ~/.claude.json","The root CLAUDE.md","A .mcp.json server entry"],
  "Project commands in .claude/commands/ are version-controlled and shared. User commands are personal.")
q(3,4,"A codebase-analysis skill produces very long output that fills the main conversation. Which skill frontmatter setting helps?",
  ["context: fork, so the skill runs in an isolated sub-agent context and returns only its result"],
  ["argument-hint","model: smallest","description: short"],
  "context: fork keeps verbose skill work out of the main context.")
q(3,2,"A \"cleanup\" skill must only read and search files, and never delete anything. Which frontmatter setting enforces that?",
  ["allowed-tools, listing only the read and search tools the skill may use"],
  ["context: fork","argument-hint","A sentence in the skill body that says \"do not delete\""],
  "allowed-tools limits the tools available while the skill runs.")
q(3,2,"Users keep running the /migrate skill without saying the target version. What frontmatter field helps?",
  ["argument-hint, to show which arguments the skill expects"],
  ["allowed-tools","context: fork","paths"],
  "argument-hint tells users what to pass when they invoke the skill.")
q(3,2,"The team wants TypeScript strict-mode conventions always applied, and a release-notes workflow used only when someone asks for it. Where does each belong?",
  ["Conventions in CLAUDE.md (always on); release notes as a skill (on demand)"],
  ["Both as skills","Both in CLAUDE.md","Conventions as a skill; release notes in CLAUDE.md"],
  "CLAUDE.md holds standards that always apply. Skills package workflows you call when needed.")
q(3,2,"Terraform files are spread across many directories, and Terraform conventions should load only when Claude edits them. What is the most maintainable approach?",
  ["A .claude/rules/terraform.md file with YAML frontmatter paths: [\"**/*.tf\"]"],
  ["A CLAUDE.md file in every directory that has .tf files","A skill the developer must remember to run","Root CLAUDE.md text that says \"apply these to Terraform\""],
  "Path-scoped rules load automatically for matching files, wherever they live.")
q(3,2,"What is a key benefit of path-scoped rules in .claude/rules/?",
  ["They load only when Claude works on matching files, which keeps irrelevant instructions out of context"],
  ["They override all CLAUDE.md content","They are only for personal, unshared rules","They run as shell scripts before each edit"],
  "Loading rules conditionally saves context and keeps guidance relevant.")
q(3,2,"You need to replace the logging library across 45 files, and there are several possible migration strategies. How should you start?",
  ["In plan mode: explore and agree on a design before changing any files"],
  ["Direct execution, starting with the first file","A single Edit call across all files","Asking Claude to guess the best approach and commit straight away"],
  "Large, architectural changes with several valid approaches benefit from planning first, which avoids costly rework.")
q(3,2,"A stack trace points to a missing null check on one line. What is the most efficient mode?",
  ["Direct execution: make the small, well-understood fix"],
  ["Plan mode with a multi-step design document","Spawning three subagents to investigate","Forking the session"],
  "Small, clear changes do not need the overhead of plan mode.")
q(3,4,"Exploring an unfamiliar codebase produces thousands of lines of output and drowns the main session. What helps?",
  ["Use the Explore subagent to do the noisy discovery and return a short summary"],
  ["Turn off all tools","Raise the model's max_tokens","Paste the output into CLAUDE.md"],
  "Delegating noisy exploration keeps the main context clean.")
q(3,2,"You describe a data transformation in prose, and Claude's results are inconsistent. What is the most effective refinement?",
  ["Give 2 or 3 concrete input and expected-output examples"],
  ["Repeat the prose description in capital letters","Ask Claude to \"be more careful\"","Split the prose into more paragraphs"],
  "Concrete examples remove ambiguity that prose leaves open.")
q(3,2,"You are adding a tricky date-parsing feature with many edge cases. Which iteration approach does the guide recommend?",
  ["Write the tests first (covering the edge cases), then have Claude iterate against the failing tests"],
  ["Have Claude write the code, then write tests that match whatever it produced","Skip the tests, because date parsing is standard","Ask Claude to self-certify that it is correct"],
  "Test-first gives an objective target and catches edge-case regressions.")
q(3,2,"You must implement a caching strategy in a domain you know little about. What technique surfaces considerations you might miss?",
  ["The interview pattern: have Claude ask you questions before it implements anything"],
  ["Implementing immediately and fixing later","Copying a cache from another project","Using plan mode with no input from you"],
  "Being interviewed surfaces requirements and trade-offs you had not thought of.")
q(3,5,"Your CI job must produce machine-parseable review findings that follow a fixed schema. Which invocation fits?",
  ["claude -p with --output-format json and --json-schema"],
  ["claude in interactive mode, piping in the keystrokes","claude --resume with no flags","claude -p with plain text output that you then parse with regex"],
  "-p runs non-interactively. JSON output with a schema gives structured results you can parse.")
q(3,5,"On a re-review after new commits, Claude posts the same comments it already posted. What fixes this?",
  ["Include the prior findings in context and instruct it to report only new or still-unaddressed issues"],
  ["Delete the old comments before every run","Lower the temperature","Run the review twice and compare"],
  "Giving the prior findings prevents duplicate feedback.")
q(3,5,"Why should code generated by one Claude session be reviewed by a separate, independent instance?",
  ["The generating session keeps its own reasoning and tends to confirm its own choices; an independent instance catches more issues"],
  ["The same session cannot read code it wrote","Independent instances always use a larger model","Self-review costs twice as many tokens"],
  "Independent review avoids the bias of self-review.")
q(3,2,"Which TWO locations are shared with the team through version control? (Choose TWO)",
  [".claude/commands/ in the repository","The project-root CLAUDE.md"],
  ["~/.claude/CLAUDE.md","~/.claude/commands/","~/.claude.json"],
  "Anything under your home directory is personal. Project files in the repo are shared.")

# ---------------- Domain 4: Prompt Engineering & Structured Output (20) ----------------
q(4,5,"The review prompt says \"be conservative and only report high-confidence issues\", but false positives stay high. What works better?",
  ["Explicit, categorical criteria for what to report and what to skip, with concrete examples"],
  ["Adding \"be VERY conservative\"","Asking the model to rate its confidence and filtering above 0.9","Raising the temperature"],
  "Vague adjectives do not set a boundary. Categorical criteria do.")
q(4,5,"One finding category (naming style) produces most of the false positives, and developers are starting to ignore all comments. What should you do right away?",
  ["Temporarily turn off that category while you improve its prompt, to protect trust in the other findings"],
  ["Keep it on and add a disclaimer","Raise every finding's severity","Double the number of review passes"],
  "Turning off a noisy category stops the loss of trust while you fix it.")
q(4,5,"Severity ratings vary from run to run. What improves consistency?",
  ["Define each severity level with concrete code examples of what belongs in it"],
  ["Ask the model to \"use good judgement\"","Use only one severity level","Let developers rerun until they like the result"],
  "Example-anchored definitions make classification repeatable.")
q(4,1,"The support agent handles ambiguous cases inconsistently (for example \"refund or replacement?\"). Which few-shot approach works best?",
  ["2 to 4 targeted examples of ambiguous cases, each showing the reasoning for the action chosen"],
  ["20 easy, unambiguous examples","One example with no explanation","Examples only of what not to do"],
  "A few targeted examples that show reasoning teach the model how to decide.")
q(4,6,"Citation extraction works on documents with inline citations but fails on those with bibliography sections. What is the best fix?",
  ["Add few-shot examples that cover both structures, and cases where fields are missing"],
  ["Reject documents that have bibliographies","Raise max_tokens","Use a bigger JSON schema"],
  "Examples should cover the variety of document structures the system will see.")
q(4,6,"You switched to tool_use with a JSON schema. Which problem does that remove, and which remains?",
  ["Removed: JSON syntax errors. Remains: semantic errors, such as line items that don't add up to the total"],
  ["Removes both syntax and semantic errors","Removes semantic errors only","Removes neither"],
  "A schema guarantees structure, not correctness. You still need validation.")
q(4,6,"Some contracts have no termination date, yet the model invents one. What schema change helps most?",
  ["Make the field nullable (optional) so the model can return null when the information is absent"],
  ["Make the field required","Add a default date of today","Remove the field"],
  "Required fields push the model to fabricate. Nullable fields let it say \"not present\".")
q(4,6,"Document categories sometimes fall outside your enum list. What pattern handles that cleanly?",
  ["Add \"other\" with a companion detail string, and \"unclear\" for ambiguous cases"],
  ["Force the closest enum value","Drop documents that don't fit","Add 200 more enum values"],
  "\"other\" plus a detail field, and \"unclear\", preserve information without forcing a wrong category.")
q(4,6,"Validation finds that the extracted invoice date is in the wrong format. What retry approach works best?",
  ["Retry with the original document, the failed extraction and the specific validation error"],
  ["Retry the same request without changes","Ask the model to \"try harder\"","Fix the date manually forever"],
  "Specific error feedback gives the model what it needs to correct the output.")
q(4,6,"The extraction keeps failing for a field that is only in a separate attachment you never sent. What should you expect from more retries?",
  ["They won't help: retries cannot recover information that is not in the source"],
  ["Three retries will usually fix it","A higher temperature will eventually find it","A stricter schema will make the model find it"],
  "Retries fix format and reasoning errors, not missing input.")
q(4,6,"How can you catch invoices whose stated total does not match their line items?",
  ["Extract both a calculated_total (the sum of the items) and the stated_total, and flag any difference"],
  ["Trust the stated total","Ask the model whether the invoice looks right","Extract only the total"],
  "Extracting both values makes inconsistencies detectable in code.")
q(4,5,"You want to learn why developers dismiss certain review findings. What schema addition helps?",
  ["A detected_pattern field that records which code construct triggered each finding"],
  ["A free-text mood field","Removing all metadata","A random ID only"],
  "detected_pattern lets you analyse which patterns cause dismissals.")
q(4,5,"Should a blocking pre-merge check and a nightly tech-debt report both move to the Message Batches API to save money?",
  ["Only the nightly report: batches can take up to 24 hours with no latency guarantee, so they don't suit blocking checks"],
  ["Both, because the 50% saving is worth it","Neither, because batches cost more","Only the pre-merge check"],
  "Batch processing saves 50% but has no latency SLA, so it fits only work that is not time-sensitive.")
q(4,6,"In a batch of 10,000 documents, 120 failed because the documents were too long. What is the best recovery?",
  ["Use custom_id to identify the failures, then resubmit only those 120, split into chunks"],
  ["Resubmit all 10,000","Ignore the failures","Process the 120 synchronously without changes"],
  "custom_id links results to requests, so you can resubmit only the failed items, fixed.")
q(4,6,"Which workflow is NOT suitable for the Message Batches API?",
  ["An agent that needs several rounds of tool calls inside one request"],
  ["Overnight classification of 50,000 support tickets","A weekly extraction over archived contracts","Generating test descriptions for a backlog"],
  "A batch request can't execute tools between turns, so multi-turn tool use is out.")
q(4,6,"Extraction results must be ready within 30 hours of a document arriving, and batch processing can take up to 24 hours. How often should you submit batches?",
  ["At least every 6 hours, so that waiting time plus up to 24 hours of processing stays within 30"],
  ["Once a day","Once a week","Only when 100,000 documents have built up"],
  "The worst case is waiting time plus 24 hours. A 6-hour window keeps it at 30 hours or under.")
q(4,6,"Before submitting 200,000 documents as a batch, what should you do first?",
  ["Refine the prompt on a representative sample until first-pass success is high"],
  ["Submit everything and fix the failures afterwards","Submit one document only","Add more fields to the schema"],
  "Checking on a sample first saves money and avoids mass resubmissions.")
q(4,5,"In a verification pass, how can model self-reported confidence be used appropriately?",
  ["To route low-confidence findings to human review, once it has been calibrated against labelled data"],
  ["As the final pass/fail decision with no calibration","To decide whether to escalate a customer","It should never be recorded"],
  "Confidence is useful for routing only after calibration, never as an unchecked final decision.")
q(4,5,"A 14-file pull request gets inconsistent comments from one review pass. What is the best restructuring?",
  ["Review each file in its own pass, then run a separate pass for cross-file integration issues"],
  ["Use a model with a larger context window for the same single pass","Run the single pass three times and take a majority vote","Review only the five largest files"],
  "Focused passes avoid attention dilution, and the integration pass catches cross-file issues.")
q(4,6,"Which TWO problems are NOT prevented by schema-enforced tool_use? (Choose TWO)",
  ["A value placed in the wrong field (for example the due date in invoice_date)","Line items that don't add up to the total"],
  ["Malformed JSON that can't be parsed","Missing closing braces","Text before the JSON that breaks parsing"],
  "The schema enforces structure. Semantic and placement errors need separate validation.")

# ---------------- Domain 5: Context Management & Reliability (15) ----------------
q(5,1,"In long support conversations, summarisation keeps losing exact refund amounts and order dates. What is the best fix?",
  ["Keep a persistent \"case facts\" block (amounts, dates, order IDs, statuses) outside the summarised history"],
  ["Summarise more often","Ask the customer to repeat the details","Increase the summary length to 5,000 words"],
  "Critical exact values should not go through lossy summarisation.")
q(5,1,"lookup_order returns 40 fields, but the agent needs five, and context fills up fast. What helps?",
  ["Trim tool results to the relevant fields before adding them to the conversation"],
  ["Use a model with a larger context window and change nothing else","Call the tool less often and guess the values","Store the results in the system prompt"],
  "Trimming verbose output keeps the context focused and lasting.")
q(5,3,"Key findings buried in the middle of a long synthesis input are often missed. What mitigates this?",
  ["Put a summary of key findings at the start, and organise the details under clear section headers"],
  ["Put the key findings in the middle so they are surrounded by context","Remove all section headers","Repeat the full input twice"],
  "This counters the \"lost in the middle\" effect.")
q(5,1,"The customer's first message is \"I want to talk to a human.\" What should the agent do?",
  ["Escalate promptly, honouring the explicit request, with a structured handoff"],
  ["Investigate fully first, to try to resolve it","Ask why they want a human, three times","Ignore it, because the agent can probably help"],
  "An explicit request for a human is a clear trigger for escalation.")
q(5,1,"A frustrated customer has a simple, policy-covered address change. What is the best response?",
  ["Acknowledge the frustration and resolve the issue directly, offering escalation if they still ask for it"],
  ["Escalate at once, because the customer is upset","Ignore the frustration and process the change silently","Ask them to calm down first"],
  "Sentiment alone is not a reason to escalate. Solve simple problems and stay empathetic.")
q(5,1,"A customer asks for price matching against a competitor, and the policy says nothing about it. What should the agent do?",
  ["Escalate, because this is a policy gap the agent shouldn't fill on its own"],
  ["Approve it, because customer satisfaction matters","Deny it, because it isn't in the policy","Invent a reasonable policy"],
  "Gaps in policy call for human judgement.")
q(5,1,"get_customer returns three accounts that match \"J. Smith\". What should the agent do?",
  ["Ask for another identifier (such as email or order number) to tell them apart"],
  ["Pick the most recent account","Pick the account with the most orders","Process the request on all three accounts"],
  "Choosing with a heuristic risks acting on the wrong account.")
q(5,3,"The web search subagent times out, but returns status \"success\" with empty results. Why is that a problem?",
  ["It hides a failure: the coordinator will treat it as \"nothing found\" and may draw false conclusions"],
  ["It isn't a problem, because empty results are safe","It wastes tokens","It forces the coordinator to retry forever"],
  "Silent suppression mixes up access failures and real empty results.")
q(5,3,"What should a failing subagent return to the coordinator?",
  ["Structured context: the failure type, the query attempted, any partial results and possible alternatives"],
  ["A generic \"failed\" status","Nothing; it should stop the whole workflow","A success status, so the pipeline continues"],
  "Rich error context lets the coordinator decide whether to retry, re-route or continue.")
q(5,4,"A multi-hour codebase investigation keeps losing earlier findings as the context fills up. What helps preserve them?",
  ["Write key findings to scratchpad files the agent can re-read later"],
  ["Rely on the model to remember everything","Restart every 10 minutes without notes","Turn off all tool output"],
  "External scratchpads keep findings beyond the context window.")
q(5,4,"A multi-agent job crashes halfway. How can it resume without redoing completed work?",
  ["Each agent saves its state to a manifest, and the coordinator loads the manifest when it resumes"],
  ["Restart the whole job","Ask the user what was done","Rely on the session history only"],
  "Manifests make the progress of long jobs recoverable.")
q(5,4,"In Claude Code, the context is filling up with verbose output from earlier discovery work. What built-in command helps?",
  ["/compact, to summarise the history and free up context"],
  ["/memory","/review","--json-schema"],
  "/compact condenses the conversation so work can continue.")
q(5,6,"The extraction system reports 97% overall accuracy, and you plan to reduce human review. What should you check first?",
  ["Accuracy by document type and by field, because a weak segment (for example handwritten invoices) can hide behind the overall number"],
  ["Nothing, because 97% is high","Only the average confidence score","Only the total processing time"],
  "Overall metrics can hide segments that perform poorly.")
q(5,6,"After you reduce human review, how should you keep measuring the error rate on high-confidence extractions?",
  ["Stratified random sampling of high-confidence outputs for human checking"],
  ["Check only low-confidence outputs","Stop checking once confidence is high","Check only items users complain about"],
  "Sampling high-confidence output catches new errors the confidence score misses.")
q(5,3,"Two credible sources report different market-size figures. How should the report handle this?",
  ["Show both figures with source attribution (and publication dates), and note the conflict"],
  ["Pick the bigger number","Average the two","Leave the statistic out without comment"],
  "Keeping the provenance of conflicting figures lets readers judge for themselves.")

assert len(Q) == 100, len(Q)
from collections import Counter
print(Counter(x[0] for x in Q))

rng = random.Random(20261212)
out = []
for i, (d, s, text, right, wrong, expl) in enumerate(Q, 1):
    opts = [(o, True) for o in right] + [(o, False) for o in wrong]
    rng.shuffle(opts)
    letters = "ABCDE"
    out.append({
        "id": i, "domain": d, "domainName": D[d], "scenario": s, "scenarioName": S[s],
        "multi": len(right) > 1,
        "question": text,
        "options": [o for o, _ in opts],
        "answer": [letters[k] for k, (_, ok) in enumerate(opts) if ok],
        "explanation": expl,
    })

# check that answer positions are spread out
print(Counter(a for x in out for a in x["answer"]))
import os, sys
OUT = next((a for a in sys.argv[1:] if not a.startswith("--")), os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WEEK = "2026-12-12"
bank = {
    "exam": "Claude Certified Architect – Foundations (CCAR-F)",
    "guideVersion": "Exam Guide v1.1 (effective November 2026; same content as v1.0)",
    "weekOf": WEEK,
    "generated": datetime.date.today().isoformat(),
    "domainWeights": {"1": 27, "2": 18, "3": 20, "4": 20, "5": 15},
    "questions": out,
}
data = os.path.join(OUT, "data")
os.makedirs(data, exist_ok=True)
# One file per week. Earlier weeks are never overwritten.
wk = os.path.join(data, f"week-{WEEK}.js")
if os.path.exists(wk) and "--force" not in sys.argv:
    sys.exit(f"{wk} already exists - previous versions are never overwritten")
with open(wk, "w", encoding="utf-8") as f:
    f.write("window.CCARF_WEEKS = window.CCARF_WEEKS || {};\n")
    f.write(f"window.CCARF_WEEKS[{json.dumps(WEEK)}] = " + json.dumps(bank, ensure_ascii=False, indent=1) + ";\n")
# Rebuild the list of weeks from every week file in the data folder
weeks = sorted((n[5:15] for n in os.listdir(data) if n.startswith("week-") and n.endswith(".js")), reverse=True)
with open(os.path.join(data, "weeks.js"), "w") as f:
    f.write("// Newest first. The page opens the first week by default.\nwindow.CCARF_INDEX = " + json.dumps(weeks) + ";\n")
print("ok", len(out), "weeks:", weeks)
