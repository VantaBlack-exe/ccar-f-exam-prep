window.CCAOF_WEEKS = window.CCAOF_WEEKS || {};
window.CCAOF_WEEKS["2026-12-13"] = {
 "exam": "Claude Certified Associate – Foundations (CCAO-F)",
 "guideVersion": "Exam Guide v1.1 (effective 7 December 2026)",
 "weekOf": "2026-12-13",
 "generated": "2026-12-13",
 "domainWeights": {
  "1": 15,
  "2": 20,
  "3": 15,
  "4": 18,
  "5": 15,
  "6": 17
 },
 "questions": [
  {
   "id": 1,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "A finance manager asks Claude to \"write something about our Q3 results\" and gets a bland, generic paragraph. What is the best first fix?",
   "options": [
    "Rewrite the request with the audience, purpose, the actual Q3 figures, the format and the length wanted",
    "Add \"please make it better\" to the end of the request",
    "Ask the same question again and pick the best of several answers",
    "Switch to a different model and resend the same request"
   ],
   "answer": [
    "A"
   ],
   "explanation": "A generic request gets a generic answer. Supplying audience, purpose, source figures and format gives Claude what it needs to produce something specific."
  },
  {
   "id": 2,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "You ask Claude to summarise the changes in the new leave policy, but you don't attach the policy. The summary contains details that aren't in the real policy. What should you do?",
   "options": [
    "Attach the policy and ask Claude to base the summary only on that document",
    "Ask Claude to be more careful and try again",
    "Ask for a shorter summary so there is less room for error",
    "Tell Claude the summary is wrong without saying what is wrong"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Without the source, Claude has to fill gaps. Providing the document and limiting the answer to it removes the need to guess."
  },
  {
   "id": 3,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "The same project update must go to executives and to the frontline team. How should you set up the request?",
   "options": [
    "Ask for the longest possible version and let readers skim",
    "Ask for one version that suits everyone",
    "Ask Claude to decide who the audience is",
    "Name each audience and what they need to know or do, and ask for a separate version for each"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Audiences need different detail and different calls to action. Stating them gets versions that fit each one."
  },
  {
   "id": 4,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "You want a list of leads you can paste straight into a spreadsheet. What should the request include?",
   "options": [
    "A request for a narrative summary of each lead",
    "The exact columns, their order and the format to use, such as a table or comma-separated values",
    "A request to use bullet points",
    "Only \"make it neat\""
   ],
   "answer": [
    "B"
   ],
   "explanation": "Spelling out the structure gets output you can use directly, with no reformatting."
  },
  {
   "id": 5,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Claude's marketing copy keeps missing your brand voice. What is the most effective improvement to the request?",
   "options": [
    "Describe the brand voice in one word, such as \"friendly\"",
    "Ask Claude to try a more creative tone",
    "Ask for ten versions and hope one fits",
    "Include two or three short examples of on-brand copy and say what makes them on-brand"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Examples show the voice far more precisely than adjectives do."
  },
  {
   "id": 6,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Asked in a single request for a complete 40-page market report, Claude produces something shallow. What is the better approach?",
   "options": [
    "Ask for 80 pages so there is more detail",
    "Ask Claude to skip the outline and write the final report straight away",
    "Repeat the same single request with \"be thorough\"",
    "Break the work into stages, such as an outline, research per section, drafting and review, and check the output between stages"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Large deliverables work better as staged requests, with checks between the steps."
  },
  {
   "id": 7,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "A workflow extracts figures from invoices, analyses them, then writes a summary. Where is the most important checkpoint?",
   "options": [
    "Only check the final summary's tone",
    "Verify the extracted figures before the analysis uses them",
    "Check the spelling of the invoice file names",
    "Check nothing until the end"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Errors in early steps spread to every later step, so check the extracted inputs first."
  },
  {
   "id": 8,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Every month you produce the same report through the same five prompts. What makes this easier to run consistently?",
   "options": [
    "Retype all five prompts from memory each month",
    "Set up a Project with standing instructions and the reference material, and run the staged prompts inside it",
    "Start an incognito chat each month",
    "Put all five steps into one very long prompt"
   ],
   "answer": [
    "B"
   ],
   "explanation": "A Project keeps instructions and material in one place, so a staged workflow repeats reliably."
  },
  {
   "id": 9,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Claude's blog draft is twice as long as you wanted and covers topics you didn't care about. What gap in the request is most likely?",
   "options": [
    "The request was too polite",
    "Claude ignores length instructions",
    "The request didn't state the length or which points to focus on",
    "The model is too small"
   ],
   "answer": [
    "C"
   ],
   "explanation": "When output misses length and focus, the request usually didn't state them."
  },
  {
   "id": 10,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "After many back-and-forth corrections, a chat has drifted and Claude keeps reusing an early wrong assumption. What should you do?",
   "options": [
    "Ask Claude to forget the whole conversation and continue",
    "Switch to bullet points",
    "Keep correcting in the same chat indefinitely",
    "Start a new chat with one clear, corrected request that includes everything you've learned"
   ],
   "answer": [
    "D"
   ],
   "explanation": "A fresh start with a consolidated request clears out the outdated assumption."
  },
  {
   "id": 11,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "You asked Claude to \"look at this contract\". It summarised the contract, but you wanted a list of risky clauses. What was missing?",
   "options": [
    "A different file format",
    "A request to use simpler words",
    "A clear statement of the task (identify and explain risky clauses) and what a good result looks like",
    "A longer contract"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Vague verbs like \"look at\" leave the task open. State the exact task and the success criteria."
  },
  {
   "id": 12,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "You need a policy FAQ but aren't sure what information Claude will need from you. What is a good way to start?",
   "options": [
    "Send the request with no context and fix things later",
    "Ask Claude to ask you clarifying questions before it drafts anything",
    "Ask for a very short FAQ to avoid gaps",
    "Let Claude invent the missing details"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Having Claude ask questions first brings missing requirements to light before drafting."
  },
  {
   "id": 13,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Legal says customer emails must never promise a delivery date. How do you make sure Claude's drafts follow that?",
   "options": [
    "Hope Claude infers it from context",
    "Ask for shorter emails",
    "Mention it only after a draft breaks the rule",
    "State it as an explicit constraint in the request (or in the Project instructions) and check drafts against it"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Constraints Claude isn't told about can't be followed. State them explicitly, then check."
  },
  {
   "id": 14,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": true,
   "question": "Which TWO additions most improve a first request for a customer apology email? (Choose TWO)",
   "options": [
    "Writing the request in capital letters",
    "\"Please be accurate\"",
    "The facts of what went wrong and what you are offering",
    "\"Use your best judgement\"",
    "Who the customer is and what outcome the email should achieve"
   ],
   "answer": [
    "C",
    "E"
   ],
   "explanation": "Audience, goal and facts give Claude real material. Generic pleas don't change the result."
  },
  {
   "id": 15,
   "domain": 1,
   "domainName": "Task Definition and Prompting",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "A draft is good except for one paragraph that gets the product name wrong. What is the most efficient next step?",
   "options": [
    "Ask Claude to rewrite the whole draft from scratch",
    "Ask for a targeted fix to that paragraph and say the rest should stay unchanged",
    "Accept the draft and fix nothing",
    "Start a new chat and repeat the full request"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Targeted revisions keep the good parts and fix only what is wrong."
  },
  {
   "id": 16,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "Claude's budget commentary quotes figures you can't find in the spreadsheet you supplied. How should you classify the draft?",
   "options": [
    "Ready to send, because the figures look plausible",
    "Ready to send, because Claude wrote them confidently",
    "Discard Claude entirely for financial work",
    "Needs revision: check every figure against the source and correct or remove the unsupported ones"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Any figure that can't be traced to the source has to be verified before the draft is used."
  },
  {
   "id": 17,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "Claude has summarised a supplier contract for a board pack. How should the summary be treated before it goes out?",
   "options": [
    "Ready, if it is under one page",
    "Ready, because Claude summarised the whole contract",
    "Needs a person: a qualified reviewer should check it against the contract, because the stakes and audience are high",
    "Needs revision only for formatting"
   ],
   "answer": [
    "C"
   ],
   "explanation": "High-stakes material for senior decision-makers needs expert human review, not just a quick read."
  },
  {
   "id": 18,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "A research summary from Claude cites a journal article you can't find anywhere. What should you do?",
   "options": [
    "Change the citation to a similar-sounding article",
    "Ask Claude whether it is sure, and keep it if Claude says yes",
    "Keep it, because citations make the summary credible",
    "Treat the citation as possibly fabricated: verify the article exists before using it, and remove the claim if you can't"
   ],
   "answer": [
    "D"
   ],
   "explanation": "A citation that can't be found is a classic sign of fabrication. Verify against the real source."
  },
  {
   "id": 19,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "A draft says \"73.4% of employees prefer hybrid work\" but gives no source, and nothing you provided contains that figure. What is the right reaction?",
   "options": [
    "Keep it, because precise numbers sound authoritative",
    "Round it to 73% and keep it",
    "Treat the oddly precise figure as a warning sign: find a real source for it or remove it",
    "Move it to a footnote"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Precise statistics with no source are a common sign of invented content."
  },
  {
   "id": 20,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "One paragraph says revenue rose and a later paragraph says it fell. What should you do?",
   "options": [
    "Keep the one you prefer",
    "Delete the second paragraph",
    "Check both statements against the source data before using the draft",
    "Average the two statements"
   ],
   "answer": [
    "C"
   ],
   "explanation": "A contradiction means at least one statement is wrong. Only the source can say which."
  },
  {
   "id": 21,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "Claude answers a question about a regulation in a confident, fluent tone. What does that tell you about accuracy?",
   "options": [
    "That Claude checked an official source",
    "Nothing on its own: a confident tone doesn't prove correctness, so verify high-stakes points",
    "That the answer is correct",
    "That no review is needed"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Fluency and confidence aren't evidence. Verification is."
  },
  {
   "id": 22,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "How can you make Claude's research easier to verify?",
   "options": [
    "Ask it to cite sources, or quote the supporting passage, for each key claim",
    "Ask it to write more confidently",
    "Ask it to drop references to keep things short",
    "Ask for the answer in fewer words"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Claim-level sources and quotes let a reviewer check each point quickly."
  },
  {
   "id": 23,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "A job advert drafted by Claude uses phrases that may put off some applicants, such as \"young, energetic team\". What should you do?",
   "options": [
    "Revise it to remove biased or exclusionary language, and check the rest of the advert for the same issue",
    "Publish it, because Claude wrote it",
    "Ask for a longer advert",
    "Add a disclaimer about the wording"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Reviewing for bias is part of quality control, especially in hiring."
  },
  {
   "id": 24,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "How should review effort differ between internal brainstorm notes and a public press release?",
   "options": [
    "The notes need a light check; the press release needs thorough fact-checking and the normal approval",
    "Both need the same light review",
    "Both need legal sign-off",
    "Neither needs review if Claude wrote them"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Match review depth to the cost of an error and to who will read it."
  },
  {
   "id": 25,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "A drafted customer reply includes a claim about whether a product is safe for a medical condition. What should happen?",
   "options": [
    "Remove the greeting and send it",
    "Escalate it to a qualified person before anything is sent",
    "Send it, because the draft sounds reasonable",
    "Ask Claude to make the claim sound more certain"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Claims in specialist, high-risk areas need expert review."
  },
  {
   "id": 26,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "Figures from Claude's analysis will go into a regulatory filing. What level of checking fits?",
   "options": [
    "Rely on Claude's own self-check",
    "Spot-check one figure",
    "Check only the totals",
    "Verify every figure against the source records, with an independent check before filing"
   ],
   "answer": [
    "D"
   ],
   "explanation": "In regulatory documents errors are costly, so verification has to be complete and independent."
  },
  {
   "id": 27,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "You ask Claude to review a draft it wrote earlier, and it finds no problems. How much does that reassure you for a high-stakes document?",
   "options": [
    "Only partly: self-review helps but isn't enough, so a person still needs to check high-stakes content",
    "Fully, if you asked twice",
    "Not at all: self-review is useless",
    "Fully: Claude would have found any problems"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Self-review catches some issues but can miss its own errors. High stakes need human checking."
  },
  {
   "id": 28,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "The team needs an onboarding checklist they will keep, update and share. Which output fits best?",
   "options": [
    "An email to yourself",
    "A reusable document or artifact rather than a one-off chat reply",
    "A voice note",
    "A single chat reply to copy by hand each time"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Content people will keep and edit belongs in a durable, shareable format."
  },
  {
   "id": 29,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "You need the exact total of 500 expense rows in an uploaded spreadsheet. What approach is most reliable?",
   "options": [
    "Ask for an approximate total",
    "Total only the first 50 rows",
    "Ask Claude to add the numbers in its head",
    "Have Claude compute it with code-based analysis on the file, rather than estimating in prose"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Code-executed calculation gives exact, checkable results for numeric work."
  },
  {
   "id": 30,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Claude's output will be imported into the CRM. What should you ask for?",
   "options": [
    "Bullet points with emojis",
    "A slide deck",
    "Structured output, such as a table or CSV, that matches the CRM's field names and formats",
    "A friendly paragraph per customer"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Choose the format the destination system needs."
  },
  {
   "id": 31,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "A detailed project report has to become a quick update for executives in a chat channel. What is the right adaptation?",
   "options": [
    "Paste the full report",
    "Rewrite it as a long narrative",
    "A short summary that leads with status, the key risks and the decisions needed",
    "Send only the report's title"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Adapt length, structure and emphasis to the audience and channel."
  },
  {
   "id": 32,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Before sending a proposal Claude drafted, what is the most reliable way to judge whether it's fit for purpose?",
   "options": [
    "Ask Claude whether it is good",
    "Check that it sounds polished",
    "Check its length",
    "Check it point by point against the brief's requirements and the source material"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Fitness for purpose means meeting the stated requirements and matching the sources."
  },
  {
   "id": 33,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "Claude describes a compliance rule that your team knows changed last month. What explains this, and what should you do?",
   "options": [
    "Claude is deliberately wrong: stop using it",
    "Claude's training knowledge can be out of date: check against the current official source, or provide the updated document",
    "The rule probably didn't change: trust Claude",
    "Ask the same question again until it agrees"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Recent changes may not be in the model's knowledge. Use current sources."
  },
  {
   "id": 34,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": true,
   "question": "Which TWO are warning signs that content may be fabricated? (Choose TWO)",
   "options": [
    "Plain, simple language",
    "A very specific statistic with no source",
    "Clear section headings",
    "A citation you can't locate anywhere",
    "Short sentences"
   ],
   "answer": [
    "B",
    "D"
   ],
   "explanation": "Unfindable references and unsourced precision are common signs of fabrication. Style isn't."
  },
  {
   "id": 35,
   "domain": 2,
   "domainName": "Output Evaluation and Quality Control",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "In Anthropic's AI Fluency framework, which competency is about evaluating AI output critically for accuracy and quality?",
   "options": [
    "Diligence",
    "Delegation",
    "Description",
    "Discernment"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Discernment is judging outputs (and the process behind them) critically."
  },
  {
   "id": 36,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "You need a summary of this month's public news about a competitor, with sources. Which capability fits best?",
   "options": [
    "Incognito chat",
    "Research, or web search, so Claude can find current sources and cite them",
    "A Skill for brand formatting",
    "A plain chat answer from Claude's training knowledge"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Current events need live sources. Training knowledge can be out of date."
  },
  {
   "id": 37,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "You've uploaded a spreadsheet and need growth rates and a chart. Which capability fits?",
   "options": [
    "A Project with no files",
    "Code-executed analysis of the file",
    "Memory",
    "Research"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Code-based analysis gives exact calculations and charts from the data."
  },
  {
   "id": 38,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "A compliance team repeatedly answers questions using the same set of policy documents. What should they use?",
   "options": [
    "Memory only",
    "A Project holding the policies as knowledge, with standing instructions",
    "Incognito chats",
    "A new chat each time, re-uploading everything"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Projects keep reference material and instructions together for recurring work."
  },
  {
   "id": 39,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Your team's planning documents live in Google Drive and change every week. How should Claude get them?",
   "options": [
    "Through a Google Drive connector, so Claude reads the current version",
    "Upload a copy once and reuse it for months",
    "Paste text from memory",
    "Ask Claude to guess what's in them"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Connectors give access to current content. Uploaded copies go stale."
  },
  {
   "id": 40,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Marketing applies the same detailed formatting procedure to every campaign brief. What packages that procedure for reuse?",
   "options": [
    "A longer prompt each time",
    "Retyping the instructions in every chat",
    "Memory alone",
    "A Skill that captures the procedure, so Claude applies it consistently whenever it's needed"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Skills package repeatable procedures so they are applied the same way every time."
  },
  {
   "id": 41,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "You need to quickly tag thousands of short customer messages by topic. Which model choice fits best?",
   "options": [
    "The most capable, slowest tier, for every message",
    "A fast, lower-cost model tier, because the task is simple and high-volume",
    "Whichever model was used last",
    "It makes no difference which model you use"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Simple, high-volume tasks favour speed and cost over maximum capability."
  },
  {
   "id": 42,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "You need a nuanced, multi-step strategic analysis with many trade-offs. Which choice fits?",
   "options": [
    "Any model with the shortest possible prompt",
    "The fastest, cheapest tier to save time",
    "A more capable model and a higher effort level, accepting it will be slower",
    "Incognito mode"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Complex reasoning benefits from more capability and effort."
  },
  {
   "id": 43,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "What is the main trade-off when you choose a higher effort level, such as extended thinking?",
   "options": [
    "Faster answers with lower quality",
    "No trade-off at all",
    "Better reasoning on hard problems, in exchange for slower and costlier responses",
    "It only changes formatting"
   ],
   "answer": [
    "C"
   ],
   "explanation": "More effort buys quality on hard tasks at the cost of speed and cost."
  },
  {
   "id": 44,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "After a very long conversation, Claude starts missing details you gave early on. What is the best move?",
   "options": [
    "Keep going in the same chat",
    "Ask for a summary of the key facts and decisions, then continue in a fresh chat with that summary",
    "Switch to a smaller model",
    "Repeat the first message every few turns"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Very long contexts degrade. A summary plus a fresh start keeps the essentials sharp."
  },
  {
   "id": 45,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "Claude keeps assuming you still work in the team you left months ago. What should you do?",
   "options": [
    "Start every chat by restating your job",
    "Switch models",
    "Ignore it",
    "Review Claude's saved memory and correct or delete the outdated detail"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Memory should be kept accurate. Fix stale entries at the source."
  },
  {
   "id": 46,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "You have a sensitive one-off question that you don't want saved to your chat history or used for memory. What should you use?",
   "options": [
    "An incognito chat",
    "A regular chat, deleted afterwards",
    "A shared Project",
    "A Project"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Incognito chats aren't saved to history or used for memory."
  },
  {
   "id": 47,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "An account manager works for two clients whose materials must never mix. How should she set up Claude?",
   "options": [
    "One Project with everything in it",
    "One long chat for both",
    "A separate Project for each client, each with its own instructions and knowledge",
    "Memory only"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Separate Projects keep context, and confidential material, apart."
  },
  {
   "id": 48,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "You only need Claude's view on two clauses of a 200-page agreement. What is the best context strategy?",
   "options": [
    "Upload ten related agreements too",
    "Give no text and describe the clauses from memory",
    "Paste the whole agreement with no instructions",
    "Provide the relevant clauses and enough surrounding context, instead of everything with no guidance"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Focused, relevant context improves accuracy and keeps attention where it's needed."
  },
  {
   "id": 49,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Your draft press release needs one more round of copy-editing. Which capability is needed?",
   "options": [
    "A Google Drive connector",
    "Code-executed analysis",
    "Research",
    "A normal chat, because no special capability is required"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Simple editing doesn't need extra features. Pick the simplest capability that does the job."
  },
  {
   "id": 50,
   "domain": 3,
   "domainName": "Capability, Model, and Context Selection",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": true,
   "question": "Which TWO tasks are best suited to Claude's Research capability? (Choose TWO)",
   "options": [
    "An overview of the competitive landscape with cited sources",
    "A summary of recent regulatory changes, with links to the official sources",
    "Turning notes into a table",
    "Brainstorming product names",
    "Rewriting a paragraph more concisely"
   ],
   "answer": [
    "A",
    "B"
   ],
   "explanation": "Research suits tasks that need current information from several sources with citations."
  },
  {
   "id": 51,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "You're asked for a market-entry recommendation. Which workflow best fits end-to-end use of Claude?",
   "options": [
    "Draft the plan first, then look for sources to match it",
    "Skip research and ask Claude to decide",
    "Agree the requirements, research with citations, analyse the data with code, draft the plan, then have it reviewed by a person",
    "Ask once for \"a market entry plan\" and send it"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Good deliverables run from requirements through evidence and analysis to a reviewed result."
  },
  {
   "id": 52,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "In a pricing workflow, which step should stay with a person?",
   "options": [
    "The final pricing decision and its sign-off",
    "Collecting competitor price lists into a table",
    "Formatting the pricing summary",
    "Drafting background notes"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Accountable business decisions stay with people. Claude supports the preparation."
  },
  {
   "id": 53,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "A team wants Claude to send replies to complaint emails automatically, with no review. What is the risk, and what's a better design?",
   "options": [
    "No risk, because Claude writes politely",
    "Turn off Claude entirely",
    "Let Claude send, and review weekly",
    "This over-delegates a sensitive task: Claude should draft the replies and a person should review them before sending"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Sensitive, customer-facing actions need human review before they happen."
  },
  {
   "id": 54,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "How should Claude be used to draft annual performance reviews?",
   "options": [
    "Claude drafts from the manager's notes, and the manager reviews, edits and owns the final review",
    "Claude isn't usable at all for this",
    "Claude writes and sends the reviews",
    "Claude decides the ratings"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Claude-with-review suits people decisions. The manager stays responsible."
  },
  {
   "id": 55,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Which task is reasonable to delegate to Claude fully, without step-by-step review?",
   "options": [
    "Sending a legal notice",
    "Deciding which employee to promote",
    "First-pass formatting of rough meeting notes into a clean template",
    "Approving a supplier contract"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Low-risk, easily checked work can be delegated. High-stakes decisions can't."
  },
  {
   "id": 56,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "You build the weekly status report from three sources every Friday. How do you make it repeatable?",
   "options": [
    "Use a different chat style each week",
    "A Project with instructions and a template, connectors to the sources, and the steps written down so a colleague could run it",
    "Rebuild it from scratch each week",
    "Keep the steps only in your head"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Repeatable workflows have standard inputs, instructions and documented steps."
  },
  {
   "id": 57,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "A colleague takes over your Claude-based reporting workflow while you're on leave. What makes the handover work?",
   "options": [
    "Your saved memory",
    "A shared Project, clear standing instructions and a short written runbook of the steps and checks",
    "A verbal explanation only",
    "Your personal chat history"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Another person can only run a workflow that is captured in shareable configuration and documentation."
  },
  {
   "id": 58,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Every campaign brief must follow the same structure and checks. What helps Claude apply that consistently across the team?",
   "options": [
    "Ask each marketer to remember the format",
    "Package the structure and checks as a Skill (with a template) that everyone uses",
    "Use a different prompt for each brief",
    "Rely on Claude's memory of one user"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Skills give consistent, shareable procedures."
  },
  {
   "id": 59,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "A stakeholder believes Claude will give legal advice that is guaranteed to be correct. How should you set expectations?",
   "options": [
    "Say Claude can't help with legal work at all",
    "Avoid the topic",
    "Agree, so the project goes ahead",
    "Explain what Claude reliably helps with (such as drafting and summarising), where it can be wrong, and that legal review stays in place"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Clear capability communication covers strengths, limits and the human oversight that remains."
  },
  {
   "id": 60,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "You're planning a Claude pilot in operations. What should the pilot plan state up front?",
   "options": [
    "Which tasks Claude handles, what people check, and how success will be measured",
    "Nothing: decide as you go",
    "Only the licence cost",
    "Only the model name"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Clear scope, oversight and measures make a pilot's results meaningful."
  },
  {
   "id": 61,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "The month-end process has twelve manual steps. What is the better way to bring Claude in?",
   "options": [
    "Add Claude as a thirteenth step",
    "Redesign the process around where Claude adds value and where people must decide, instead of automating every old step as it is",
    "Keep the process and use Claude only for emails",
    "Automate all twelve steps exactly as they are"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Workflow redesign beats bolting AI onto an unchanged process."
  },
  {
   "id": 62,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "A three-stage workflow goes from research to analysis to report. Where should review checkpoints go?",
   "options": [
    "Nowhere: Claude is consistent",
    "Only at the very end",
    "Only at the start",
    "Between stages, so errors are caught before they feed the next step"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Checkpoints between stages stop errors from compounding."
  },
  {
   "id": 63,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Your research deliverable will be reviewed by a sceptical director. What should the workflow produce alongside the findings?",
   "options": [
    "A longer executive summary",
    "Citations for the key claims, so each one can be checked",
    "No sources, to keep it short",
    "More adjectives"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Sources make findings verifiable and credible."
  },
  {
   "id": 64,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "Your workflow needs percentage changes calculated from a data export. What is the most reliable step?",
   "options": [
    "Copy the numbers into a chat and ask for a guess",
    "Have Claude estimate the percentages in prose",
    "Run the calculations with code-based analysis on the export and keep the file as the source of record",
    "Skip the calculations"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Computed results on the real data are exact and auditable."
  },
  {
   "id": 65,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Each week you copy sales figures from the CRM into chat by hand, and sometimes paste an old export. What fixes this?",
   "options": [
    "Paste more carefully",
    "Paste data only once a month",
    "Connect the source with a connector (or a standard current export), so Claude always works from current data",
    "Ask Claude to detect old data by itself"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Connecting directly to current sources avoids stale, hand-copied data."
  },
  {
   "id": 66,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Before rolling a Claude workflow out to the whole department, what should you check?",
   "options": [
    "Nothing, because a trial isn't needed",
    "Measured results from a trial, such as time saved and error rates on real tasks",
    "Only whether it runs without errors once",
    "Whether people like the name"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Evidence from a trial shows whether the workflow is reliable enough to scale."
  },
  {
   "id": 67,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "In Anthropic's AI Fluency framework, deciding which work to give to AI and which to do yourself is called what?",
   "options": [
    "Description",
    "Delegation",
    "Diligence",
    "Discernment"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Delegation is deciding what work to do with AI, and how."
  },
  {
   "id": 68,
   "domain": 4,
   "domainName": "Workflow Design and Integration",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": true,
   "question": "In a hiring workflow, which TWO steps should keep a person directly in the loop? (Choose TWO)",
   "options": [
    "Rejection messages sent to candidates",
    "Reformatting the job advert into the company template",
    "Proofreading the interview schedule",
    "Turning interview notes into a tidy table",
    "The final hiring decision"
   ],
   "answer": [
    "A",
    "E"
   ],
   "explanation": "Consequential decisions and sensitive communications need human judgement. Routine formatting doesn't."
  },
  {
   "id": 69,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "The sales team writes many proposals in the same style. How should their Claude Project be set up?",
   "options": [
    "No instructions, and every file the company has",
    "Instructions for tone, structure and rules, plus knowledge such as approved past proposals and the current price list",
    "Nothing: each person prompts in their own way",
    "Only a single example proposal"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Good Projects combine clear standing instructions with curated, relevant knowledge."
  },
  {
   "id": 70,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "A consultant uses one Project for all his clients, and details from one client start appearing in another client's drafts. What is the fix?",
   "options": [
    "Add \"don't mix clients\" to every prompt",
    "Create a separate Project for each client",
    "Delete all knowledge files",
    "Use memory instead of Projects"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Separate Projects stop unrelated material from leaking into the wrong work."
  },
  {
   "id": 71,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "What belongs in Project instructions rather than in each individual request?",
   "options": [
    "This week's specific figures",
    "Standing rules such as house style, structure and audience defaults",
    "The name of today's customer",
    "Today's meeting notes"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Stable rules go in instructions. Details that change go in the request."
  },
  {
   "id": 72,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "The finance policy lives in a Google Doc that's updated often, and a static copy is uploaded to the Project. What is the better setup?",
   "options": [
    "Keep the uploaded copy for consistency",
    "Re-upload it once a year",
    "Paste it into the instructions",
    "Connect the document with a connector, so Claude reads the current version"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Connectors keep frequently changing knowledge current. Uploads freeze it."
  },
  {
   "id": 73,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Quotes from the Project still use last year's prices. What is the likely cause, and the fix?",
   "options": [
    "The model is faulty, so switch models",
    "Memory is full, so clear it",
    "The knowledge is stale: replace the old price list with the current one and remove the superseded file",
    "The instructions are too short, so make them longer"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Out-of-date knowledge files cause out-of-date output. Update the knowledge."
  },
  {
   "id": 74,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "Outputs from a well-established Project suddenly ignore the required format. What is the best first diagnostic step?",
   "options": [
    "Rebuild the Project from scratch straight away",
    "Check what changed recently in its configuration layers: instructions, knowledge files, Skill versions or memory",
    "Blame the users",
    "Switch to a different AI tool"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Configuration problems usually trace to a recent change in one layer. Find it before rebuilding."
  },
  {
   "id": 75,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "The Project instructions say \"formal tone\", but your request says \"casual and fun\", and the result is muddled. What should you do?",
   "options": [
    "Remove all instructions",
    "Repeat both instructions louder",
    "Resolve the conflict: say explicitly which applies for this request, or update the standing instructions",
    "Ignore it, because it is random"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Conflicting instructions produce muddled output. Make them consistent."
  },
  {
   "id": 76,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "An HR Project's knowledge holds hundreds of loosely related files, and answers are getting vague. What helps?",
   "options": [
    "Use shorter questions",
    "Remove all instructions",
    "Curate the knowledge down to current, relevant documents",
    "Add even more files"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Focused, relevant knowledge works better than a large, noisy collection."
  },
  {
   "id": 77,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Brand guidelines have been updated, and a team Skill encodes the old ones. What is the right lifecycle step?",
   "options": [
    "Update only the Project name",
    "Leave the Skill and tell people to remember the changes",
    "Delete the Skill and stop using it",
    "Update the Skill to the new guidelines and test it on sample tasks before the team relies on it"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Keep Skills in step with their source rules, and test changes before rollout."
  },
  {
   "id": 78,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "Claude keeps applying a preference from a role you left. Where is the most likely source, and the fix?",
   "options": [
    "The model needs retraining",
    "Connectors are switched off",
    "The Project knowledge is too new",
    "An outdated saved memory: review it, then edit or delete it"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Stale memories carry old assumptions forward. Keep memory accurate."
  },
  {
   "id": 79,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "Project instructions say only \"be professional\", and results vary widely. What improves consistency?",
   "options": [
    "Adding \"very\" before professional",
    "Switching to incognito",
    "Removing the instructions",
    "Specific instructions, such as the required structure, length, terms to use or avoid, and a short example"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Specific instructions with an example give consistent results."
  },
  {
   "id": 80,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "You want to change instructions in a Project the whole team uses. What should you do before rolling out the change?",
   "options": [
    "Ask Claude whether the change is good",
    "Change it and wait for complaints",
    "Change it on Friday evening",
    "Test the change on a set of representative tasks and compare the outputs"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Testing on representative tasks catches problems before they hit the whole team."
  },
  {
   "id": 81,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "You're connecting Claude to company sources for a contracts Project. What is good practice?",
   "options": [
    "Use a colleague's account for wider access",
    "Connect only the sources the Project needs, in line with access rules",
    "Skip permissions checks",
    "Connect everything the company has"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Limiting connected sources reduces risk and keeps context relevant."
  },
  {
   "id": 82,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "A Project contains three versions of the same procedure, and answers mix them. What should you do?",
   "options": [
    "Keep all three for completeness",
    "Rename them all \"final\"",
    "Keep only the current version (clearly dated) and remove the superseded ones",
    "Ask Claude to guess which is current"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Superseded versions confuse answers. Keep one clearly current source."
  },
  {
   "id": 83,
   "domain": 5,
   "domainName": "Configuration and Knowledge Management",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": true,
   "question": "Which TWO belong in a team Project's standing instructions rather than in individual requests? (Choose TWO)",
   "options": [
    "This week's sales numbers",
    "The standard structure every report must follow",
    "The name of today's meeting attendee",
    "The house style and terms to avoid",
    "A one-off deadline"
   ],
   "answer": [
    "B",
    "D"
   ],
   "explanation": "Stable, shared rules go in standing instructions. One-off details go in requests."
  },
  {
   "id": 84,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "A lender proposes letting Claude make final loan approval decisions with no human involved. How should this use be rated?",
   "options": [
    "Acceptable on weekdays only",
    "Not acceptable as proposed: consequential decisions about people need human judgement and accountability",
    "Acceptable, because Claude is consistent",
    "Acceptable if the prompts are long"
   ],
   "answer": [
    "B"
   ],
   "explanation": "High-impact decisions about individuals shouldn't be delegated to AI without human oversight."
  },
  {
   "id": 85,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "A support team wants Claude to draft replies that agents review and edit before sending. How should this be rated?",
   "options": [
    "Not acceptable in any form",
    "Only acceptable if replies aren't read",
    "Acceptable with safeguards, the main one being the agents' review before sending",
    "Acceptable with no safeguards"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Drafting with human review is a common, appropriate pattern."
  },
  {
   "id": 86,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Summarising publicly available industry reports for an internal briefing is generally rated as what?",
   "options": [
    "Acceptable, with normal quality checks",
    "Acceptable only in incognito",
    "Acceptable only with legal sign-off for every summary",
    "Not acceptable"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Low-risk work on public material is typically fine with ordinary review."
  },
  {
   "id": 87,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "You want Claude to analyse purchasing patterns in a spreadsheet that contains customer names, emails and addresses. What should you do first?",
   "options": [
    "Check your organisation's policy, and remove or anonymise personal data the analysis doesn't need before uploading",
    "Rename the file to hide it",
    "Email the file to a colleague to analyse instead",
    "Upload everything, because Claude is secure"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Minimise and anonymise personal data, and follow policy before sharing it."
  },
  {
   "id": 88,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "You need help summarising themes from employee grievance notes. What protects the people involved?",
   "options": [
    "Remove or replace names and identifying details that the summary doesn't need",
    "Keep full names so the summary is precise",
    "Post the summary in a public channel",
    "Share the notes in a team-wide Project"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Anonymising sensitive personal information protects individuals."
  },
  {
   "id": 89,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "An employee wants to upload a confidential acquisition document to a personal Claude account. What is right?",
   "options": [
    "Upload it, but delete the chat afterwards",
    "Don't: use only the workspace your organisation has approved for that class of data, as policy requires",
    "Upload it in parts",
    "Upload it at night"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Confidential data belongs only in tools and accounts approved for it."
  },
  {
   "id": 90,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "Your organisation's policy says sensitive matters shouldn't be stored in Claude's memory. What should a user do on such a matter?",
   "options": [
    "Turn off the computer",
    "Use incognito chats or memory controls as the policy directs, and avoid adding those details to saved memory",
    "Use a shared Project",
    "Ignore the policy, because memory is useful"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Memory settings are part of data protection. Follow the policy."
  },
  {
   "id": 91,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 6,
   "scenarioName": "Legal and Compliance",
   "multi": false,
   "question": "You see a colleague pasting client data into an AI tool your company hasn't approved. What is the right response?",
   "options": [
    "Tell the client directly",
    "Copy them, because it is efficient",
    "Ignore it",
    "Recognise a likely policy breach and raise it through the proper channel set by your AI policy"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Comparing practice with policy and reporting breaches is part of governance."
  },
  {
   "id": 92,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "Your organisation's policy requires disclosure when client deliverables are AI-assisted. What should you do with Claude-drafted content?",
   "options": [
    "Disclose only if asked",
    "Hide it, because the content is good",
    "Disclose the AI assistance as the policy requires",
    "Remove all AI content"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Transparency obligations apply when policy or context requires them."
  },
  {
   "id": 93,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "Recruiters want Claude to rank CVs. What risk needs specific safeguards?",
   "options": [
    "Spelling mistakes",
    "The file format of the CVs",
    "Slow responses",
    "Bias and unfair screening: use clear, job-related criteria, check results for bias, and keep people responsible for decisions"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Hiring decisions carry fairness risk. Design safeguards and human oversight."
  },
  {
   "id": 94,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 5,
   "scenarioName": "Operations and Projects",
   "multi": false,
   "question": "In Anthropic's AI Fluency framework, which competency covers taking responsibility for AI-assisted work and being transparent about AI's role?",
   "options": [
    "Discernment",
    "Delegation",
    "Diligence",
    "Description"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Diligence is about responsibility, transparency and accountability for AI-assisted work."
  },
  {
   "id": 95,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "A manager asks Claude to write fake five-star customer reviews for the website. How should this request be rated?",
   "options": [
    "Not acceptable: it is deceptive and conflicts with usage policies",
    "Acceptable with a disclaimer in small print",
    "Acceptable for new products only",
    "Acceptable if the reviews are positive"
   ],
   "answer": [
    "A"
   ],
   "explanation": "Generating deceptive content such as fake reviews isn't acceptable use."
  },
  {
   "id": 96,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 4,
   "scenarioName": "Sales and Customer Success",
   "multi": false,
   "question": "A Claude-drafted email with an error is sent to a client. Who is accountable for its content?",
   "options": [
    "The person and organisation that sent it",
    "The model provider",
    "Claude",
    "Nobody, because it was AI-generated"
   ],
   "answer": [
    "A"
   ],
   "explanation": "People remain accountable for the work they send, whatever tools helped."
  },
  {
   "id": 97,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": false,
   "question": "You need Claude's help comparing two suppliers' quotes. Which data should you share?",
   "options": [
    "All employee salary data, for context",
    "Customer passwords",
    "The entire finance drive",
    "Only what the task needs, such as the quote details, and not unrelated confidential records"
   ],
   "answer": [
    "D"
   ],
   "explanation": "Data minimisation means sharing only what the task requires."
  },
  {
   "id": 98,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 3,
   "scenarioName": "HR and People",
   "multi": false,
   "question": "A team-wide Project contains confidential HR case files that most members shouldn't see. What should happen?",
   "options": [
    "Rename the files",
    "Move the files to a restricted Project, or limit access, so only authorised people can see them",
    "Add \"please don't read\" to the instructions",
    "Leave them: Projects are private"
   ],
   "answer": [
    "B"
   ],
   "explanation": "Access to sensitive material must match who is authorised to see it."
  },
  {
   "id": 99,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 1,
   "scenarioName": "Marketing",
   "multi": false,
   "question": "A marketer wants Claude to reproduce a paid analyst report in full to share internally. What is appropriate?",
   "options": [
    "Reproduce half of it",
    "Reproduce it, because it is internal",
    "Don't reproduce it: summarise key points for licensed users, or follow the report's licence terms",
    "Reproduce it with the logo removed"
   ],
   "answer": [
    "C"
   ],
   "explanation": "Respect copyright and licence terms, and summarise instead of copying."
  },
  {
   "id": 100,
   "domain": 6,
   "domainName": "Responsible Use, Data Protection, and Governance",
   "scenario": 2,
   "scenarioName": "Finance",
   "multi": true,
   "question": "Which TWO actions most reduce data-protection risk before you upload a customer dataset? (Choose TWO)",
   "options": [
    "Split the file into two uploads",
    "Write \"confidential\" in the prompt",
    "Rename the file",
    "Confirm the workspace is approved for that class of data",
    "Remove direct identifiers that the task doesn't need"
   ],
   "answer": [
    "D",
    "E"
   ],
   "explanation": "Minimising data and using approved tools reduce real risk. Labels and renaming don't."
  }
 ]
};
