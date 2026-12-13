# Builds one weekly CCAO-F (Claude Certified Associate – Foundations) question set.
# Each entry: q(domain, context, question, [correct...], [wrong...], explanation)
# Writes data/ccao-f/week-<WEEK>.js and rebuilds data/ccao-f/weeks.js. Never overwrites a week.
import json, random, datetime, os, sys
from collections import Counter

WEEK = "2026-12-13"
SEED = 20261213

C = {1: "Marketing", 2: "Finance", 3: "HR and People", 4: "Sales and Customer Success",
     5: "Operations and Projects", 6: "Legal and Compliance"}
D = {1: "Task Definition and Prompting", 2: "Output Evaluation and Quality Control",
     3: "Capability, Model, and Context Selection", 4: "Workflow Design and Integration",
     5: "Configuration and Knowledge Management", 6: "Responsible Use, Data Protection, and Governance"}
W = {1: 15, 2: 20, 3: 15, 4: 18, 5: 15, 6: 17}

Q = []
def q(d, c, text, right, wrong, expl):
    Q.append((d, c, text, right, wrong, expl))

# ---------- Domain 1: Task Definition and Prompting (15) ----------
q(1,2,"A finance manager asks Claude to \"write something about our Q3 results\" and gets a bland, generic paragraph. What is the best first fix?",
  ["Rewrite the request with the audience, purpose, the actual Q3 figures, the format and the length wanted"],
  ["Ask the same question again and pick the best of several answers","Switch to a different model and resend the same request","Add \"please make it better\" to the end of the request"],
  "A generic request gets a generic answer. Supplying audience, purpose, source figures and format gives Claude what it needs to produce something specific.")
q(1,3,"You ask Claude to summarise the changes in the new leave policy, but you don't attach the policy. The summary contains details that aren't in the real policy. What should you do?",
  ["Attach the policy and ask Claude to base the summary only on that document"],
  ["Ask Claude to be more careful and try again","Ask for a shorter summary so there is less room for error","Tell Claude the summary is wrong without saying what is wrong"],
  "Without the source, Claude has to fill gaps. Providing the document and limiting the answer to it removes the need to guess.")
q(1,5,"The same project update must go to executives and to the frontline team. How should you set up the request?",
  ["Name each audience and what they need to know or do, and ask for a separate version for each"],
  ["Ask for one version that suits everyone","Ask for the longest possible version and let readers skim","Ask Claude to decide who the audience is"],
  "Audiences need different detail and different calls to action. Stating them gets versions that fit each one.")
q(1,4,"You want a list of leads you can paste straight into a spreadsheet. What should the request include?",
  ["The exact columns, their order and the format to use, such as a table or comma-separated values"],
  ["Only \"make it neat\"","A request for a narrative summary of each lead","A request to use bullet points"],
  "Spelling out the structure gets output you can use directly, with no reformatting.")
q(1,1,"Claude's marketing copy keeps missing your brand voice. What is the most effective improvement to the request?",
  ["Include two or three short examples of on-brand copy and say what makes them on-brand"],
  ["Describe the brand voice in one word, such as \"friendly\"","Ask Claude to try a more creative tone","Ask for ten versions and hope one fits"],
  "Examples show the voice far more precisely than adjectives do.")
q(1,5,"Asked in a single request for a complete 40-page market report, Claude produces something shallow. What is the better approach?",
  ["Break the work into stages, such as an outline, research per section, drafting and review, and check the output between stages"],
  ["Ask for 80 pages so there is more detail","Repeat the same single request with \"be thorough\"","Ask Claude to skip the outline and write the final report straight away"],
  "Large deliverables work better as staged requests, with checks between the steps.")
q(1,2,"A workflow extracts figures from invoices, analyses them, then writes a summary. Where is the most important checkpoint?",
  ["Verify the extracted figures before the analysis uses them"],
  ["Only check the final summary's tone","Check nothing until the end","Check the spelling of the invoice file names"],
  "Errors in early steps spread to every later step, so check the extracted inputs first.")
q(1,5,"Every month you produce the same report through the same five prompts. What makes this easier to run consistently?",
  ["Set up a Project with standing instructions and the reference material, and run the staged prompts inside it"],
  ["Retype all five prompts from memory each month","Put all five steps into one very long prompt","Start an incognito chat each month"],
  "A Project keeps instructions and material in one place, so a staged workflow repeats reliably.")
q(1,1,"Claude's blog draft is twice as long as you wanted and covers topics you didn't care about. What gap in the request is most likely?",
  ["The request didn't state the length or which points to focus on"],
  ["The model is too small","The request was too polite","Claude ignores length instructions"],
  "When output misses length and focus, the request usually didn't state them.")
