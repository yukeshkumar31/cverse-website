import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const L = (en, ta) => ({ en, ta })

const thinkDigitalDays = [
  ['The Black Box — Input, Process, Output (The Magic Machine)', 'கருப்புப் பெட்டி — உள்ளீடு, செயல்முறை, வெளியீடு (மேஜிக் மெஷின்)'],
  ['The Human Robot — Sequencing and Precise Instructions', 'மனித ரோபோ — வரிசை மற்றும் துல்லியமான அறிவுறுத்தல்கள்'],
  ['The Blueprint — Decomposition and Modular Subtasks', 'வரைபடம் — பிரித்தல் மற்றும் தொகுதிப் பணிகள்'],
  ['Pattern Detectives — Pattern Recognition and Prediction', 'வடிவ துப்பறிவாளர்கள் — வடிவ அறிதல் மற்றும் கணிப்பு'],
  ['The Secret Ledger — State and Memory Tracking', 'ரகசிய பதிவேடு — நிலை மற்றும் நினைவக கண்காணிப்பு'],
  ['Recipes and Rules — Algorithms', 'சமையல் குறிப்புகளும் விதிகளும் — அல்காரிதம்கள்'],
  ['Fork in the Road — Conditions', 'பாதையில் பிரிவு — நிபந்தனைகள்'],
  ['The Loop of Doom — Iteration', 'மீளும் சுழற்சி — மறுசெயல்'],
  ['The Secret Notation — Pseudocode', 'ரகசிய குறியீடு — போலிக்குறியீடு'],
  ['The Master Debugger — Tracing and Error Correction', 'பிழைத்திருத்த நிபுணர் — தடமறிதல் மற்றும் பிழை திருத்தம்'],
  ['The Library Challenge — Data Organisation', 'நூலக சவால் — தரவு ஒழுங்கமைப்பு'],
  ['The Needle in a Haystack – Searching Algorithms', 'வைக்கோலில் ஊசி – தேடல் அல்காரிதம்கள்'],
  ['The Truth Table Lab — AND, OR, NOT', 'உண்மை அட்டவணை ஆய்வகம் — AND, OR, NOT'],
  ['Signal and Noise — Filtering Data', 'சமிக்ஞையும் இரைச்சலும் — தரவு வடிகட்டல்'],
  ['Cause and Effect — Feedback Loops and Systems Thinking', 'காரணமும் விளைவும் — பின்னூட்ட சுழற்சிகளும் அமைப்பு சிந்தனையும்'],
  ['Walk in Their Shoes — Empathy and Root Problem', 'அவர்கள் இடத்தில் நின்று பார் — பரிவும் மூலப் பிரச்சினையும்'],
  ['Blueprint the Fix — Flowcharts and Decision Trees', 'தீர்வுக்கான வரைபடம் — ஓட்டப்படங்களும் முடிவு மரங்களும்'],
  ['Low-Fidelity Prototyping – Building Solutions', 'எளிய மாதிரி உருவாக்கம் – தீர்வுகளைக் கட்டுதல்'],
  ['Stress Test – Testing and Improvements', 'அழுத்தச் சோதனை – சோதனையும் மேம்பாடும்'],
  ['Innovation Showcase — Capstone Presentation and Demonstration', 'புத்தாக்கக் காட்சி — இறுதி விளக்கக்காட்சி'],
]

const browserGamesDays = [
  ['Introduction to Computers, Browsers and How Websites Work', 'கணினிகள், உலாவிகள் மற்றும் வலைத்தளங்கள் எப்படி இயங்குகின்றன'],
  ['HTML — Structure of a Web Page', 'HTML — வலைப்பக்கத்தின் அமைப்பு'],
  ['CSS — Styling and Visual Design', 'CSS — பாணியும் காட்சி வடிவமைப்பும்'],
  ['CSS — Positioning, Layout and Animations', 'CSS — நிலைப்படுத்தல், தளவமைப்பு மற்றும் அசைவூட்டங்கள்'],
  ['JavaScript — Introduction, Variables and Browser Events', 'JavaScript — அறிமுகம், மாறிகள் மற்றும் உலாவி நிகழ்வுகள்'],
  ['Variables and Data Types', 'மாறிகளும் தரவு வகைகளும்'],
  ['Operators and Conditional Statements', 'இயக்கிகளும் நிபந்தனைக் கூற்றுகளும்'],
  ['Functions and Reusable Logic', 'செயற்கூறுகளும் மீண்டும் பயன்படும் தர்க்கமும்'],
  ['Keyboard Events and Player Controls', 'விசைப்பலகை நிகழ்வுகளும் வீரர் கட்டுப்பாடுகளும்'],
  ['Random Numbers and Arrays', 'சீரற்ற எண்களும் அணிகளும்'],
  ['Timers and Game Loops', 'நேரங்காட்டிகளும் விளையாட்டு சுழற்சிகளும்'],
  ['Player Movement and Position', 'வீரர் இயக்கமும் நிலையும்'],
  ['Collision Detection', 'மோதல் கண்டறிதல்'],
  ['Game States — Start, Play and Game Over', 'விளையாட்டு நிலைகள் — தொடக்கம், ஆட்டம், முடிவு'],
  ['Score System and Increasing Difficulty', 'மதிப்பெண் அமைப்பும் அதிகரிக்கும் கடினமும்'],
  ['Advanced Game Features and Obstacles', 'மேம்பட்ட விளையாட்டு அம்சங்களும் தடைகளும்'],
  ['Sound Effects and Visual Effects', 'ஒலி விளைவுகளும் காட்சி விளைவுகளும்'],
  ['Responsive Design and Mobile Controls', 'ஏற்பு வடிவமைப்பும் கைபேசி கட்டுப்பாடுகளும்'],
  ['Testing, Debugging and Game Improvements', 'சோதனை, பிழைத்திருத்தம் மற்றும் விளையாட்டு மேம்பாடு'],
  ['Deployment, Final Showcase and Game Demonstration', 'வெளியீடு, இறுதிக் காட்சி மற்றும் விளையாட்டு விளக்கம்'],
]

