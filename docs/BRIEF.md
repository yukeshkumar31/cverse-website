# C-VERSE Website: Phase 1 Brief (optimized for AI/dev use)

Source of truth for the Phase 1 redesign. Tags: **[A]** APPROVED = implement · **[P]** PENDING = do not assume, ask · **[F]** FUTURE = not Phase 1.
First audit the existing repo and present an architecture/page plan. Do not replace the codebase blindly. Unused workbook tabs (Main, Website, PLAN, Promotion, Questions, Old Course Plan) are not requirements.

## 1. Brand
- Name: C-VERSE. Tagline: THINK. BUILD. EVOLVE. Secondary: Let's Fun-Code.
- Positioning: fun-learning technology platform, bridge between education and IT. NOT just a course-selling/training site.
- Mission: democratize the power to build technology. Vision: bridge education and execution; learners become thinkers, builders, innovators.
- Audience: school students, college students, beginners, parents, public.
- Tone: invite visitors to explore, experiment, solve, build.
- Use real evidence only. NEVER invent outcomes, testimonials, placements, partners, achievements, metrics, quotes, names.
- Logo: use supplied asset exactly (no redraw/distort/recolour). Favicon = suitable mark/crop, not the squeezed wordmark.

## 2. Navigation [A]
Order: 1 Hi · 2 Curriculum · 3 Projects · 4 Stories · 5 Games · 6 Knock.
- Hi = story-style intro (replaces Home). Logo click → Hi. No "Home" item.

## 3. Global shell
**Header [A]:** minimal; logo + 6 links in order; clear active state; responsive mobile nav. No login/account/search unless a real Phase 1 need.
**Header [P]:** sticky or not; bilingual switcher. Site has had English/Tamil before; do not remove language support until launch language confirmed.
**Footer [A]:** compact, low-height, quiet.
- Left "Explore": Hi · Curriculum · Projects · Stories · Games · Knock.
- Right "Connect": Instagram, LinkedIn, Facebook, X, YouTube. Verified URLs only; never invent.
- Centered bottom: "© 2026 C-VERSE. All rights reserved. Privacy Policy · Terms" → /privacy-policy, /terms.
- Mobile stacks cleanly, no horizontal overflow.

## 4. Pages
### 4.1 Hi
- Story-style continuous narrative from C-VERSE's perspective (NOT chat/chatbot/step-by-step); visual + text transitions.
- Cover: why C-VERSE exists, what it believes, what it is building, invite to explore.
- End: **Replay** (restart story) and **Share your thoughts** (opens email draft to hi@cverse.co.in, editable subject/body).
- Hi = introduction; Stories = real people/experiences.
- [P] Final story copy + visual sequence. Do not fabricate founder quotes/claims.

### 4.2 Curriculum
- Use the six courses in §8 only. Never reuse outdated names from old site/sheets.
- Show per course: description/focus, audience/level (where defined), duration, stage, sub-courses, outcomes, technologies (where supplied).
- Dedicated detail page per course; clear course ↔ sub-course navigation.
- [P] Prices, schedules, admissions, scholarships, IGNITE: do not show; workbook has no verified public pricing/enrolment.

### 4.3 Projects
Include ONLY projects C-VERSE is directly involved in (own, collaboration, partner, or meaningful research/design/dev/implementation role). No unrelated student/community projects.
- Card: name, cover image, short description/purpose, C-VERSE role, status, creators/contributors.
- Status vocabulary (factually current only): Idea, Planning, In Development, Testing, Published, On Hold, Archived.
- Detail page: overview, problem/purpose, features, milestones, technologies, screenshots/demo, contributor roles, try/source links if available.
- No invented progress percentages. Projects = what's built + progress; Stories = people behind it.
- [P] Confirmed project list/roles/contributors/images/links.