q(1,4,"After many back-and-forth corrections, a chat has drifted and Claude keeps reusing an early wrong assumption. What should you do?",
  ["Start a new chat with one clear, corrected request that includes everything you've learned"],
  ["Keep correcting in the same chat indefinitely","Ask Claude to forget the whole conversation and continue","Switch to bullet points"],
  "A fresh start with a consolidated request clears out the outdated assumption.")
q(1,6,"You asked Claude to \"look at this contract\". It summarised the contract, but you wanted a list of risky clauses. What was missing?",
  ["A clear statement of the task (identify and explain risky clauses) and what a good result looks like"],
  ["A longer contract","A request to use simpler words","A different file format"],
  "Vague verbs like \"look at\" leave the task open. State the exact task and the success criteria.")
q(1,3,"You need a policy FAQ but aren't sure what information Claude will need from you. What is a good way to start?",
  ["Ask Claude to ask you clarifying questions before it drafts anything"],
  ["Let Claude invent the missing details","Send the request with no context and fix things later","Ask for a very short FAQ to avoid gaps"],
  "Having Claude ask questions first brings missing requirements to light before drafting.")
q(1,4,"Legal says customer emails must never promise a delivery date. How do you make sure Claude's drafts follow that?",
  ["State it as an explicit constraint in the request (or in the Project instructions) and check drafts against it"],
  ["Hope Claude infers it from context","Mention it only after a draft breaks the rule","Ask for shorter emails"],
  "Constraints Claude isn't told about can't be followed. State them explicitly, then check.")
q(1,4,"Which TWO additions most improve a first request for a customer apology email? (Choose TWO)",
  ["Who the customer is and what outcome the email should achieve","The facts of what went wrong and what you are offering"],
  ["\"Please be accurate\"","\"Use your best judgement\"","Writing the request in capital letters"],
  "Audience, goal and facts give Claude real material. Generic pleas don't change the result.")
q(1,1,"A draft is good except for one paragraph that gets the product name wrong. What is the most efficient next step?",
  ["Ask for a targeted fix to that paragraph and say the rest should stay unchanged"],
  ["Ask Claude to rewrite the whole draft from scratch","Start a new chat and repeat the full request","Accept the draft and fix nothing"],
  "Targeted revisions keep the good parts and fix only what is wrong.")

# ---------- Domain 2: Output Evaluation and Quality Control (20) ----------
q(2,2,"Claude's budget commentary quotes figures you can't find in the spreadsheet you supplied. How should you classify the draft?",
  ["Needs revision: check every figure against the source and correct or remove the unsupported ones"],
  ["Ready to send, because the figures look plausible","Ready to send, because Claude wrote them confidently","Discard Claude entirely for financial work"],
  "Any figure that can't be traced to the source has to be verified before the draft is used.")
q(2,6,"Claude has summarised a supplier contract for a board pack. How should the summary be treated before it goes out?",
  ["Needs a person: a qualified reviewer should check it against the contract, because the stakes and audience are high"],
  ["Ready, because Claude summarised the whole contract","Ready, if it is under one page","Needs revision only for formatting"],
  "High-stakes material for senior decision-makers needs expert human review, not just a quick read.")
q(2,1,"A research summary from Claude cites a journal article you can't find anywhere. What should you do?",
  ["Treat the citation as possibly fabricated: verify the article exists before using it, and remove the claim if you can't"],
  ["Keep it, because citations make the summary credible","Change the citation to a similar-sounding article","Ask Claude whether it is sure, and keep it if Claude says yes"],
  "A citation that can't be found is a classic sign of fabrication. Verify against the real source.")
q(2,3,"A draft says \"73.4% of employees prefer hybrid work\" but gives no source, and nothing you provided contains that figure. What is the right reaction?",
  ["Treat the oddly precise figure as a warning sign: find a real source for it or remove it"],
  ["Keep it, because precise numbers sound authoritative","Round it to 73% and keep it","Move it to a footnote"],
  "Precise statistics with no source are a common sign of invented content.")
q(2,2,"One paragraph says revenue rose and a later paragraph says it fell. What should you do?",
  ["Check both statements against the source data before using the draft"],
  ["Delete the second paragraph","Keep the one you prefer","Average the two statements"],
  "A contradiction means at least one statement is wrong. Only the source can say which.")
q(2,6,"Claude answers a question about a regulation in a confident, fluent tone. What does that tell you about accuracy?",
  ["Nothing on its own: a confident tone doesn't prove correctness, so verify high-stakes points"],
  ["That the answer is correct","That Claude checked an official source","That no review is needed"],
  "Fluency and confidence aren't evidence. Verification is.")
q(2,1,"How can you make Claude's research easier to verify?",
  ["Ask it to cite sources, or quote the supporting passage, for each key claim"],
  ["Ask it to write more confidently","Ask it to drop references to keep things short","Ask for the answer in fewer words"],
  "Claim-level sources and quotes let a reviewer check each point quickly.")