const dsaDays = [
  ['Introduction to DSA and Problem-Solving', 'DSA மற்றும் சிக்கல் தீர்வுக்கான அறிமுகம்'],
  ['Algorithms and Flowcharts', 'அல்காரிதம்களும் ஓட்டப்படங்களும்'],
  ['Python Programming Revision', 'Python நிரலாக்க மீள்பார்வை'],
  ['Time and Space Complexity', 'நேர மற்றும் இட சிக்கல்தன்மை'],
  ['Big O Notation', 'Big O குறியீடு'],
  ['Arrays and Python Lists', 'அணிகளும் Python பட்டியல்களும்'],
  ['Array Traversal and Operations', 'அணி உலாவலும் செயல்பாடுகளும்'],
  ['Two-Dimensional Arrays and Matrices', 'இருபரிமாண அணிகளும் அணிக்கோவைகளும்'],
  ['Strings and String Operations', 'சரங்களும் சர செயல்பாடுகளும்'],
  ['Array and String Problem Patterns', 'அணி மற்றும் சர சிக்கல் வடிவங்கள்'],
  ['Linear Search', 'நேரியல் தேடல்'],
  ['Binary Search', 'இருமத் தேடல்'],
  ['Bubble Sort and Selection Sort', 'குமிழி வரிசையாக்கமும் தேர்வு வரிசையாக்கமும்'],
  ['Insertion Sort', 'செருகல் வரிசையாக்கம்'],
  ['Merge Sort and Sorting Complexity', 'இணைப்பு வரிசையாக்கமும் வரிசையாக்க சிக்கல்தன்மையும்'],
  ['Brute Force vs Optimisation', 'முழுமுயற்சி மற்றும் மேம்படுத்தல்'],
  ['Two Pointers Technique', 'இரு சுட்டி நுட்பம்'],
  ['Sliding Window Technique', 'நகரும் சாளர நுட்பம்'],
  ['Prefix Sums and Frequency Counting', 'முன்னொட்டு கூட்டல்களும் அதிர்வெண் எண்ணிக்கையும்'],
  ['Foundation Assessment & Mini Challenge', 'அடிப்படை மதிப்பீடு மற்றும் சிறு சவால்'],
  ['Linked Lists and Nodes', 'இணைப்புப் பட்டியல்களும் கணுக்களும்'],
  ['Singly and Doubly Linked Lists', 'ஒற்றை மற்றும் இரட்டை இணைப்புப் பட்டியல்கள்'],
  ['Stack – LIFO Principle', 'அடுக்கு – LIFO கொள்கை'],
  ['Stack Applications', 'அடுக்கு பயன்பாடுகள்'],
  ['Queue – FIFO Principle', 'வரிசை – FIFO கொள்கை'],
  ['Hash Tables and Dictionaries', 'ஹாஷ் அட்டவணைகளும் அகராதிகளும்'],
  ['Sets and Hashing', 'கணங்களும் ஹாஷிங்கும்'],
  ['Recursion Fundamentals', 'மறுசுழற்சி அடிப்படைகள்'],
  ['Call Stack and Recursive Problems', 'அழைப்பு அடுக்கும் மறுசுழற்சி சிக்கல்களும்'],
  ['Backtracking Introduction', 'பின்நோக்கிச் செல்லும் முறை அறிமுகம்'],
  ['Tree Fundamentals and Terminology', 'மர அடிப்படைகளும் சொற்களும்'],
  ['Binary Trees and Traversals', 'இரும மரங்களும் உலாவல்களும்'],
  ['Binary Search Trees', 'இருமத் தேடல் மரங்கள்'],
  ['Heaps and Priority Queues', 'குவியல்களும் முன்னுரிமை வரிசைகளும்'],
  ['Tree and Heap Problems', 'மர மற்றும் குவியல் சிக்கல்கள்'],
  ['Graph Fundamentals and Representations', 'வரைபட அடிப்படைகளும் பிரதிநிதித்துவங்களும்'],
  ['Graph Traversal – BFS and DFS', 'வரைபட உலாவல் – BFS மற்றும் DFS'],
  ['Shortest Path Introduction – Dijkstra', 'குறுகிய பாதை அறிமுகம் – Dijkstra'],
  ['Integrated DSA Problem-Solving', 'ஒருங்கிணைந்த DSA சிக்கல் தீர்வு'],
  ['Final Assessment & DSA Showcase', 'இறுதி மதிப்பீடு மற்றும் DSA காட்சி'],
]

const websiteDays = [
  ['Introduction to Web Development and Browsers', 'வலை மேம்பாடு மற்றும் உலாவிகள் அறிமுகம்'],
  ['HTML Fundamentals and Page Structure', 'HTML அடிப்படைகளும் பக்க அமைப்பும்'],
  ['CSS Fundamentals and Styling', 'CSS அடிப்படைகளும் பாணியும்'],
  ['JavaScript Fundamentals and DOM', 'JavaScript அடிப்படைகளும் DOM-உம்'],
  ['Portfolio Requirements and Project Blueprint', 'போர்ட்ஃபோலியோ தேவைகளும் திட்ட வரைபடமும்'],
  ['Modern JavaScript — Variables and Data Types', 'நவீன JavaScript — மாறிகளும் தரவு வகைகளும்'],
  ['Arrays and Objects', 'அணிகளும் பொருள்களும்'],
  ['ES6+ Features — Destructuring and Spread', 'ES6+ அம்சங்கள் — பிரித்தலும் பரவலும்'],
  ['JavaScript Modules and Error Handling', 'JavaScript தொகுதிகளும் பிழை கையாளுதலும்'],
  ['Asynchronous JavaScript and Fetch API', 'ஒத்திசைவற்ற JavaScript மற்றும் Fetch API'],
  ['React Introduction and Vite Setup', 'React அறிமுகமும் Vite அமைப்பும்'],
  ['JSX and Components', 'JSX மற்றும் கூறுகள்'],
  ['Props and Component Reusability', 'Props மற்றும் கூறு மறுபயன்பாடு'],
  ['Component Architecture', 'கூறு கட்டமைப்பு'],
  ['Portfolio React Structure', 'போர்ட்ஃபோலியோ React அமைப்பு'],
  ['Event Handling in React', 'React-இல் நிகழ்வு கையாளுதல்'],
  ['useState Hook', 'useState Hook'],
  ['Conditional Rendering', 'நிபந்தனை காட்சி'],
  ['Controlled Forms and Validation', 'கட்டுப்படுத்தப்பட்ட படிவங்களும் சரிபார்ப்பும்'],
  ['React Fundamentals Assessment and Project Milestone', 'React அடிப்படை மதிப்பீடு மற்றும் திட்ட மைல்கல்'],
  ['Lists & Keys', 'பட்டியல்களும் விசைகளும்'],
  ['Forms Engineering', 'படிவப் பொறியியல்'],
  ['Component Communication', 'கூறுகளுக்கிடையேயான தொடர்பு'],
  ['React Hooks', 'React Hooks'],
  ['Custom Hooks & Refactoring', 'தனிப்பயன் Hooks மற்றும் மறுசீரமைப்பு'],
  ['React Router Introduction', 'React Router அறிமுகம்'],
  ['Navigation and Dynamic Routes', 'வழிசெலுத்தலும் இயங்குநிலை பாதைகளும்'],
  ['HTTP and API Integration', 'HTTP மற்றும் API ஒருங்கிணைப்பு'],
  ['Loading and Error States', 'ஏற்றும் மற்றும் பிழை நிலைகள்'],
  ['API-Driven Portfolio Features', 'API அடிப்படையிலான போர்ட்ஃபோலியோ அம்சங்கள்'],
  ['Material UI Introduction', 'Material UI அறிமுகம்'],
  ['Material UI Components', 'Material UI கூறுகள்'],
  ['Theming and Customisation', 'தீம் மற்றும் தனிப்பயனாக்கம்'],
  ['Responsive Web Design', 'ஏற்பு வலை வடிவமைப்பு'],
  ['Accessibility and UI Improvements', 'அணுகலும் UI மேம்பாடும்'],
  ['Testing and Debugging', 'சோதனையும் பிழைத்திருத்தமும்'],
  ['Performance Optimisation', 'செயல்திறன் மேம்படுத்தல்'],
  ['Git and GitHub', 'Git மற்றும் GitHub'],
  ['Website Deployment', 'வலைத்தள வெளியீடு'],
  ['Final Portfolio Showcase and Assessment', 'இறுதி போர்ட்ஃபோலியோ காட்சி மற்றும் மதிப்பீடு'],
]

