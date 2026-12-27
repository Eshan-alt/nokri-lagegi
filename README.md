# Nokri Lagegi

Career preparation for college students, recent graduates, government exam candidates and people changing roles. The app includes 56 career paths, 100 career tools, 25 skill labs and 180 job, exam and opportunity categories. These are categories, not a count of current vacancies.

[Deployment and launch guide](LAUNCH.md)

## Start here

| Area | Route | Features |
| --- | --- | --- |
| My plan | /#plan | Three goals, daily checklists and progress by date |
| College and first jobs | /#college | Student, final-year and graduate tracks, internship resources, private recruitment drive planner |
| Government exams | /#exam-prep | Ten exam groups, revision plans, countdowns and official sources |
| Practice | /#practice-sets | Timed sets, optional negative marking, answer review and score history |
| Job switch | /#switch | Skills checklist, work samples, notice period, interview stories and offer comparison |
| Daily news | /#news | NTA notices, PIB releases and India jobs from Meesho, Glance and Razorpay, with topic filters and saved items |
| Applications | /#applications | Pipeline, follow-up dates, next steps and spreadsheet export |

## Run locally

Use Node.js 22.13+ or 24. The browser PDF library is included. No package installation is required for normal builds.

```sh
npm run dev
```

Visit http://localhost:4173. Local development supports guest practice. The hosted Worker provides account and database functionality.

```sh
npm test
npm run test:scale
```

The build creates dist/server/index.js from web assets and worker/index.js. Apply drizzle migrations in numeric order to the D1 binding DB. The hosted identity gateway must supply authenticated user headers and strip client-supplied identities. Never expose a raw Worker that trusts arbitrary inbound identity headers.

## Features and operation

- web/labs.js contains 25 case-based assignments and review criteria. Progress lives in the existing study record.
- web/jobs.js and web/explore.js contain 180 directory entries. Source links open external sites. The selected notices, calendar and rotating GK bank are curated. Update jobNotices, examDiary and dailyFacts when sources change. Expired notices disappear automatically.
- Five different new signed-in registrations using a referral link unlock 30 days of Pro. Each further group of five extends access. Reload after an unlock. The Worker enforces entitlement on restricted materials.
- The member forum supports replies, removal, reporting and hiding after three distinct reports. Operator IDs in JOB_ADMIN_IDS can moderate and view signed-in private requests at GET /api/jobs/admin. Service requests do not charge anyone or automatically publish listings.
- An optional one-time pass is supported. Read LAUNCH.md before configuring billing. Assisted submissions, employer publication and profile promotion still need operator setup. Optional integrations remain inactive until configured. Keep all credentials in server secrets. Review provider budgets and privacy controls before activating AI.
- The bundled PDF library was generated from pdf-lib 1.17.1. To regenerate, install that version locally without saving it and run node scripts/pdf-vendor.cjs. Licences are included in the generated file.
- The PDF student guide covers the earlier study tools. The newer labs and job directory have instructions in the app.

## Local opportunity tools

The entrance exam section links JEE Main, JEE Advanced and NEET UG to their issuing authorities. Update entranceDates and programme links in web/explore.js when notices change. The salary tool compares annual cash against a user-entered median. The scam screen checks phrases locally and cannot verify an offer. Portfolio downloads are standalone HTML. Mentor requests do not book calls or take payments.

The one-minute feed uses public Meesho postings from Lever, cached for ten minutes, alongside unexpired curated notices. If the board is unavailable, labelled search pages can be saved separately from applications. The development server supports this route without sign-in. Run npm test after building to exercise simulated feed responses and account permissions.

## Career path directory

The catalogue includes 56 career paths across 10 categories: first jobs, vocational training, graduate roles, flexible work, technology, engineering, business and finance, creative and media, government exams, and health and science. Each path has three free preparation tasks, an interview warm-up, saved drafts and a related job-directory link. Users can search, shortlist and filter by progress. The hosted build serves 56 additional case exercises and worked answers only to entitled Pro accounts.

Share the catalogue with `/#career-paths` or a particular path with `/#career-paths/frontend`. Exercises use fictional samples and do not promise employment, credentials or exam outcomes.

Each path also includes three original concept flashcards with a saved self-review checklist (168 total), plus a four-question knowledge check: three concept questions and one authored scenario (224 total). Quizzes explain each answer, support retries, and retain the latest score, best score and attempt count. Pro users get an additional advanced portfolio project per path (56 total), with a self-review checklist. The hosted Worker strips the advanced briefs and Pro interview cases from guest/free assets. The full test suite exercises all 56 paths in both access tiers, quizzes with wrong and correct answers, retries, progress persistence, and referral expiry.