q(2,3,"A job advert drafted by Claude uses phrases that may put off some applicants, such as \"young, energetic team\". What should you do?",
  ["Revise it to remove biased or exclusionary language, and check the rest of the advert for the same issue"],
  ["Publish it, because Claude wrote it","Add a disclaimer about the wording","Ask for a longer advert"],
  "Reviewing for bias is part of quality control, especially in hiring.")
q(2,1,"How should review effort differ between internal brainstorm notes and a public press release?",
  ["The notes need a light check; the press release needs thorough fact-checking and the normal approval"],
  ["Both need the same light review","Both need legal sign-off","Neither needs review if Claude wrote them"],
  "Match review depth to the cost of an error and to who will read it.")
q(2,4,"A drafted customer reply includes a claim about whether a product is safe for a medical condition. What should happen?",
  ["Escalate it to a qualified person before anything is sent"],
  ["Send it, because the draft sounds reasonable","Remove the greeting and send it","Ask Claude to make the claim sound more certain"],
  "Claims in specialist, high-risk areas need expert review.")
q(2,2,"Figures from Claude's analysis will go into a regulatory filing. What level of checking fits?",
  ["Verify every figure against the source records, with an independent check before filing"],
  ["Spot-check one figure","Rely on Claude's own self-check","Check only the totals"],
  "In regulatory documents errors are costly, so verification has to be complete and independent.")
q(2,5,"You ask Claude to review a draft it wrote earlier, and it finds no problems. How much does that reassure you for a high-stakes document?",
  ["Only partly: self-review helps but isn't enough, so a person still needs to check high-stakes content"],
  ["Fully: Claude would have found any problems","Not at all: self-review is useless","Fully, if you asked twice"],
  "Self-review catches some issues but can miss its own errors. High stakes need human checking.")
q(2,3,"The team needs an onboarding checklist they will keep, update and share. Which output fits best?",
  ["A reusable document or artifact rather than a one-off chat reply"],
  ["A single chat reply to copy by hand each time","A voice note","An email to yourself"],
  "Content people will keep and edit belongs in a durable, shareable format.")
q(2,2,"You need the exact total of 500 expense rows in an uploaded spreadsheet. What approach is most reliable?",
  ["Have Claude compute it with code-based analysis on the file, rather than estimating in prose"],
  ["Ask Claude to add the numbers in its head","Ask for an approximate total","Total only the first 50 rows"],
  "Code-executed calculation gives exact, checkable results for numeric work.")
q(2,4,"Claude's output will be imported into the CRM. What should you ask for?",
  ["Structured output, such as a table or CSV, that matches the CRM's field names and formats"],
  ["A friendly paragraph per customer","A slide deck","Bullet points with emojis"],
  "Choose the format the destination system needs.")
q(2,5,"A detailed project report has to become a quick update for executives in a chat channel. What is the right adaptation?",
  ["A short summary that leads with status, the key risks and the decisions needed"],
  ["Paste the full report","Send only the report's title","Rewrite it as a long narrative"],
  "Adapt length, structure and emphasis to the audience and channel.")
q(2,4,"Before sending a proposal Claude drafted, what is the most reliable way to judge whether it's fit for purpose?",
  ["Check it point by point against the brief's requirements and the source material"],
  ["Check that it sounds polished","Check its length","Ask Claude whether it is good"],
  "Fitness for purpose means meeting the stated requirements and matching the sources.")
q(2,6,"Claude describes a compliance rule that your team knows changed last month. What explains this, and what should you do?",
  ["Claude's training knowledge can be out of date: check against the current official source, or provide the updated document"],
  ["Claude is deliberately wrong: stop using it","The rule probably didn't change: trust Claude","Ask the same question again until it agrees"],
  "Recent changes may not be in the model's knowledge. Use current sources.")
q(2,1,"Which TWO are warning signs that content may be fabricated? (Choose TWO)",
  ["A citation you can't locate anywhere","A very specific statistic with no source"],
  ["Clear section headings","Plain, simple language","Short sentences"],
  "Unfindable references and unsourced precision are common signs of fabrication. Style isn't.")
q(2,5,"In Anthropic's AI Fluency framework, which competency is about evaluating AI output critically for accuracy and quality?",
  ["Discernment"],
  ["Delegation","Description","Diligence"],
  "Discernment is judging outputs (and the process behind them) critically.")

# ---------- Domain 3: Capability, Model, and Context Selection (15) ----------
q(3,1,"You need a summary of this month's public news about a competitor, with sources. Which capability fits best?",
  ["Research, or web search, so Claude can find current sources and cite them"],
  ["A plain chat answer from Claude's training knowledge","A Skill for brand formatting","Incognito chat"],
  "Current events need live sources. Training knowledge can be out of date.")