const backendDays = [
  ['Introduction to Backend Development', 'பின்தள மேம்பாட்டு அறிமுகம்'],
  ['HTTP Protocol and Request-Response Cycle', 'HTTP நெறிமுறையும் கோரிக்கை-பதில் சுழற்சியும்'],
  ['REST API and JSON', 'REST API மற்றும் JSON'],
  ['Introduction to FastAPI and Environment Setup', 'FastAPI அறிமுகமும் சூழல் அமைப்பும்'],
  ['Postman and First API', 'Postman மற்றும் முதல் API'],
  ['FastAPI Routes and Endpoints', 'FastAPI பாதைகளும் முனைகளும்'],
  ['HTTP Methods', 'HTTP முறைகள்'],
  ['Path and Query Parameters', 'பாதை மற்றும் வினவல் அளவுருக்கள்'],
  ['Pydantic Models and Validation', 'Pydantic மாதிரிகளும் சரிபார்ப்பும்'],
  ['API Responses and Status Codes', 'API பதில்களும் நிலைக் குறியீடுகளும்'],
  ['Python OOP Revision', 'Python OOP மீள்பார்வை'],
  ['Controllers and Services', 'கட்டுப்படுத்திகளும் சேவைகளும்'],
  ['CRUD Operations', 'CRUD செயல்பாடுகள்'],
  ['Error Handling and Exceptions', 'பிழை கையாளுதலும் விதிவிலக்குகளும்'],
  ['API Documentation with Swagger', 'Swagger மூலம் API ஆவணப்படுத்தல்'],
  ['Project Requirement Analysis', 'திட்டத் தேவை பகுப்பாய்வு'],
  ['Entity and API Identification', 'பொருள் மற்றும் API அடையாளம்'],
  ['API Design and Implementation', 'API வடிவமைப்பும் செயலாக்கமும்'],
  ['Backend Project Integration', 'பின்தள திட்ட ஒருங்கிணைப்பு'],
  ['Backend Foundations Assessment', 'பின்தள அடிப்படை மதிப்பீடு'],
  ['PostgreSQL Introduction', 'PostgreSQL அறிமுகம்'],
  ['SQL Queries and Database Operations', 'SQL வினவல்களும் தரவுத்தள செயல்பாடுகளும்'],
  ['Database CRUD Integration', 'தரவுத்தள CRUD ஒருங்கிணைப்பு'],
  ['Relationships and Constraints', 'உறவுகளும் கட்டுப்பாடுகளும்'],
  ['Connecting PostgreSQL with FastAPI', 'PostgreSQL-ஐ FastAPI உடன் இணைத்தல்'],
  ['Introduction to SQLAlchemy ORM', 'SQLAlchemy ORM அறிமுகம்'],
  ['SQLAlchemy Models', 'SQLAlchemy மாதிரிகள்'],
  ['Database Sessions and CRUD', 'தரவுத்தள அமர்வுகளும் CRUD-உம்'],
  ['Relationships Using ORM', 'ORM மூலம் உறவுகள்'],
  ['Database Migrations with Alembic', 'Alembic மூலம் தரவுத்தள இடம்பெயர்வுகள்'],
  ['Layered Backend Architecture', 'அடுக்கு பின்தள கட்டமைப்பு'],
  ['Repository Pattern', 'Repository முறை'],
  ['Dependency Injection', 'சார்பு உட்செலுத்தல்'],
  ['Configuration and Environment Management', 'கட்டமைப்பும் சூழல் மேலாண்மையும்'],
  ['API Standards, Pagination and Filtering', 'API தரநிலைகள், பக்கமாக்கல் மற்றும் வடிகட்டல்'],
  ['Database-Driven Project Development', 'தரவுத்தள அடிப்படையிலான திட்ட மேம்பாடு'],
  ['Advanced CRUD Integration', 'மேம்பட்ட CRUD ஒருங்கிணைப்பு'],
  ['API and Database Testing', 'API மற்றும் தரவுத்தள சோதனை'],
  ['Architecture Review and Improvements', 'கட்டமைப்பு மதிப்பாய்வும் மேம்பாடும்'],
  ['Database & API Architecture Assessment', 'தரவுத்தள மற்றும் API கட்டமைப்பு மதிப்பீடு'],
  ['Authentication Fundamentals', 'அங்கீகார அடிப்படைகள்'],
  ['Password Hashing and Security', 'கடவுச்சொல் ஹாஷிங்கும் பாதுகாப்பும்'],
  ['JWT Authentication', 'JWT அங்கீகாரம்'],
  ['Protected APIs', 'பாதுகாக்கப்பட்ட APIகள்'],
  ['Role-Based Access Control (RBAC)', 'பங்கு அடிப்படையிலான அணுகல் கட்டுப்பாடு (RBAC)'],
  ['API Security Fundamentals', 'API பாதுகாப்பு அடிப்படைகள்'],
  ['CORS & Secure Configuration', 'CORS மற்றும் பாதுகாப்பான கட்டமைப்பு'],
  ['File Handling', 'கோப்பு கையாளுதல்'],
  ['Background Tasks & Notifications', 'பின்னணிப் பணிகளும் அறிவிப்புகளும்'],
  ['Advanced API Workflows', 'மேம்பட்ட API பணிப்பாய்வுகள்'],
  ['Testing with Pytest', 'Pytest மூலம் சோதனை'],
  ['API Testing', 'API சோதனை'],
  ['Database Testing', 'தரவுத்தள சோதனை'],
  ['Performance and Optimisation', 'செயல்திறனும் மேம்படுத்தலும்'],
  ['Logging and Monitoring', 'பதிவும் கண்காணிப்பும்'],
  ['Production Preparation', 'தயாரிப்புக்கான தயாரிப்பு'],
  ['Deployment Fundamentals', 'வெளியீட்டு அடிப்படைகள்'],
  ['Production API Documentation', 'தயாரிப்பு API ஆவணப்படுத்தல்'],
  ['Final Testing & Bug Fixing', 'இறுதிச் சோதனையும் பிழைத் திருத்தமும்'],
  ['Final Project Showcase', 'இறுதித் திட்டக் காட்சி'],
]