### 4.4 Stories
Editorial hub, NOT a generic About Us. Types:
- The C-VERSE Story: origin, why, Veppadai roots, philosophy, journey.
- The Founder: Karthick Ganesan's journey, relevant experience, why he started C-VERSE.
- Our Contributors: people giving time/skills/ideas/effort.
- Our Students: learning journeys, challenges, mistakes, improvements, projects, achievements (show process, not only result).
- Moments & Experiences: classes, events, workshops, milestones.
Rules: publish only real, approved stories; credit accurately; shareable individual story pages; get permission for student names/images/work/testimonials; parent/guardian consent for minors.
- [P] Story content + media permissions.

### 4.5 Games
Principle: "Play it. Explore it. Change it. Share it."
- Each game has an original HTML source: READ-ONLY, never overwritten.
- Each visitor gets a separate temporary editable copy; preview independent of original.
- Download modified game as HTML. Every game shows author/contributor attribution.
- Flow: beginner customisation layer first (avatar, colours/theme, background, supported settings) → then full HTML/CSS/JS editor.
- Full editor: isolated preview, original-vs-modified diff (added/removed lines visually distinct), download modified HTML.
- Security: run user-edited/submitted HTML in a properly isolated sandbox; treat all HTML/JS as untrusted; originals unmodifiable.
- Submissions: require review before publication (functionality, originality, safety, scripts, external network calls, trackers, third-party assets/licences). NEVER auto-publish. mailto is NOT an adequate upload workflow; if built, use upload/backend with validation + moderation.
- Library: ~10-15 games at launch; no categories/filters/discovery. One featured game + responsive grid. Card: thumbnail, title, short description, author/contributor, Play.
- Game page may include: player, customise, explore code, full editor, download, submit (subject to technical/security review).
- Known games: **Verse-Run** (Verse Man character; inspired by offline runner concept; repo https://github.com/KarthickJack/verse-run), **MAZE CODE**. Confirm live assets/build before publishing.
- [P] Featured-game selection (manual vs latest approved); UI labels for beginner layer/editor entry; whether submission backend is in Phase 1 or deferred.

### 4.6 Knock
Contact + connection page, not a static Contact Us block. Line: "Have something in mind? Knock. We're listening."
- Paths: general enquiries, course enquiries, collaboration, project contributions, ideas/suggestions.
- Verified contact methods + location only. No invented hours or social URLs.
- If a form collects personal data, Privacy Policy must accurately describe what/why/who accesses/retention/how to contact.
- [P] Form fields, backend destination, spam protection, retention process, verified postal address, whether map/directions embed needed.

## 5. Contact data (use via content file)
| Field | Value |
|---|---|
| Founder | Karthick Ganesan, Founder & Proprietor |
| WhatsApp (printed card) | 88838 24177 → https://wa.me/918883824177 |
| Phone (printed card) | 86103 28099 → tel:+918610328099 |
| Email | hi@cverse.co.in → mailto:hi@cverse.co.in |
| Website | https://cverse.co.in/ |
| Address (from QR vCard) | C Verse, Veppadai Four Roads, Tiruchengodu Road, Namakkal – 638008, India |
| GPS (QR vCard) | 11.4056383666, 77.7898123850 |

- QR vCard decoded: Karthick Ganesan; org C Verse; mobile 8610328099; work phone 8883824177; hi@cverse.co.in; https://cverse.co.in.
- **Discrepancy:** printed card = WhatsApp 88838 24177 / Phone 86103 28099; QR vCard labels them mobile 8610328099 / work 8883824177. Use PRINTED labels for visible links unless owner corrects. Keep QR as supplied; do not regenerate/alter.

## 6. Legal, privacy, governance
- Separate maintainable routes: /privacy-policy, /terms; linked from footer.
- Do not generate legal promises or assume data practices. Audit first: forms, analytics, hosting/logging, cookies, game submissions, embeds, third-party services.
- Privacy Policy describes ONLY verified collection/processing. Candidate data types to investigate (don't assert unless verified): names, email, phone, enquiry messages, student/contributor identity + images, analytics/hosting logs, game submissions, future accounts/discussion data.
- Terms cover: permitted use, site content, games + code editing, downloads/licensing, user submissions, moderation/rejection, publication permissions, contributor attribution, third-party assets/licences, prohibited activity, service availability.
- Submitters retain ownership unless separate written agreement. Licence to C-VERSE limited to review/test and, if selected, host/display.
- Permission for names/photos/testimonials/student work; parent/guardian consent for minors.
- Review Indian legal requirements (data protection, intermediary obligations) with qualified counsel before publishing. Not legal advice.

## 7. Technical expectations
- Audit first: repo, architecture, routes, components, deps, assets, data sources, current functionality. Present: page structure, component plan, data/content approach, phases, risks BEFORE coding. Reuse working parts; no full rewrite without reasoned migration plan.
- Responsive mobile/tablet/desktop; test real breakpoints; no overflow.
- Accessibility: semantic HTML, keyboard nav, visible focus, contrast, descriptive links, alt text, accessible forms.
- SEO: titles/descriptions, canonical where appropriate, Open Graph, sitemap, robots, structured data only if accurate.
- Performance: optimise images, lazy-load non-critical media, minimal deps, minimise layout shift, measure.
- Security: server-side input validation, protect secrets, HTTPS, rate-limit public forms, isolate untrusted game code.
- No login/accounts, profiles, payments, community posting, or backend-heavy systems unless required by an approved Phase 1 feature.
- Real content/assets only: no lorem ipsum, fake testimonials/metrics/contributors, or non-functional placeholder buttons.

## 8. Curriculum (approved; display names final)
Schedule: 5 days/week, 2 h/day. Six courses, 52 weeks, 260 days total.
| # | Course | Stage | Sub-courses | Duration | Days |
|---|---|---|---|---|---|
| 1 | Think Digital | I | Standalone | 4 wk | 20 |
| 2 | Browser Games | I | Standalone | 4 wk | 20 |
| 3 | Computer Mathematics(DSA) | II | DSA Foundations; Advanced Data Structures | 8 wk | 40 |
| 4 | Build Your Website | II | Web Foundations & React Fundamentals; React Application Development | 8 wk | 40 |
| 5 | Build your BackEnd | II | Backend Foundations; Database & API Architecture; Production API Engineering | 12 wk | 60 |
| 6 | Build Your WebApp | II | WebApp Foundations; Data & Backend Integration; Application Engineering; Testing & Deployment | 16 wk | 80 |

Naming: use "Build your BackEnd" (workbook typo "BUID YOUR BACKEND" corrected). Browser Games uses Verse-Run (Verse Man); older "Dino Runner" label is superseded.

Course facts (hours = days × 2):
- **Think Digital:** 40 h. Logical, computational, problem-solving, systems thinking. Ages 11-16. Unplugged: no computers/phones/screens.
- **Browser Games:** 40 h. Learn web dev fundamentals by building one complete browser game (Verse-Run).
- **Computer Mathematics(DSA):** 80 h. Problem-solving, algorithms, data structures, optimisation. Language: Python.
- **Build Your Website:** 80 h. Frontend via continuous project. Flagship: Personal Portfolio Website. Tech: HTML, CSS, JavaScript, React, Vite, Material UI.
- **Build your BackEnd:** 120 h. Backend engineering, DB architecture, API dev, production readiness. Flagship: Personal Expense Manager. Tech: Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Postman, Pytest.
- **Build Your WebApp:** 160 h. End-to-end full-stack. Project: real-world Business Operations Management WebApp (students may choose own domain). Tech: React, Vite, Material UI, Python, FastAPI, PostgreSQL, SQLAlchemy, Alembic, JWT.

Sub-course day ranges (INFERRED from assessment days; confirm with owner before display): DSA 1-20 / 21-40 · Website 1-20 / 21-40 · BackEnd 1-20 / 21-40 / 41-60 · WebApp 1-20 / 21-40 / 41-60 / 61-80.

## 9. Content/asset checklist (owner supplies)
- Logo: original SVG/PNG. Favicon: from brand mark.
- Hi narrative: final text, sequence, visuals (owner-approved).
- Courses: six current workbook tabs only.
- Projects: confirmed list, roles, contributors, status, images, links.
- Stories: approved stories, bios, photos, permissions.
- Games: playable builds/source, thumbnails, descriptions, attribution, allowed download format.
- Socials: exact Instagram/LinkedIn/Facebook/X/YouTube URLs before icons are enabled.
- Contact: §5 values; verify label discrepancy before relabelling.
- Legal copy: only after data-flow audit + legal review.

## 10. Pending decisions (do not guess; ask in ONE batched list)
1. Launch language: English only or English/Tamil switcher.
2. Sticky header?
3. Featured game: manually curated or latest approved.
4. UI labels for beginner customisation layer + full-editor entry.
5. Game upload/submission backend in Phase 1 or deferred.
6. Live social profile URLs.
7. Final Hi story copy + visual sequence.
8. Confirmed projects, contributors, stories, media permissions.
9. Knock form fields, backend destination, spam protection, retention.
10. Verified postal address; map/directions embed?
11. Whether course prices/schedules/admissions/scholarships/IGNITE appear.

## 11. Implementation sequence
1. Repo audit (code, build, routes, assets, deps, live behaviour): report findings + risks.
2. IA + design proposal: routes, nav, page hierarchy, components, responsive system, content model.
3. Content/data prep: import curriculum; collect projects, stories, game metadata, contact/social links.
4. Global shell: header, footer, responsive nav, typography, colour system, shared layout.
5. Core pages: Hi, Curriculum + detail, Projects, Stories, Knock.
6. Games library + game pages ONLY after sandboxing, source immutability, download, moderation approach are agreed.
7. Privacy Policy + Terms from audited data flows + reviewed legal content.
8. QA: devices, a11y, SEO, performance, security, links, forms, game isolation, content accuracy.
9. Owner review/approval before production deploy.

## 12. Acceptance criteria
- 6 nav items in order, working on desktop + mobile; logo → Hi; no Home tab.
- Course names/durations/stages/sub-courses match §8; no old/obsolete course content.
- Projects only C-VERSE-involved, accurate role/status/attribution.
- Stories only approved real content; permissions recorded.
- Games: immutable original; isolated visitor edits; preview + download work; submissions moderated before publish.
- Contact actions hit correct WhatsApp/phone/email/website.
- Footer links to real Privacy/Terms pages matching implemented functionality.
- No fake testimonials/claims/stats/identities, broken buttons, or placeholder content.
- No horizontal overflow; keyboard nav + visible focus; alt text on images.
- Handover: architecture overview, setup/build/deploy steps, env vars, content-update instructions, known limitations.

## 13. Daily topics (seed data for content file; format: day. topic)

### Think Digital (20 listed)
1. The Black Box — Input, Process, Output (The Magic Machine); 2. The Human Robot — Sequencing and Precise Instructions; 3. The Blueprint — Decomposition and Modular Subtasks; 4. Pattern Detectives — Pattern Recognition and Prediction; 5. The Secret Ledger — State and Memory Tracking; 6. Recipes and Rules — Algorithms; 7. Fork in the Road — Conditions; 8. The Loop of Doom — Iteration; 9. The Secret Notation — Pseudocode; 10. The Master Debugger — Tracing and Error Correction; 11. The Library Challenge — Data Organisation; 12. The Needle in a Haystack – Searching Algorithms; 13. The Truth Table Lab — AND, OR, NOT; 14. Signal and Noise — Filtering Data; 15. Cause and Effect — Feedback Loops and Systems Thinking; 16. Walk in Their Shoes — Empathy and Root Problem; 17. Blueprint the Fix — Flowcharts and Decision Trees; 18. Low-Fidelity Prototyping – Building Solutions; 19. Stress Test – Testing and Improvements; 20. Innovation Showcase — Capstone Presentation and Demonstration

### Browser Games (20 listed)
1. Introduction to Computers, Browsers and How Websites Work; 2. HTML — Structure of a Web Page; 3. CSS — Styling and Visual Design; 4. CSS — Positioning, Layout and Animations; 5. JavaScript — Introduction, Variables and Browser Events; 6. Variables and Data Types; 7. Operators and Conditional Statements; 8. Functions and Reusable Logic; 9. Keyboard Events and Player Controls; 10. Random Numbers and Arrays; 11. Timers and Game Loops; 12. Player Movement and Position; 13. Collision Detection; 14. Game States — Start, Play and Game Over; 15. Score System and Increasing Difficulty; 16. Advanced Game Features and Obstacles; 17. Sound Effects and Visual Effects; 18. Responsive Design and Mobile Controls; 19. Testing, Debugging and Game Improvements; 20. Deployment, Final Showcase and Game Demonstration

### Computer Mathematics(DSA) (40 listed)
1. Introduction to DSA and Problem-Solving; 2. Algorithms and Flowcharts; 3. Python Programming Revision; 4. Time and Space Complexity; 5. Big O Notation; 6. Arrays and Python Lists; 7. Array Traversal and Operations; 8. Two-Dimensional Arrays and Matrices; 9. Strings and String Operations; 10. Array and String Problem Patterns; 11. Linear Search; 12. Binary Search; 13. Bubble Sort and Selection Sort; 14. Insertion Sort; 15. Merge Sort and Sorting Complexity; 16. Brute Force vs Optimisation; 17. Two Pointers Technique; 18. Sliding Window Technique; 19. Prefix Sums and Frequency Counting; 20. Foundation Assessment & Mini Challenge; 21. Linked Lists and Nodes; 22. Singly and Doubly Linked Lists; 23. Stack – LIFO Principle; 24. Stack Applications; 25. Queue – FIFO Principle; 26. Hash Tables and Dictionaries; 27. Sets and Hashing; 28. Recursion Fundamentals; 29. Call Stack and Recursive Problems; 30. Backtracking Introduction; 31. Tree Fundamentals and Terminology; 32. Binary Trees and Traversals; 33. Binary Search Trees; 34. Heaps and Priority Queues; 35. Tree and Heap Problems; 36. Graph Fundamentals and Representations; 37. Graph Traversal – BFS and DFS; 38. Shortest Path Introduction – Dijkstra; 39. Integrated DSA Problem-Solving; 40. Final Assessment & DSA Showcase

### Build Your Website (40 listed)
1. Introduction to Web Development and Browsers; 2. HTML Fundamentals and Page Structure; 3. CSS Fundamentals and Styling; 4. JavaScript Fundamentals and DOM; 5. Portfolio Requirements and Project Blueprint; 6. Modern JavaScript — Variables and Data Types; 7. Arrays and Objects; 8. ES6+ Features — Destructuring and Spread; 9. JavaScript Modules and Error Handling; 10. Asynchronous JavaScript and Fetch API; 11. React Introduction and Vite Setup; 12. JSX and Components; 13. Props and Component Reusability; 14. Component Architecture; 15. Portfolio React Structure; 16. Event Handling in React; 17. useState Hook; 18. Conditional Rendering; 19. Controlled Forms and Validation; 20. React Fundamentals Assessment and Project Milestone; 21. Lists & Keys; 22. Forms Engineering; 23. Component Communication; 24. React Hooks; 25. Custom Hooks & Refactoring; 26. React Router Introduction; 27. Navigation and Dynamic Routes; 28. HTTP and API Integration; 29. Loading and Error States; 30. API-Driven Portfolio Features; 31. Material UI Introduction; 32. Material UI Components; 33. Theming and Customisation; 34. Responsive Web Design; 35. Accessibility and UI Improvements; 36. Testing and Debugging; 37. Performance Optimisation; 38. Git and GitHub; 39. Website Deployment; 40. Final Portfolio Showcase and Assessment

### Build your BackEnd (60 listed)
1. Introduction to Backend Development; 2. HTTP Protocol and Request-Response Cycle; 3. REST API and JSON; 4. Introduction to FastAPI and Environment Setup; 5. Postman and First API; 6. FastAPI Routes and Endpoints; 7. HTTP Methods; 8. Path and Query Parameters; 9. Pydantic Models and Validation; 10. API Responses and Status Codes; 11. Python OOP Revision; 12. Controllers and Services; 13. CRUD Operations; 14. Error Handling and Exceptions; 15. API Documentation with Swagger; 16. Project Requirement Analysis; 17. Entity and API Identification; 18. API Design and Implementation; 19. Backend Project Integration; 20. Backend Foundations Assessment; 21. PostgreSQL Introduction; 22. SQL Queries and Database Operations; 23. Database CRUD Integration; 24. Relationships and Constraints; 25. Connecting PostgreSQL with FastAPI; 26. Introduction to SQLAlchemy ORM; 27. SQLAlchemy Models; 28. Database Sessions and CRUD; 29. Relationships Using ORM; 30. Database Migrations with Alembic; 31. Layered Backend Architecture; 32. Repository Pattern; 33. Dependency Injection; 34. Configuration and Environment Management; 35. API Standards, Pagination and Filtering; 36. Database-Driven Project Development; 37. Advanced CRUD Integration; 38. API and Database Testing; 39. Architecture Review and Improvements; 40. Database & API Architecture Assessment; 41. Authentication Fundamentals; 42. Password Hashing and Security; 43. JWT Authentication; 44. Protected APIs; 45. Role-Based Access Control (RBAC); 46. API Security Fundamentals; 47. CORS & Secure Configuration; 48. File Handling; 49. Background Tasks & Notifications; 50. Advanced API Workflows; 51. Testing with Pytest; 52. API Testing; 53. Database Testing; 54. Performance and Optimisation; 55. Logging and Monitoring; 56. Production Preparation; 57. Deployment Fundamentals; 58. Production API Documentation; 59. Final Testing & Bug Fixing; 60. Final Project Showcase

### Build Your WebApp (79 listed)
1. Introduction to Product Development and Problem Discovery; 2. Requirement Gathering; 3. User Roles and Use Cases; 4. Workflow Identification; 5. MVP Planning; 6. UI/UX Fundamentals; 7. Wireframing; 8. Design Systems and Components; 9. Responsive Design; 10. Interactive Prototype; 11. Full-Stack Architecture; 12. Entity Identification; 13. ER Diagrams and Database Design; 14. API Contract Design; 15. Technical Planning; 16. React and Vite Project Setup; 17. Material UI Integration; 18. Component Structure and Architecture; 19. React Router; 20. Frontend Implementation Milestone; 21. PostgreSQL Database Schema; 22. Relationships and Constraints; 23. SQLAlchemy ORM Integration; 24. Alembic Migrations; 25. Database CRUD Operations; 26. FastAPI Backend Structure; 27. API Implementation; 28. Business Logic and Services; 29. Error Handling; 30. API Documentation; 31. HTTP Communication; 32. Frontend API Integration; 33. Dynamic Data Rendering; 34. Forms and Backend Submission; 35. Full-Stack Workflow; 36. Full-Stack Integration; 37. End-to-End CRUD; 38. Integration Testing; 39. Bug Fixing and Improvements; 40. Data & Backend Integration Assessment; 41. User Registration; 42. Password Hashing; 43. JWT Authentication; 44. Frontend Authentication; 45. User Profile Management; 46. Authorisation Fundamentals; 47. Role-Based Access Control; 48. Protected Backend APIs; 49. Protected Frontend Pages; 50. Multi-User Testing; 51. Business Workflow Engineering; 52. Notification Integration; 53. File Uploads; 54. Search and Filtering; 55. Reports and Dashboard; 56. Advanced Application Integration; 57. Database Transactions; 58. User Experience Improvements; 59. Application Review; 60. Application Engineering Assessment; 61. Software Testing Fundamentals; 62. Backend Testing; 63. Frontend Testing; 65. Bug Tracking and Fixing; 66. Application Security Review; 67. Secrets and Configuration; 68. Database Performance; 69. Frontend Performance; 70. Reliability and Logging; 71. Production Architecture; 72. Frontend Deployment; 73. Backend Deployment; 74. Database Deployment; 75. Production Integration; 76. Production Testing; 77. Final Bug Fixes; 78. Documentation and Handover; 79. Final Presentation Preparation; 80. Final WebApp Showcase and Assessment
> Source note: Build Your WebApp lists days 1-63 and 65-80; **Day 64 is missing in the source workbook**. Do not invent it; confirm with owner.