q(3,2,"You've uploaded a spreadsheet and need growth rates and a chart. Which capability fits?",
  ["Code-executed analysis of the file"],
  ["Research","Memory","A Project with no files"],
  "Code-based analysis gives exact calculations and charts from the data.")
q(3,6,"A compliance team repeatedly answers questions using the same set of policy documents. What should they use?",
  ["A Project holding the policies as knowledge, with standing instructions"],
  ["A new chat each time, re-uploading everything","Incognito chats","Memory only"],
  "Projects keep reference material and instructions together for recurring work.")
q(3,5,"Your team's planning documents live in Google Drive and change every week. How should Claude get them?",
  ["Through a Google Drive connector, so Claude reads the current version"],
  ["Upload a copy once and reuse it for months","Paste text from memory","Ask Claude to guess what's in them"],
  "Connectors give access to current content. Uploaded copies go stale.")
q(3,1,"Marketing applies the same detailed formatting procedure to every campaign brief. What packages that procedure for reuse?",
  ["A Skill that captures the procedure, so Claude applies it consistently whenever it's needed"],
  ["Retyping the instructions in every chat","Memory alone","A longer prompt each time"],
  "Skills package repeatable procedures so they are applied the same way every time.")
q(3,4,"You need to quickly tag thousands of short customer messages by topic. Which model choice fits best?",
  ["A fast, lower-cost model tier, because the task is simple and high-volume"],
  ["The most capable, slowest tier, for every message","Whichever model was used last","It makes no difference which model you use"],
  "Simple, high-volume tasks favour speed and cost over maximum capability.")
q(3,2,"You need a nuanced, multi-step strategic analysis with many trade-offs. Which choice fits?",
  ["A more capable model and a higher effort level, accepting it will be slower"],
  ["The fastest, cheapest tier to save time","Any model with the shortest possible prompt","Incognito mode"],
  "Complex reasoning benefits from more capability and effort.")
q(3,5,"What is the main trade-off when you choose a higher effort level, such as extended thinking?",
  ["Better reasoning on hard problems, in exchange for slower and costlier responses"],
  ["Faster answers with lower quality","No trade-off at all","It only changes formatting"],
  "More effort buys quality on hard tasks at the cost of speed and cost.")
q(3,4,"After a very long conversation, Claude starts missing details you gave early on. What is the best move?",
  ["Ask for a summary of the key facts and decisions, then continue in a fresh chat with that summary"],
  ["Keep going in the same chat","Repeat the first message every few turns","Switch to a smaller model"],
  "Very long contexts degrade. A summary plus a fresh start keeps the essentials sharp.")
q(3,3,"Claude keeps assuming you still work in the team you left months ago. What should you do?",
  ["Review Claude's saved memory and correct or delete the outdated detail"],
  ["Ignore it","Start every chat by restating your job","Switch models"],
  "Memory should be kept accurate. Fix stale entries at the source.")
q(3,3,"You have a sensitive one-off question that you don't want saved to your chat history or used for memory. What should you use?",
  ["An incognito chat"],
  ["A Project","A regular chat, deleted afterwards","A shared Project"],
  "Incognito chats aren't saved to history or used for memory.")
q(3,4,"An account manager works for two clients whose materials must never mix. How should she set up Claude?",
  ["A separate Project for each client, each with its own instructions and knowledge"],
  ["One Project with everything in it","Memory only","One long chat for both"],
  "Separate Projects keep context, and confidential material, apart.")
q(3,6,"You only need Claude's view on two clauses of a 200-page agreement. What is the best context strategy?",
  ["Provide the relevant clauses and enough surrounding context, instead of everything with no guidance"],
  ["Paste the whole agreement with no instructions","Give no text and describe the clauses from memory","Upload ten related agreements too"],
  "Focused, relevant context improves accuracy and keeps attention where it's needed.")
q(3,1,"Your draft press release needs one more round of copy-editing. Which capability is needed?",
  ["A normal chat, because no special capability is required"],
  ["Research","A Google Drive connector","Code-executed analysis"],
  "Simple editing doesn't need extra features. Pick the simplest capability that does the job.")
q(3,6,"Which TWO tasks are best suited to Claude's Research capability? (Choose TWO)",
  ["An overview of the competitive landscape with cited sources","A summary of recent regulatory changes, with links to the official sources"],
  ["Rewriting a paragraph more concisely","Turning notes into a table","Brainstorming product names"],
  "Research suits tasks that need current information from several sources with citations.")