const webappDays = [
  [1, 'Introduction to Product Development and Problem Discovery', 'தயாரிப்பு மேம்பாடும் சிக்கல் கண்டறிதலும்'],
  [2, 'Requirement Gathering', 'தேவைகளைச் சேகரித்தல்'],
  [3, 'User Roles and Use Cases', 'பயனர் பங்குகளும் பயன்பாட்டு நிகழ்வுகளும்'],
  [4, 'Workflow Identification', 'பணிப்பாய்வு அடையாளம்'],
  [5, 'MVP Planning', 'MVP திட்டமிடல்'],
  [6, 'UI/UX Fundamentals', 'UI/UX அடிப்படைகள்'],
  [7, 'Wireframing', 'கம்பிச்சட்ட வரைவு'],
  [8, 'Design Systems and Components', 'வடிவமைப்பு அமைப்புகளும் கூறுகளும்'],
  [9, 'Responsive Design', 'ஏற்பு வடிவமைப்பு'],
  [10, 'Interactive Prototype', 'ஊடாடும் மாதிரி'],
  [11, 'Full-Stack Architecture', 'முழு அடுக்கு கட்டமைப்பு'],
  [12, 'Entity Identification', 'பொருள் அடையாளம்'],
  [13, 'ER Diagrams and Database Design', 'ER வரைபடங்களும் தரவுத்தள வடிவமைப்பும்'],
  [14, 'API Contract Design', 'API ஒப்பந்த வடிவமைப்பு'],
  [15, 'Technical Planning', 'தொழில்நுட்பத் திட்டமிடல்'],
  [16, 'React and Vite Project Setup', 'React மற்றும் Vite திட்ட அமைப்பு'],
  [17, 'Material UI Integration', 'Material UI ஒருங்கிணைப்பு'],
  [18, 'Component Structure and Architecture', 'கூறு அமைப்பும் கட்டமைப்பும்'],
  [19, 'React Router', 'React Router'],
  [20, 'Frontend Implementation Milestone', 'முன்தள செயலாக்க மைல்கல்'],
  [21, 'PostgreSQL Database Schema', 'PostgreSQL தரவுத்தள திட்டம்'],
  [22, 'Relationships and Constraints', 'உறவுகளும் கட்டுப்பாடுகளும்'],
  [23, 'SQLAlchemy ORM Integration', 'SQLAlchemy ORM ஒருங்கிணைப்பு'],
  [24, 'Alembic Migrations', 'Alembic இடம்பெயர்வுகள்'],
  [25, 'Database CRUD Operations', 'தரவுத்தள CRUD செயல்பாடுகள்'],
  [26, 'FastAPI Backend Structure', 'FastAPI பின்தள அமைப்பு'],
  [27, 'API Implementation', 'API செயலாக்கம்'],
  [28, 'Business Logic and Services', 'வணிக தர்க்கமும் சேவைகளும்'],
  [29, 'Error Handling', 'பிழை கையாளுதல்'],
  [30, 'API Documentation', 'API ஆவணப்படுத்தல்'],
  [31, 'HTTP Communication', 'HTTP தொடர்பு'],
  [32, 'Frontend API Integration', 'முன்தள API ஒருங்கிணைப்பு'],
  [33, 'Dynamic Data Rendering', 'இயங்குநிலை தரவு காட்சி'],
  [34, 'Forms and Backend Submission', 'படிவங்களும் பின்தள சமர்ப்பிப்பும்'],
  [35, 'Full-Stack Workflow', 'முழு அடுக்கு பணிப்பாய்வு'],
  [36, 'Full-Stack Integration', 'முழு அடுக்கு ஒருங்கிணைப்பு'],
  [37, 'End-to-End CRUD', 'முழுமையான CRUD'],
  [38, 'Integration Testing', 'ஒருங்கிணைப்புச் சோதனை'],
  [39, 'Bug Fixing and Improvements', 'பிழைத் திருத்தமும் மேம்பாடும்'],
  [40, 'Data & Backend Integration Assessment', 'தரவு மற்றும் பின்தள ஒருங்கிணைப்பு மதிப்பீடு'],
  [41, 'User Registration', 'பயனர் பதிவு'],
  [42, 'Password Hashing', 'கடவுச்சொல் ஹாஷிங்'],
  [43, 'JWT Authentication', 'JWT அங்கீகாரம்'],
  [44, 'Frontend Authentication', 'முன்தள அங்கீகாரம்'],
  [45, 'User Profile Management', 'பயனர் சுயவிவர மேலாண்மை'],
  [46, 'Authorisation Fundamentals', 'அனுமதி அடிப்படைகள்'],
  [47, 'Role-Based Access Control', 'பங்கு அடிப்படையிலான அணுகல் கட்டுப்பாடு'],
  [48, 'Protected Backend APIs', 'பாதுகாக்கப்பட்ட பின்தள APIகள்'],
  [49, 'Protected Frontend Pages', 'பாதுகாக்கப்பட்ட முன்தளப் பக்கங்கள்'],
  [50, 'Multi-User Testing', 'பல பயனர் சோதனை'],
  [51, 'Business Workflow Engineering', 'வணிகப் பணிப்பாய்வு பொறியியல்'],
  [52, 'Notification Integration', 'அறிவிப்பு ஒருங்கிணைப்பு'],
  [53, 'File Uploads', 'கோப்பு பதிவேற்றங்கள்'],
  [54, 'Search and Filtering', 'தேடலும் வடிகட்டலும்'],
  [55, 'Reports and Dashboard', 'அறிக்கைகளும் முகப்புப் பலகையும்'],
  [56, 'Advanced Application Integration', 'மேம்பட்ட பயன்பாட்டு ஒருங்கிணைப்பு'],
  [57, 'Database Transactions', 'தரவுத்தள பரிவர்த்தனைகள்'],
  [58, 'User Experience Improvements', 'பயனர் அனுபவ மேம்பாடுகள்'],
  [59, 'Application Review', 'பயன்பாட்டு மதிப்பாய்வு'],
  [60, 'Application Engineering Assessment', 'பயன்பாட்டுப் பொறியியல் மதிப்பீடு'],
  [61, 'Software Testing Fundamentals', 'மென்பொருள் சோதனை அடிப்படைகள்'],
  [62, 'Backend Testing', 'பின்தளச் சோதனை'],
  [63, 'Frontend Testing', 'முன்தளச் சோதனை'],
  [65, 'Bug Tracking and Fixing', 'பிழை கண்காணிப்பும் திருத்தமும்'],
  [66, 'Application Security Review', 'பயன்பாட்டுப் பாதுகாப்பு மதிப்பாய்வு'],
  [67, 'Secrets and Configuration', 'ரகசியங்களும் கட்டமைப்பும்'],
  [68, 'Database Performance', 'தரவுத்தள செயல்திறன்'],
  [69, 'Frontend Performance', 'முன்தள செயல்திறன்'],
  [70, 'Reliability and Logging', 'நம்பகத்தன்மையும் பதிவும்'],
  [71, 'Production Architecture', 'தயாரிப்பு கட்டமைப்பு'],
  [72, 'Frontend Deployment', 'முன்தள வெளியீடு'],
  [73, 'Backend Deployment', 'பின்தள வெளியீடு'],
  [74, 'Database Deployment', 'தரவுத்தள வெளியீடு'],
  [75, 'Production Integration', 'தயாரிப்பு ஒருங்கிணைப்பு'],
  [76, 'Production Testing', 'தயாரிப்புச் சோதனை'],
  [77, 'Final Bug Fixes', 'இறுதிப் பிழைத் திருத்தங்கள்'],
  [78, 'Documentation and Handover', 'ஆவணப்படுத்தலும் ஒப்படைப்பும்'],
  [79, 'Final Presentation Preparation', 'இறுதி விளக்கக்காட்சித் தயாரிப்பு'],
  [80, 'Final WebApp Showcase and Assessment', 'இறுதி WebApp காட்சி மற்றும் மதிப்பீடு'],
]

const daysFromPairs = (pairs) =>
  pairs.map((pair, i) => ({
    day: i + 1,
    topic: L(pair[0], pair[1]),
  }))

const daysFromNumbered = (rows) =>
  rows.map(([day, en, ta]) => ({
    day,
    topic: L(en, ta),
  }))