# ---------- Domain 4: Workflow Design and Integration (18) ----------
q(4,1,"You're asked for a market-entry recommendation. Which workflow best fits end-to-end use of Claude?",
  ["Agree the requirements, research with citations, analyse the data with code, draft the plan, then have it reviewed by a person"],
  ["Ask once for \"a market entry plan\" and send it","Skip research and ask Claude to decide","Draft the plan first, then look for sources to match it"],
  "Good deliverables run from requirements through evidence and analysis to a reviewed result.")
q(4,4,"In a pricing workflow, which step should stay with a person?",
  ["The final pricing decision and its sign-off"],
  ["Collecting competitor price lists into a table","Formatting the pricing summary","Drafting background notes"],
  "Accountable business decisions stay with people. Claude supports the preparation.")
q(4,4,"A team wants Claude to send replies to complaint emails automatically, with no review. What is the risk, and what's a better design?",
  ["This over-delegates a sensitive task: Claude should draft the replies and a person should review them before sending"],
  ["No risk, because Claude writes politely","Turn off Claude entirely","Let Claude send, and review weekly"],
  "Sensitive, customer-facing actions need human review before they happen.")
q(4,3,"How should Claude be used to draft annual performance reviews?",
  ["Claude drafts from the manager's notes, and the manager reviews, edits and owns the final review"],
  ["Claude writes and sends the reviews","Claude decides the ratings","Claude isn't usable at all for this"],
  "Claude-with-review suits people decisions. The manager stays responsible.")
q(4,5,"Which task is reasonable to delegate to Claude fully, without step-by-step review?",
  ["First-pass formatting of rough meeting notes into a clean template"],
  ["Approving a supplier contract","Deciding which employee to promote","Sending a legal notice"],
  "Low-risk, easily checked work can be delegated. High-stakes decisions can't.")
q(4,5,"You build the weekly status report from three sources every Friday. How do you make it repeatable?",
  ["A Project with instructions and a template, connectors to the sources, and the steps written down so a colleague could run it"],
  ["Rebuild it from scratch each week","Keep the steps only in your head","Use a different chat style each week"],
  "Repeatable workflows have standard inputs, instructions and documented steps.")
q(4,5,"A colleague takes over your Claude-based reporting workflow while you're on leave. What makes the handover work?",
  ["A shared Project, clear standing instructions and a short written runbook of the steps and checks"],
  ["Your personal chat history","A verbal explanation only","Your saved memory"],
  "Another person can only run a workflow that is captured in shareable configuration and documentation.")
q(4,1,"Every campaign brief must follow the same structure and checks. What helps Claude apply that consistently across the team?",
  ["Package the structure and checks as a Skill (with a template) that everyone uses"],
  ["Ask each marketer to remember the format","Use a different prompt for each brief","Rely on Claude's memory of one user"],
  "Skills give consistent, shareable procedures.")
q(4,6,"A stakeholder believes Claude will give legal advice that is guaranteed to be correct. How should you set expectations?",
  ["Explain what Claude reliably helps with (such as drafting and summarising), where it can be wrong, and that legal review stays in place"],
  ["Agree, so the project goes ahead","Say Claude can't help with legal work at all","Avoid the topic"],
  "Clear capability communication covers strengths, limits and the human oversight that remains.")
q(4,5,"You're planning a Claude pilot in operations. What should the pilot plan state up front?",
  ["Which tasks Claude handles, what people check, and how success will be measured"],
  ["Only the licence cost","Only the model name","Nothing: decide as you go"],
  "Clear scope, oversight and measures make a pilot's results meaningful.")
q(4,2,"The month-end process has twelve manual steps. What is the better way to bring Claude in?",
  ["Redesign the process around where Claude adds value and where people must decide, instead of automating every old step as it is"],
  ["Automate all twelve steps exactly as they are","Add Claude as a thirteenth step","Keep the process and use Claude only for emails"],
  "Workflow redesign beats bolting AI onto an unchanged process.")
q(4,5,"A three-stage workflow goes from research to analysis to report. Where should review checkpoints go?",
  ["Between stages, so errors are caught before they feed the next step"],
  ["Only at the very end","Nowhere: Claude is consistent","Only at the start"],
  "Checkpoints between stages stop errors from compounding.")
q(4,1,"Your research deliverable will be reviewed by a sceptical director. What should the workflow produce alongside the findings?",
  ["Citations for the key claims, so each one can be checked"],
  ["More adjectives","A longer executive summary","No sources, to keep it short"],
  "Sources make findings verifiable and credible.")
q(4,2,"Your workflow needs percentage changes calculated from a data export. What is the most reliable step?",
  ["Run the calculations with code-based analysis on the export and keep the file as the source of record"],
  ["Have Claude estimate the percentages in prose","Copy the numbers into a chat and ask for a guess","Skip the calculations"],
  "Computed results on the real data are exact and auditable.")
q(4,4,"Each week you copy sales figures from the CRM into chat by hand, and sometimes paste an old export. What fixes this?",
  ["Connect the source with a connector (or a standard current export), so Claude always works from current data"],
  ["Paste more carefully","Ask Claude to detect old data by itself","Paste data only once a month"],
  "Connecting directly to current sources avoids stale, hand-copied data.")
q(4,5,"Before rolling a Claude workflow out to the whole department, what should you check?",
  ["Measured results from a trial, such as time saved and error rates on real tasks"],
  ["Whether people like the name","Only whether it runs without errors once","Nothing, because a trial isn't needed"],
  "Evidence from a trial shows whether the workflow is reliable enough to scale.")
q(4,3,"In Anthropic's AI Fluency framework, deciding which work to give to AI and which to do yourself is called what?",
  ["Delegation"],
  ["Description","Discernment","Diligence"],
  "Delegation is deciding what work to do with AI, and how.")
q(4,3,"In a hiring workflow, which TWO steps should keep a person directly in the loop? (Choose TWO)",
  ["The final hiring decision","Rejection messages sent to candidates"],
  ["Reformatting the job advert into the company template","Proofreading the interview schedule","Turning interview notes into a tidy table"],
  "Consequential decisions and sensitive communications need human judgement. Routine formatting doesn't.")

# ---------- Domain 5: Configuration and Knowledge Management (15) ----------
q(5,4,"The sales team writes many proposals in the same style. How should their Claude Project be set up?",
  ["Instructions for tone, structure and rules, plus knowledge such as approved past proposals and the current price list"],
  ["No instructions, and every file the company has","Only a single example proposal","Nothing: each person prompts in their own way"],
  "Good Projects combine clear standing instructions with curated, relevant knowledge.")
q(5,6,"A consultant uses one Project for all his clients, and details from one client start appearing in another client's drafts. What is the fix?",
  ["Create a separate Project for each client"],
  ["Add \"don't mix clients\" to every prompt","Delete all knowledge files","Use memory instead of Projects"],
  "Separate Projects stop unrelated material from leaking into the wrong work.")
q(5,1,"What belongs in Project instructions rather than in each individual request?",
  ["Standing rules such as house style, structure and audience defaults"],
  ["This week's specific figures","Today's meeting notes","The name of today's customer"],
  "Stable rules go in instructions. Details that change go in the request.")
q(5,2,"The finance policy lives in a Google Doc that's updated often, and a static copy is uploaded to the Project. What is the better setup?",
  ["Connect the document with a connector, so Claude reads the current version"],
  ["Keep the uploaded copy for consistency","Re-upload it once a year","Paste it into the instructions"],
  "Connectors keep frequently changing knowledge current. Uploads freeze it.")
q(5,4,"Quotes from the Project still use last year's prices. What is the likely cause, and the fix?",
  ["The knowledge is stale: replace the old price list with the current one and remove the superseded file"],
  ["The model is faulty, so switch models","The instructions are too short, so make them longer","Memory is full, so clear it"],
  "Out-of-date knowledge files cause out-of-date output. Update the knowledge.")
q(5,5,"Outputs from a well-established Project suddenly ignore the required format. What is the best first diagnostic step?",
  ["Check what changed recently in its configuration layers: instructions, knowledge files, Skill versions or memory"],
  ["Rebuild the Project from scratch straight away","Blame the users","Switch to a different AI tool"],
  "Configuration problems usually trace to a recent change in one layer. Find it before rebuilding.")
q(5,1,"The Project instructions say \"formal tone\", but your request says \"casual and fun\", and the result is muddled. What should you do?",
  ["Resolve the conflict: say explicitly which applies for this request, or update the standing instructions"],
  ["Repeat both instructions louder","Remove all instructions","Ignore it, because it is random"],
  "Conflicting instructions produce muddled output. Make them consistent.")
q(5,3,"An HR Project's knowledge holds hundreds of loosely related files, and answers are getting vague. What helps?",
  ["Curate the knowledge down to current, relevant documents"],
  ["Add even more files","Remove all instructions","Use shorter questions"],
  "Focused, relevant knowledge works better than a large, noisy collection.")
q(5,1,"Brand guidelines have been updated, and a team Skill encodes the old ones. What is the right lifecycle step?",
  ["Update the Skill to the new guidelines and test it on sample tasks before the team relies on it"],
  ["Leave the Skill and tell people to remember the changes","Delete the Skill and stop using it","Update only the Project name"],
  "Keep Skills in step with their source rules, and test changes before rollout.")
q(5,3,"Claude keeps applying a preference from a role you left. Where is the most likely source, and the fix?",
  ["An outdated saved memory: review it, then edit or delete it"],
  ["The Project knowledge is too new","The model needs retraining","Connectors are switched off"],
  "Stale memories carry old assumptions forward. Keep memory accurate.")