const content = {
  brand: {
    name: 'C-VERSE',
    tagline: L('THINK. BUILD. EVOLVE.', 'THINK. BUILD. EVOLVE.'),
    secondary: L("Let's Fun-Code.", "Let's Fun-Code."),
    positioning: L(
      'A fun-learning technology platform and a bridge between education and IT.',
      'மகிழ்ச்சியான கற்றல் தொழில்நுட்ப தளம்; கல்விக்கும் IT-க்கும் இடையிலான பாலம்.'
    ),
    mission: L(
      'Democratize the power to build technology.',
      'தொழில்நுட்பத்தை உருவாக்கும் ஆற்றலை அனைவருக்கும் கொண்டு சேர்ப்பது.'
    ),
    vision: L(
      'Bridge education and execution so learners become thinkers, builders, and innovators.',
      'கல்வியையும் செயலாக்கத்தையும் இணைத்து, கற்பவர்கள் சிந்திப்பவர்களாகவும் உருவாக்குபவர்களாகவும் புத்தாக்குநர்களாகவும் மாறச் செய்வது.'
    ),
    audience: L(
      'School students, college students, beginners, parents, and the public.',
      'பள்ளி மாணவர்கள், கல்லூரி மாணவர்கள், தொடக்கநிலையினர், பெற்றோர் மற்றும் பொதுமக்கள்.'
    ),
    logoSrc: '/logo.png',
    logoAlt: L('C-VERSE', 'C-VERSE'),
  },
  nav: {
    skip: L('Skip to content', 'உள்ளடக்கத்திற்குச் செல்'),
    menu: L('Open menu', 'மெனு திற'),
    close: L('Close menu', 'மெனு மூடு'),
    items: [
      { id: 'hi', path: '/', label: L('Hi', 'Hi') },
      { id: 'curriculum', path: '/curriculum', label: L('Curriculum', 'பாடத்திட்டம்') },
      { id: 'projects', path: '/projects', label: L('Projects', 'திட்டங்கள்') },
      { id: 'stories', path: '/stories', label: L('Stories', 'கதைகள்') },
      { id: 'games', path: '/games', label: L('Games', 'விளையாட்டுகள்') },
      { id: 'knock', path: '/knock', label: L('Knock', 'Knock') },
    ],
  },
  footer: {
    explore: L('Explore', 'ஆராயுங்கள்'),
    connect: L('Connect', 'இணைக'),
    rights: L('© 2026 C-VERSE. All rights reserved.', '© 2026 C-VERSE. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'),
    privacy: L('Privacy Policy', 'தனியுரிமைக் கொள்கை'),
    terms: L('Terms', 'விதிமுறைகள்'),
  },
  theme: {
    toLight: L('Switch to light theme', 'ஒளி தோற்றத்திற்கு மாற்று'),
    toDark: L('Switch to dark theme', 'இருள் தோற்றத்திற்கு மாற்று'),
  },
  seo: {
    siteUrl: 'https://cverse.co.in',
    hi: {
      title: L('Hi · C-VERSE', 'Hi · C-VERSE'),
      description: L(
        'C-VERSE is a fun-learning technology platform. THINK. BUILD. EVOLVE.',
        'C-VERSE ஒரு மகிழ்ச்சியான கற்றல் தொழில்நுட்ப தளம். THINK. BUILD. EVOLVE.'
      ),
    },
    curriculum: {
      title: L('Curriculum · C-VERSE', 'பாடத்திட்டம் · C-VERSE'),
      description: L(
        'Six C-VERSE courses from Think Digital to Build Your WebApp.',
        'Think Digital முதல் Build Your WebApp வரை ஆறு C-VERSE படிப்புகள்.'
      ),
    },
    projects: {
      title: L('Projects · C-VERSE', 'திட்டங்கள் · C-VERSE'),
      description: L(
        'Projects C-VERSE is directly involved in.',
        'C-VERSE நேரடியாக ஈடுபடும் திட்டங்கள்.'
      ),
    },
    stories: {
      title: L('Stories · C-VERSE', 'கதைகள் · C-VERSE'),
      description: L(
        'Approved stories from C-VERSE people and experiences.',
        'C-VERSE மக்கள் மற்றும் அனுபவங்களின் அங்கீகரிக்கப்பட்ட கதைகள்.'
      ),
    },
    games: {
      title: L('Games · C-VERSE', 'விளையாட்டுகள் · C-VERSE'),
      description: L(
        'Play, explore, and change browser games from C-VERSE.',
        'C-VERSE உலாவி விளையாட்டுகளை விளையாடுங்கள், ஆராயுங்கள், மாற்றுங்கள்.'
      ),
    },
    knock: {
      title: L('Knock · C-VERSE', 'Knock · C-VERSE'),
      description: L(
        'Have something in mind? Knock. We are listening.',
        'மனதில் ஏதேனும் உள்ளதா? Knock. நாங்கள் கேட்கிறோம்.'
      ),
    },
    privacy: {
      title: L('Privacy Policy · C-VERSE', 'தனியுரிமைக் கொள்கை · C-VERSE'),
      description: L(
        'How the C-VERSE website currently handles information.',
        'C-VERSE வலைத்தளம் தற்போது தகவலை எவ்வாறு கையாள்கிறது.'
      ),
    },
    terms: {
      title: L('Terms · C-VERSE', 'விதிமுறைகள் · C-VERSE'),
      description: L(
        'Terms for using the C-VERSE website.',
        'C-VERSE வலைத்தளத்தைப் பயன்படுத்துவதற்கான விதிமுறைகள்.'
      ),
    },
    notFound: {
      title: L('Page not found · C-VERSE', 'பக்கம் கிடைக்கவில்லை · C-VERSE'),
      description: L('This page does not exist.', 'இந்தப் பக்கம் இல்லை.'),
    },
  },
  contact: {
    founder: L('Karthick Ganesan, Founder & Proprietor', 'கார்த்திக் கணேசன், நிறுவனர் & உரிமையாளர்'),
    whatsappLabel: L('WhatsApp', 'WhatsApp'),
    whatsappPrinted: '88838 24177',
    whatsappHref: 'https://wa.me/918883824177',
    phoneLabel: L('Phone', 'தொலைபேசி'),
    phonePrinted: '86103 28099',
    phoneHref: 'tel:+918610328099',
    emailLabel: L('Email', 'மின்னஞ்சல்'),
    email: 'hi@cverse.co.in',
    emailHref: 'mailto:hi@cverse.co.in',
    websiteLabel: L('Website', 'வலைத்தளம்'),
    website: 'https://cverse.co.in/',
    addressLabel: L('Address', 'முகவரி'),
    address: L(
      'C Verse, Veppadai Four Roads, Tiruchengodu Road, Namakkal – 638008, India',
      'C Verse, வேப்பாடை ஃபோர் ரோட்ஸ், திருச்செங்கோடு ரோடு, நாமக்கல் – 638008, இந்தியா'
    ),
    gpsLabel: L('GPS', 'GPS'),
    gps: '11.4056383666, 77.7898123850',
    mapsHref: 'https://www.google.com/maps?q=11.4056383666,77.7898123850',
    mapsLabel: L('Open location in Google Maps', 'Google Maps-இல் இருப்பிடத்தைத் திற'),
  },
  socials: [
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'linkedin', label: 'LinkedIn', url: null },
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'x', label: 'X', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
  ],
  hi: {
    pending: true,
    pendingNote: L(
      'The full owner-approved story sequence is still being prepared. The lines below use only approved C-VERSE statements.',
      'உரிமையாளர் அங்கீகரித்த முழு கதை வரிசை இன்னும் தயாராகி வருகிறது. கீழுள்ள வரிகள் அங்கீகரிக்கப்பட்ட C-VERSE கூற்றுகளை மட்டுமே பயன்படுத்துகின்றன.'
    ),
    beats: [
      {
        kicker: L('C-VERSE', 'C-VERSE'),
        title: L('THINK. BUILD. EVOLVE.', 'THINK. BUILD. EVOLVE.'),
        body: L("Let's Fun-Code.", "Let's Fun-Code."),
      },
      {
        kicker: L('Why we exist', 'நாங்கள் ஏன் இருக்கிறோம்'),
        title: L('A bridge between education and IT.', 'கல்விக்கும் IT-க்கும் இடையிலான பாலம்.'),
        body: L(
          'C-VERSE is a fun-learning technology platform, not only a course-selling site.',
          'C-VERSE ஒரு மகிழ்ச்சியான கற்றல் தொழில்நுட்ப தளம்; பாடம் விற்கும் தளம் மட்டும் அல்ல.'
        ),
      },
      {
        kicker: L('What we believe', 'நாங்கள் நம்புவது'),
        title: L('Democratize the power to build technology.', 'தொழில்நுட்பத்தை உருவாக்கும் ஆற்றலை அனைவருக்கும்.'),
        body: L(
          'Learners become thinkers, builders, and innovators when education meets execution.',
          'கல்வி செயலாக்கத்துடன் சேரும்போது கற்பவர்கள் சிந்திப்பவர்களாகவும் உருவாக்குபவர்களாகவும் புத்தாக்குநர்களாகவும் மாறுகிறார்கள்.'
        ),
      },
      {
        kicker: L('Who this is for', 'இது யாருக்காக'),
        title: L('Explore, experiment, solve, build.', 'ஆராயுங்கள், பரிசோதியுங்கள், தீருங்கள், உருவாக்குங்கள்.'),
        body: L(
          'School students, college students, beginners, parents, and the public.',
          'பள்ளி மாணவர்கள், கல்லூரி மாணவர்கள், தொடக்கநிலையினர், பெற்றோர் மற்றும் பொதுமக்கள்.'
        ),
      },
      {
        kicker: L('What we are building', 'நாங்கள் உருவாக்குவது'),
        title: L('Curriculum, projects, stories, and games.', 'பாடத்திட்டம், திட்டங்கள், கதைகள், விளையாட்டுகள்.'),
        body: L(
          'Start with the curriculum, then look around. When you are ready, Knock.',
          'பாடத்திட்டத்தில் தொடங்குங்கள், பிறகு சுற்றிப் பாருங்கள். தயாரானதும் Knock செய்யுங்கள்.'
        ),
      },
    ],
    replay: L('Replay', 'மீண்டும் இயக்கு'),
    share: L('Share your thoughts', 'உங்கள் எண்ணங்களைப் பகிருங்கள்'),
    shareSubject: L('Thoughts for C-VERSE', 'C-VERSE-க்கான எண்ணங்கள்'),
    shareBody: L(
      'Hi C-VERSE,\n\nI want to share:\n',
      'வணக்கம் C-VERSE,\n\nநான் பகிர விரும்புவது:\n'
    ),
    exploreCurriculum: L('See the curriculum', 'பாடத்திட்டத்தைப் பாருங்கள்'),
  },
  curriculum: {
    kicker: L('Curriculum', 'பாடத்திட்டம்'),
    title: L('Six courses. One path from thinking to building.', 'ஆறு படிப்புகள். சிந்தனையிலிருந்து உருவாக்கம் வரையிலான பாதை.'),
    body: L(
      'Schedule: 5 days a week, 2 hours a day. 52 weeks, 260 days in total.',
      'அட்டவணை: வாரத்தில் 5 நாட்கள், நாள் ஒன்றுக்கு 2 மணி நேரம். மொத்தம் 52 வாரங்கள், 260 நாட்கள்.'
    ),
    stage: L('Stage', 'நிலை'),
    duration: L('Duration', 'காலம்'),
    days: L('Days', 'நாட்கள்'),
    hours: L('Hours', 'மணிநேரம்'),
    audience: L('Audience', 'யார் கற்கலாம்'),
    outcomes: L('Focus', 'கவனம்'),
    tech: L('Technologies', 'தொழில்நுட்பங்கள்'),
    flagship: L('Flagship project', 'முதன்மைத் திட்டம்'),
    language: L('Language', 'மொழி'),
    subcourses: L('Sub-courses', 'துணைப் படிப்புகள்'),
    dailyTopics: L('Daily topics', 'நாள்தோறும் தலைப்புகள்'),
    dayLabel: L('Day', 'நாள்'),
    back: L('All courses', 'அனைத்து படிப்புகளும்'),
    standalone: L('Standalone', 'தனிப் படிப்பு'),
    missingDayNote: L(
      'Day 64 is missing in the source workbook and is omitted here until it is confirmed.',
      'மூலப் பணிப்புத்தகத்தில் 64ஆம் நாள் இல்லை; உறுதிப்படுத்தப்படும் வரை இங்கே காட்டப்படவில்லை.'
    ),
    weeks: L('wk', 'வாரம்'),
    courses: [
      {
        slug: 'think-digital',
        number: 1,
        name: L('Think Digital', 'Think Digital'),
        stage: 'I',
        durationWeeks: 4,
        daysCount: 20,
        hours: 40,
        description: L(
          'Logical, computational, problem-solving, and systems thinking. Unplugged: no computers, phones, or screens.',
          'தர்க்க, கணினி, சிக்கல் தீர்வு மற்றும் அமைப்பு சிந்தனை. திரை இல்லாத பயிற்சி: கணினி, கைபேசி அல்லது திரை இல்லை.'
        ),
        audience: L('Ages 11-16.', 'வயது 11-16.'),
        outcomes: [
          L('Logical and computational thinking', 'தர்க்க மற்றும் கணினி சிந்தனை'),
          L('Problem-solving', 'சிக்கல் தீர்வு'),
          L('Systems thinking', 'அமைப்பு சிந்தனை'),
        ],
        technologies: [],
        flagship: null,
        language: null,
        subcourses: [],
        days: daysFromPairs(thinkDigitalDays),
        notes: [],
      },
      {
        slug: 'browser-games',
        number: 2,
        name: L('Browser Games', 'Browser Games'),
        stage: 'I',
        durationWeeks: 4,
        daysCount: 20,
        hours: 40,
        description: L(
          'Learn web development fundamentals by building one complete browser game (Verse-Run).',
          'ஒரு முழு உலாவி விளையாட்டை (Verse-Run) உருவாக்கி வலை மேம்பாட்டு அடிப்படைகளைக் கற்றல்.'
        ),
        audience: null,
        outcomes: [
          L('Web development fundamentals', 'வலை மேம்பாட்டு அடிப்படைகள்'),
          L('Build one complete browser game', 'ஒரு முழு உலாவி விளையாட்டை உருவாக்குதல்'),
        ],
        technologies: [],
        flagship: L('Verse-Run', 'Verse-Run'),
        language: null,
        subcourses: [],
        days: daysFromPairs(browserGamesDays),
        notes: [],
      },
      {
        slug: 'computer-mathematics-dsa',
        number: 3,
        name: L('Computer Mathematics(DSA)', 'Computer Mathematics(DSA)'),
        stage: 'II',
        durationWeeks: 8,
        daysCount: 40,
        hours: 80,
        description: L(
          'Problem-solving, algorithms, data structures, and optimisation.',
          'சிக்கல் தீர்வு, அல்காரிதம்கள், தரவு கட்டமைப்புகள் மற்றும் மேம்படுத்தல்.'
        ),
        audience: null,
        outcomes: [
          L('Problem-solving', 'சிக்கல் தீர்வு'),
          L('Algorithms and data structures', 'அல்காரிதம்களும் தரவு கட்டமைப்புகளும்'),
          L('Optimisation', 'மேம்படுத்தல்'),
        ],
        technologies: [],
        flagship: null,
        language: L('Python', 'Python'),
        subcourses: [
          { slug: 'dsa-foundations', name: L('DSA Foundations', 'DSA Foundations') },
          { slug: 'advanced-data-structures', name: L('Advanced Data Structures', 'Advanced Data Structures') },
        ],
        days: daysFromPairs(dsaDays),
        notes: [],
      },
      {
        slug: 'build-your-website',
        number: 4,
        name: L('Build Your Website', 'Build Your Website'),
        stage: 'II',
        durationWeeks: 8,
        daysCount: 40,
        hours: 80,
        description: L(
          'Frontend through a continuous project.',
          'தொடர்ச்சியான திட்டத்தின் மூலம் முன்தளம்.'
        ),
        audience: null,
        outcomes: [L('Frontend development through a continuous project', 'தொடர் திட்டத்தின் மூலம் முன்தள மேம்பாடு')],
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Material UI'],
        flagship: L('Personal Portfolio Website', 'தனிப்பட்ட போர்ட்ஃபோலியோ வலைத்தளம்'),
        language: null,
        subcourses: [
          {
            slug: 'web-foundations-react-fundamentals',
            name: L('Web Foundations & React Fundamentals', 'Web Foundations & React Fundamentals'),
          },
          {
            slug: 'react-application-development',
            name: L('React Application Development', 'React Application Development'),
          },
        ],
        days: daysFromPairs(websiteDays),
        notes: [],
      },
      {
        slug: 'build-your-backend',
        number: 5,
        name: L('Build your BackEnd', 'Build your BackEnd'),
        stage: 'II',
        durationWeeks: 12,
        daysCount: 60,
        hours: 120,
        description: L(
          'Backend engineering, database architecture, API development, and production readiness.',
          'பின்தளப் பொறியியல், தரவுத்தள கட்டமைப்பு, API மேம்பாடு மற்றும் தயாரிப்புத் தயார்நிலை.'
        ),
        audience: null,
        outcomes: [
          L('Backend engineering', 'பின்தளப் பொறியியல்'),
          L('Database architecture', 'தரவுத்தள கட்டமைப்பு'),
          L('API development and production readiness', 'API மேம்பாடும் தயாரிப்புத் தயார்நிலையும்'),
        ],
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Postman', 'Pytest'],
        flagship: L('Personal Expense Manager', 'தனிப்பட்ட செலவு மேலாளர்'),
        language: null,
        subcourses: [
          { slug: 'backend-foundations', name: L('Backend Foundations', 'Backend Foundations') },
          { slug: 'database-api-architecture', name: L('Database & API Architecture', 'Database & API Architecture') },
          { slug: 'production-api-engineering', name: L('Production API Engineering', 'Production API Engineering') },
        ],
        days: daysFromPairs(backendDays),
        notes: [],
      },
      {
        slug: 'build-your-webapp',
        number: 6,
        name: L('Build Your WebApp', 'Build Your WebApp'),
        stage: 'II',
        durationWeeks: 16,
        daysCount: 80,
        hours: 160,
        description: L(
          'End-to-end full-stack development. Students may choose their own domain for a real-world Business Operations Management WebApp.',
          'முழு அடுக்கு மேம்பாடு. உண்மையான வணிக செயல்பாட்டு மேலாண்மை WebApp-க்கு மாணவர்கள் தங்கள் துறையைத் தேர்வு செய்யலாம்.'
        ),
        audience: null,
        outcomes: [L('End-to-end full-stack application development', 'முழுமையான முழு அடுக்கு பயன்பாட்டு மேம்பாடு')],
        technologies: [
          'React',
          'Vite',
          'Material UI',
          'Python',
          'FastAPI',
          'PostgreSQL',
          'SQLAlchemy',
          'Alembic',
          'JWT',
        ],
        flagship: L('Business Operations Management WebApp', 'வணிக செயல்பாட்டு மேலாண்மை WebApp'),
        language: null,
        subcourses: [
          { slug: 'webapp-foundations', name: L('WebApp Foundations', 'WebApp Foundations') },
          { slug: 'data-backend-integration', name: L('Data & Backend Integration', 'Data & Backend Integration') },
          { slug: 'application-engineering', name: L('Application Engineering', 'Application Engineering') },
          { slug: 'testing-deployment', name: L('Testing & Deployment', 'Testing & Deployment') },
        ],
        days: daysFromNumbered(webappDays),
        notes: [
          L(
            'Day 64 is missing in the source workbook and is omitted here until it is confirmed.',
            'மூலப் பணிப்புத்தகத்தில் 64ஆம் நாள் இல்லை; உறுதிப்படுத்தப்படும் வரை இங்கே காட்டப்படவில்லை.'
          ),
        ],
      },
    ],
  },
  projects: {
    kicker: L('Projects', 'திட்டங்கள்'),
    title: L('What C-VERSE is building.', 'C-VERSE உருவாக்குவது.'),
    emptyTitle: L('No confirmed projects to show yet.', 'காட்ட உறுதிப்படுத்தப்பட்ட திட்டங்கள் இன்னும் இல்லை.'),
    emptyBody: L(
      'This page lists only projects C-VERSE is directly involved in. Confirmed names, roles, and links will appear here when they are ready.',
      'C-VERSE நேரடியாக ஈடுபடும் திட்டங்கள் மட்டுமே இங்கே இடம்பெறும். உறுதிப்படுத்தப்பட்ட பெயர்கள், பங்குகள், இணைப்புகள் தயாரானதும் இங்கே வரும்.'
    ),
    items: [],
  },
  stories: {
    kicker: L('Stories', 'கதைகள்'),
    title: L('People and experiences, published with permission.', 'அனுமதியுடன் வெளியிடப்படும் மக்களும் அனுபவங்களும்.'),
    emptyTitle: L('No approved stories to show yet.', 'காட்ட அங்கீகரிக்கப்பட்ட கதைகள் இன்னும் இல்லை.'),
    emptyBody: L(
      'Stories appear here only after they are approved, credited accurately, and cleared for names, images, and student work.',
      'கதைகள் அங்கீகரிக்கப்பட்டு, சரியாகப் பெயரிடப்பட்டு, பெயர்கள், படங்கள், மாணவர் படைப்புகளுக்கு அனுமதி கிடைத்த பிறகே இங்கே வரும்.'
    ),
    items: [],
  },
  games: {
    kicker: L('Games', 'விளையாட்டுகள்'),
    title: L('Play it. Explore it. Change it. Share it.', 'விளையாடு. ஆராய். மாற்று. பகிர்.'),
    principle: L(
      'Each published game keeps a read-only original. Your edits stay in this browser session and can be downloaded as HTML.',
      'வெளியிடப்பட்ட ஒவ்வொரு விளையாட்டிற்கும் படிக்க-மட்டும் மூலம் இருக்கும். உங்கள் மாற்றங்கள் இந்த உலாவி அமர்வில் மட்டும் இருக்கும்; HTML ஆகப் பதிவிறக்கலாம்.'
    ),
    emptyTitle: L('No confirmed games are published yet.', 'உறுதிப்படுத்தப்பட்ட விளையாட்டுகள் இன்னும் வெளியிடப்படவில்லை.'),
    emptyBody: L(
      'Verse-Run and MAZE CODE are known names. Live builds will appear here only after the playable files are confirmed.',
      'Verse-Run மற்றும் MAZE CODE அறியப்பட்ட பெயர்கள். விளையாடக்கூடிய கோப்புகள் உறுதிப்படுத்தப்பட்ட பிறகே இங்கே வரும்.'
    ),
    submissionsNote: L(
      'Game submissions are a future feature. This site does not accept uploads.',
      'விளையாட்டு சமர்ப்பிப்பு எதிர்கால அம்சம். இந்த தளம் பதிவேற்றங்களை ஏற்காது.'
    ),
    play: L('Play', 'விளையாடு'),
    customise: L('Customise', 'தனிப்பயனாக்கு'),
    exploreCode: L('Explore code', 'குறியீட்டை ஆராய்'),
    editor: L('Editor', 'திருத்தி'),
    download: L('Download', 'பதிவிறக்கு'),
    original: L('Original', 'மூலம்'),
    modified: L('Your copy', 'உங்கள் நகல்'),
    reset: L('Reset to original', 'மூலத்திற்கு மீட்டமை'),
    author: L('Author', 'ஆசிரியர்'),
    featured: L('Featured', 'சிறப்பு'),
    preview: L('Preview', 'முன்னோட்டம்'),
    diff: L('Original vs modified', 'மூலம் மற்றும் மாற்றம்'),
    added: L('Added', 'சேர்க்கப்பட்டது'),
    removed: L('Removed', 'நீக்கப்பட்டது'),
    avatar: L('Avatar colour', 'அவதார் நிறம்'),
    theme: L('Theme colour', 'தீம் நிறம்'),
    background: L('Background colour', 'பின்னணி நிறம்'),
    items: [],
  },
  knock: {
    kicker: L('Knock', 'Knock'),
    title: L('Have something in mind? Knock. We’re listening.', 'மனதில் ஏதேனும் உள்ளதா? Knock. நாங்கள் கேட்கிறோம்.'),
    body: L(
      'Use a verified contact method below. This page does not collect a form.',
      'கீழுள்ள உறுதிப்படுத்தப்பட்ட தொடர்பு முறையைப் பயன்படுத்துங்கள். இந்தப் பக்கம் படிவத்தைச் சேகரிக்காது.'
    ),
    pathsTitle: L('You can Knock about', 'நீங்கள் Knock செய்யலாம்'),
    paths: [
      L('General enquiries', 'பொது விசாரணைகள்'),
      L('Course enquiries', 'படிப்பு விசாரணைகள்'),
      L('Collaboration', 'ஒத்துழைப்பு'),
      L('Project contributions', 'திட்டப் பங்களிப்புகள்'),
      L('Ideas and suggestions', 'யோசனைகளும் பரிந்துரைகளும்'),
    ],
  },
  legal: {
    reviewBanner: L(
      'This page describes the current website. It needs review by qualified counsel before it is treated as final legal text.',
      'இந்தப் பக்கம் தற்போதைய வலைத்தளத்தை விவரிக்கிறது. இறுதி சட்ட உரையாகக் கருதும் முன் தகுதியான வழக்கறிஞரின் மதிப்பாய்வு தேவை.'
    ),
    privacy: {
      title: L('Privacy Policy', 'தனியுரிமைக் கொள்கை'),
      updated: L('Last updated: 19 December 2026', 'கடைசியாக புதுப்பிக்கப்பட்டது: 19 டிசம்பர் 2026'),
      sections: [
        {
          heading: L('What this site is', 'இந்த தளம் என்ன'),
          body: L(
            'cverse.co.in is a static website for C-VERSE. It does not use accounts, payments, analytics, or advertising trackers.',
            'cverse.co.in என்பது C-VERSE-க்கான நிலையான வலைத்தளம். கணக்குகள், கட்டணம், பகுப்பாய்வு அல்லது விளம்பர கண்காணிப்பு இல்லை.'
          ),
        },
        {
          heading: L('What this site stores', 'இந்த தளம் என்ன சேமிக்கிறது'),
          body: L(
            'The language choice (English or Tamil) and the light or dark theme choice are stored in your browser local storage. Game edits, if a game is published later, stay in the browser session and are not uploaded.',
            'மொழித் தேர்வு (ஆங்கிலம் அல்லது தமிழ்) மற்றும் ஒளி அல்லது இருள் தோற்றத் தேர்வு உங்கள் உலாவியின் local storage-இல் சேமிக்கப்படும். விளையாட்டு வெளியிடப்பட்டால், மாற்றங்கள் உலாவி அமர்வில் மட்டும் இருக்கும்; பதிவேற்றப்படாது.'
          ),
        },
        {
          heading: L('Hosting', 'ஹோஸ்டிங்'),
          body: L(
            'The site is hosted on GitHub Pages. GitHub may process technical request logs according to GitHub’s own terms. C-VERSE does not run a separate application server for this site.',
            'தளம் GitHub Pages-இல் ஹோஸ்ட் செய்யப்படுகிறது. GitHub தனது விதிகளின்படி தொழில்நுட்ப கோரிக்கை பதிவுகளைச் செயலாக்கலாம். இந்த தளத்திற்கு C-VERSE தனி பயன்பாட்டு சேவையகத்தை இயக்கவில்லை.'
          ),
        },
        {
          heading: L('Contact links', 'தொடர்பு இணைப்புகள்'),
          body: L(
            'Knock offers WhatsApp, phone, email, website, and map links. If you use those services, WhatsApp, your phone carrier, your email provider, or Google Maps will handle that communication under their own policies. This website does not receive a contact form.',
            'Knock பக்கத்தில் WhatsApp, தொலைபேசி, மின்னஞ்சல், வலைத்தளம் மற்றும் வரைபட இணைப்புகள் உள்ளன. அவற்றைப் பயன்படுத்தினால் அந்த சேவைகள் தங்கள் கொள்கையின்படி தொடர்பைக் கையாளும். இந்த வலைத்தளம் தொடர்புப் படிவத்தைப் பெறாது.'
          ),
        },
        {
          heading: L('Contact for privacy questions', 'தனியுரிமை கேள்விகளுக்கான தொடர்பு'),
          body: L(
            'Email hi@cverse.co.in.',
            'மின்னஞ்சல் hi@cverse.co.in.'
          ),
        },
      ],
    },
    terms: {
      title: L('Terms', 'விதிமுறைகள்'),
      updated: L('Last updated: 19 December 2026', 'கடைசியாக புதுப்பிக்கப்பட்டது: 19 டிசம்பர் 2026'),
      sections: [
        {
          heading: L('Using this site', 'இந்த தளத்தைப் பயன்படுத்துதல்'),
          body: L(
            'You may browse the published pages, switch language, and use the listed contact links. Do not attempt to disrupt the site or misuse contact channels.',
            'வெளியிடப்பட்ட பக்கங்களைப் பார்க்கலாம், மொழியை மாற்றலாம், பட்டியலிடப்பட்ட தொடர்பு இணைப்புகளைப் பயன்படுத்தலாம். தளத்தை சீர்குலைக்கவோ தொடர்பு வழிகளை தவறாகப் பயன்படுத்தவோ வேண்டாம்.'
          ),
        },
        {
          heading: L('Site content', 'தள உள்ளடக்கம்'),
          body: L(
            'Course names, contact details, and other published facts come from C-VERSE source material. Unconfirmed items are left empty rather than filled with placeholders.',
            'படிப்புப் பெயர்கள், தொடர்பு விவரங்கள் மற்றும் பிற வெளியிடப்பட்ட உண்மைகள் C-VERSE மூலப் பொருளிலிருந்து வருகின்றன. உறுதிப்படுத்தப்படாதவை இடநிரப்பிகளால் நிரப்பப்படாமல் காலியாக விடப்படும்.'
          ),
        },
        {
          heading: L('Games and code editing', 'விளையாட்டுகளும் குறியீடு திருத்தமும்'),
          body: L(
            'When games are published, originals stay read-only. Visitor edits are temporary, run in a sandbox, and can be downloaded as HTML. Game submissions are not accepted on this site yet. Submitters would retain ownership unless a separate written agreement says otherwise; any licence to C-VERSE would be limited to review, testing, and if selected, hosting and display.',
            'விளையாட்டுகள் வெளியிடப்படும்போது மூலங்கள் படிக்க-மட்டும் இருக்கும். பார்வையாளர் மாற்றங்கள் தற்காலிகம்; sandbox-இல் இயங்கும்; HTML ஆகப் பதிவிறக்கலாம். விளையாட்டு சமர்ப்பிப்புகள் இன்னும் ஏற்கப்படவில்லை. தனி எழுத்து ஒப்பந்தம் இல்லாவிட்டால் சமர்ப்பிப்பவர் உரிமையைத் தக்கவைப்பார்; C-VERSE உரிமம் மதிப்பாய்வு, சோதனை, தேர்ந்தெடுக்கப்பட்டால் ஹோஸ்டிங் மற்றும் காட்சிக்கு மட்டும்.'
          ),
        },
        {
          heading: L('Names, photos, and student work', 'பெயர்கள், புகைப்படங்கள், மாணவர் படைப்பு'),
          body: L(
            'Names, photos, testimonials, and student work are published only with permission. Parent or guardian consent is required for minors.',
            'பெயர்கள், புகைப்படங்கள், சான்றுரைகள், மாணவர் படைப்பு ஆகியவை அனுமதியுடன் மட்டுமே வெளியிடப்படும். சிறார்களுக்கு பெற்றோர் அல்லது பாதுகாவலர் ஒப்புதல் தேவை.'
          ),
        },
        {
          heading: L('Availability', 'கிடைக்கும் தன்மை'),
          body: L(
            'The site is provided as a static public website. Pages or features may change as confirmed content is added.',
            'தளம் நிலையான பொது வலைத்தளமாக வழங்கப்படுகிறது. உறுதிப்படுத்தப்பட்ட உள்ளடக்கம் சேர்க்கப்படும்போது பக்கங்கள் அல்லது அம்சங்கள் மாறலாம்.'
          ),
        },
      ],
    },
  },
  notFound: {
    title: L('This page is not here.', 'இந்தப் பக்கம் இங்கே இல்லை.'),
    body: L('The link may be outdated, or the page may not exist.', 'இணைப்பு பழையதாக இருக்கலாம், அல்லது பக்கம் இல்லாமல் இருக்கலாம்.'),
    home: L('Back to Hi', 'Hi-க்குத் திரும்பு'),
  },
}

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'site.content.json')
writeFileSync(out, JSON.stringify(content, null, 2) + '\n')
console.log('Wrote', out)