q(5,4,"Project instructions say only \"be professional\", and results vary widely. What improves consistency?",
  ["Specific instructions, such as the required structure, length, terms to use or avoid, and a short example"],
  ["Adding \"very\" before professional","Removing the instructions","Switching to incognito"],
  "Specific instructions with an example give consistent results.")
q(5,5,"You want to change instructions in a Project the whole team uses. What should you do before rolling out the change?",
  ["Test the change on a set of representative tasks and compare the outputs"],
  ["Change it and wait for complaints","Change it on Friday evening","Ask Claude whether the change is good"],
  "Testing on representative tasks catches problems before they hit the whole team.")
q(5,6,"You're connecting Claude to company sources for a contracts Project. What is good practice?",
  ["Connect only the sources the Project needs, in line with access rules"],
  ["Connect everything the company has","Use a colleague's account for wider access","Skip permissions checks"],
  "Limiting connected sources reduces risk and keeps context relevant.")
q(5,2,"A Project contains three versions of the same procedure, and answers mix them. What should you do?",
  ["Keep only the current version (clearly dated) and remove the superseded ones"],
  ["Keep all three for completeness","Ask Claude to guess which is current","Rename them all \"final\""],
  "Superseded versions confuse answers. Keep one clearly current source.")
q(5,5,"Which TWO belong in a team Project's standing instructions rather than in individual requests? (Choose TWO)",
  ["The house style and terms to avoid","The standard structure every report must follow"],
  ["This week's sales numbers","The name of today's meeting attendee","A one-off deadline"],
  "Stable, shared rules go in standing instructions. One-off details go in requests.")

# ---------- Domain 6: Responsible Use, Data Protection, and Governance (17) ----------
q(6,2,"A lender proposes letting Claude make final loan approval decisions with no human involved. How should this use be rated?",
  ["Not acceptable as proposed: consequential decisions about people need human judgement and accountability"],
  ["Acceptable, because Claude is consistent","Acceptable if the prompts are long","Acceptable on weekdays only"],
  "High-impact decisions about individuals shouldn't be delegated to AI without human oversight.")
q(6,4,"A support team wants Claude to draft replies that agents review and edit before sending. How should this be rated?",
  ["Acceptable with safeguards, the main one being the agents' review before sending"],
  ["Not acceptable in any form","Acceptable with no safeguards","Only acceptable if replies aren't read"],
  "Drafting with human review is a common, appropriate pattern.")
q(6,1,"Summarising publicly available industry reports for an internal briefing is generally rated as what?",
  ["Acceptable, with normal quality checks"],
  ["Not acceptable","Acceptable only with legal sign-off for every summary","Acceptable only in incognito"],
  "Low-risk work on public material is typically fine with ordinary review.")
q(6,4,"You want Claude to analyse purchasing patterns in a spreadsheet that contains customer names, emails and addresses. What should you do first?",
  ["Check your organisation's policy, and remove or anonymise personal data the analysis doesn't need before uploading"],
  ["Upload everything, because Claude is secure","Email the file to a colleague to analyse instead","Rename the file to hide it"],
  "Minimise and anonymise personal data, and follow policy before sharing it.")
q(6,3,"You need help summarising themes from employee grievance notes. What protects the people involved?",
  ["Remove or replace names and identifying details that the summary doesn't need"],
  ["Keep full names so the summary is precise","Share the notes in a team-wide Project","Post the summary in a public channel"],
  "Anonymising sensitive personal information protects individuals.")
q(6,6,"An employee wants to upload a confidential acquisition document to a personal Claude account. What is right?",
  ["Don't: use only the workspace your organisation has approved for that class of data, as policy requires"],
  ["Upload it, but delete the chat afterwards","Upload it in parts","Upload it at night"],
  "Confidential data belongs only in tools and accounts approved for it.")
q(6,6,"Your organisation's policy says sensitive matters shouldn't be stored in Claude's memory. What should a user do on such a matter?",
  ["Use incognito chats or memory controls as the policy directs, and avoid adding those details to saved memory"],
  ["Ignore the policy, because memory is useful","Turn off the computer","Use a shared Project"],
  "Memory settings are part of data protection. Follow the policy.")
q(6,6,"You see a colleague pasting client data into an AI tool your company hasn't approved. What is the right response?",
  ["Recognise a likely policy breach and raise it through the proper channel set by your AI policy"],
  ["Ignore it","Copy them, because it is efficient","Tell the client directly"],
  "Comparing practice with policy and reporting breaches is part of governance.")
q(6,1,"Your organisation's policy requires disclosure when client deliverables are AI-assisted. What should you do with Claude-drafted content?",
  ["Disclose the AI assistance as the policy requires"],
  ["Hide it, because the content is good","Disclose only if asked","Remove all AI content"],
  "Transparency obligations apply when policy or context requires them.")
q(6,3,"Recruiters want Claude to rank CVs. What risk needs specific safeguards?",
  ["Bias and unfair screening: use clear, job-related criteria, check results for bias, and keep people responsible for decisions"],
  ["Spelling mistakes","The file format of the CVs","Slow responses"],
  "Hiring decisions carry fairness risk. Design safeguards and human oversight.")
q(6,5,"In Anthropic's AI Fluency framework, which competency covers taking responsibility for AI-assisted work and being transparent about AI's role?",
  ["Diligence"],
  ["Delegation","Description","Discernment"],
  "Diligence is about responsibility, transparency and accountability for AI-assisted work.")
q(6,1,"A manager asks Claude to write fake five-star customer reviews for the website. How should this request be rated?",
  ["Not acceptable: it is deceptive and conflicts with usage policies"],
  ["Acceptable if the reviews are positive","Acceptable with a disclaimer in small print","Acceptable for new products only"],
  "Generating deceptive content such as fake reviews isn't acceptable use.")
q(6,4,"A Claude-drafted email with an error is sent to a client. Who is accountable for its content?",
  ["The person and organisation that sent it"],
  ["Claude","The model provider","Nobody, because it was AI-generated"],
  "People remain accountable for the work they send, whatever tools helped.")
q(6,2,"You need Claude's help comparing two suppliers' quotes. Which data should you share?",
  ["Only what the task needs, such as the quote details, and not unrelated confidential records"],
  ["The entire finance drive","All employee salary data, for context","Customer passwords"],
  "Data minimisation means sharing only what the task requires.")
q(6,3,"A team-wide Project contains confidential HR case files that most members shouldn't see. What should happen?",
  ["Move the files to a restricted Project, or limit access, so only authorised people can see them"],
  ["Leave them: Projects are private","Rename the files","Add \"please don't read\" to the instructions"],
  "Access to sensitive material must match who is authorised to see it.")
q(6,1,"A marketer wants Claude to reproduce a paid analyst report in full to share internally. What is appropriate?",
  ["Don't reproduce it: summarise key points for licensed users, or follow the report's licence terms"],
  ["Reproduce it, because it is internal","Reproduce it with the logo removed","Reproduce half of it"],
  "Respect copyright and licence terms, and summarise instead of copying.")
q(6,2,"Which TWO actions most reduce data-protection risk before you upload a customer dataset? (Choose TWO)",
  ["Remove direct identifiers that the task doesn't need","Confirm the workspace is approved for that class of data"],
  ["Rename the file","Write \"confidential\" in the prompt","Split the file into two uploads"],
  "Minimising data and using approved tools reduce real risk. Labels and renaming don't.")

assert len(Q) == 100, len(Q)
cnt = Counter(x[0] for x in Q); print(dict(cnt))
assert all(cnt[d] == W[d] for d in W), cnt

rng = random.Random(SEED)
out = []
for i, (d, c, text, right, wrong, expl) in enumerate(Q, 1):
    opts = [(o, True) for o in right] + [(o, False) for o in wrong]
    rng.shuffle(opts)
    out.append({"id": i, "domain": d, "domainName": D[d], "scenario": c, "scenarioName": C[c],
                "multi": len(right) > 1, "question": text, "options": [o for o, _ in opts],
                "answer": ["ABCDE"[k] for k, (_, ok) in enumerate(opts) if ok], "explanation": expl})
print(Counter(a for x in out for a in x["answer"]))

bank = {"exam": "Claude Certified Associate – Foundations (CCAO-F)",
        "guideVersion": "Exam Guide v1.1 (effective 7 December 2026)",
        "weekOf": WEEK, "generated": datetime.date.today().isoformat(),
        "domainWeights": {str(k): v for k, v in W.items()}, "questions": out}

ROOT = next((a for a in sys.argv[1:] if not a.startswith("--")), os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
data = os.path.join(ROOT, "data", "ccao-f"); os.makedirs(data, exist_ok=True)
wk = os.path.join(data, f"week-{WEEK}.js")
if os.path.exists(wk):
    sys.exit(f"{wk} already exists - previous versions are never overwritten")
with open(wk, "w", encoding="utf-8") as f:
    f.write("window.CCAOF_WEEKS = window.CCAOF_WEEKS || {};\n")
    f.write(f"window.CCAOF_WEEKS[{json.dumps(WEEK)}] = " + json.dumps(bank, ensure_ascii=False, indent=1) + ";\n")
weeks = sorted((n[5:15] for n in os.listdir(data) if n.startswith("week-") and n.endswith(".js")), reverse=True)
with open(os.path.join(data, "weeks.js"), "w") as f:
    f.write("// Newest first.\nwindow.CCAOF_INDEX = " + json.dumps(weeks) + ";\n")
print("ok", len(out), "weeks:", weeks)
