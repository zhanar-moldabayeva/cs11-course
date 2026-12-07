/* Unit 11.1C Project development: analysis – content.
   Theory is written for this course, based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked in each topic.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const BZ = 'https://www.bzfar.org/publ/';
  const TR = 'https://sql-trainer-omega.vercel.app';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const lateness = '<p>A school secretary uses a notebook to keep records of students who arrive late. The school principal hires a software developer to create an automated system for tracking students’ arrival times.</p>';

  const stages = ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'];
  const cycle = `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="14">
    <defs><marker id="ar1c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e8251a"/></marker></defs>
    ${stages.map((s, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; const x = 260 + 190 * Math.cos(a), y = 150 + 110 * Math.sin(a); return `<rect x="${x - 72}" y="${y - 18}" width="144" height="36" rx="18" fill="${i === 0 ? '#111417' : '#fff'}" stroke="#111417"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-weight="600" fill="${i === 0 ? '#fff' : '#111417'}">${i + 1}. ${s}</text>`; }).join('')}
    <ellipse cx="260" cy="150" rx="120" ry="62" fill="none" stroke="#e8251a" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#ar1c)"/>
    <text x="260" y="146" text-anchor="middle" fill="#5a636b">feedback from evaluation</text><text x="260" y="164" text-anchor="middle" fill="#5a636b">starts the next cycle</text></svg>`;
  const waterfall = `<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <defs><marker id="ar1w" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111417"/></marker></defs>
    ${['Requirements', 'Design', 'Implementation', 'Testing', 'Deployment', 'Maintenance'].map((s, i) => `<rect x="${10 + i * 88}" y="${10 + i * 34}" width="110" height="30" rx="4" fill="${i % 2 ? '#eef1f3' : '#fff'}" stroke="#111417"/><text x="${65 + i * 88}" y="${30 + i * 34}" text-anchor="middle">${s}</text>${i < 5 ? `<path d="M${120 + i * 88} ${25 + i * 34} H${130 + i * 88} V${44 + i * 34}" fill="none" stroke="#111417" marker-end="url(#ar1w)"/>` : ''}`).join('')}
    <text x="10" y="225" fill="#e8251a" font-weight="600">Waterfall: each phase finishes before the next begins – no going back</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 2', units: [] };
  window.COURSE.units.push({
    id: '1c', code: '11.1C', term: 'Term 1', title: 'Project development: analysis',
    topics: [
      /* ======================= 1. SDLC stages ======================= */
      {
        id: 'p1', short: 'SDLC', title: 'System development life cycle (SDLC)',
        objectives: ['explain the life cycle stages used in solving problems (11.2.1.1)'],
        source: [['bzfar: SDLC', BZ + 'sdlc/stages_of_sdlc/system_development_life_cycle/47-1-0-55']],
        theory: [
          `<h3>What is the SDLC?</h3><p>The <b>system development life cycle</b> is the sequence of stages a system goes through from the first idea, through its creation, to its use and improvement. Following the stages helps the team build the <i>right</i> system (what the user needs) and build it <i>well</i> (it works, on time).</p>`,
          fig(cycle, 'The general life cycle used in school projects'),
          tbl(['Stage', 'Key question', 'What happens', 'Documents / results'], [
            ['1. <b>Analysis</b>', 'What must the system do?', 'study the current system, talk to the client and users (interviews, questionnaires, observation, documents), find problems, list requirements', 'description of the current system, DFD and flowcharts of it, requirements list'],
            ['2. <b>Design</b>', 'How will it work and look?', 'break the problem into parts, design the database, interface, algorithms; agree report layouts and screen presentations with the client', 'DFD and ERD of the new system, data dictionary, flowcharts / pseudocode, prototypes'],
            ['3. <b>Implementation</b>', 'Build it', 'write the code (usually in a high-level language), create the database, install the system', 'working program'],
            ['4. <b>Testing</b>', 'Does it work?', 'run with normal, boundary and erroneous data, on different devices; fix the errors found', 'test plan and results'],
            ['5. <b>Evaluation</b>', 'Did we meet the goals?', 'compare the system with the original requirements, get feedback from users, plan improvements', 'evaluation report'],
          ]),
          { check: { id: 'p1c1', t: 'order', q: 'Put the stages of the life cycle in order.', o: ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'] } },
          meme('Starting to code before the analysis', '👨‍💻🚀🧱', '…and building a system nobody asked for', 'analysis comes first'),
          { check: { id: 'p1c2', t: 'match', q: 'At which stage does the developer do this (exam 2025)?', o: [['Compares the new system with the client’s original requirements', 'Evaluation'], ['Agrees report layouts and screen presentations', 'Design'], ['Interviews the secretary about the current notebook', 'Analysis'], ['Runs the program with boundary data', 'Testing']] } },
          `<p><b>Why the cycle repeats:</b> evaluation usually finds new needs or problems, so they become the requirements of the next version. Many projects also add a <b>maintenance</b> stage after delivery – fixing bugs and adapting the system to changes.</p>`,
        ],
        practice: [
          { id: 'p1p1', t: 'mcq', q: 'Writing pseudocode and drawing an ERD of the new system happen at…', o: ['analysis', 'design', 'testing', 'evaluation'], a: 1 },
          { id: 'p1p2', t: 'mcq', q: 'The main criterion at the evaluation stage is…', o: ['the number of lines of code', 'whether the system meets the requirements and users actually use it', 'the colour of the interface', 'the price of the computer'], a: 1 },
          { id: 'p1p3', t: 'tf', q: 'Requirements for the new system are collected at the analysis stage.', a: true },
          { id: 'p1p4', t: 'fill', q: 'The stage where the program code is written is called ________.', a: ['implementation', 'development', 'coding'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q1(d)', marks: 2, html: `${lateness}<p>For each activity performed by the developer, state the appropriate system life cycle stage (Design or Evaluation) and give a reason:<br>• comparison of the developed new system with the client’s original requirements;<br>• conversation with users of the new system;<br>• coordination of report layouts and screen presentations of the new system.</p>`, ms: 'Comparison with the original requirements – Evaluation; conversation with users of the new system – Evaluation; coordination of report layouts and screen presentations – Design. 1 mark for each column (official answer table).' },
        ],
        homework: {
          marks: 10, minWords: 200,
          rubric: ['All five stages named in the correct order (1)', 'For each stage, a concrete action in the scenario (5)', 'For each stage, the document/result produced (2)', 'Explains why skipping analysis or testing would be risky for this client (2)'],
          variants: [
            '<b>Late-arrivals system</b> for the school secretary (replacing the notebook). Describe what the developer does at each SDLC stage for this project and which document or result each stage produces. Explain why skipping analysis or testing would be risky.',
            '<b>Canteen pre-order system.</b> Describe what the developer does at each SDLC stage for this project and which document or result each stage produces. Explain why skipping analysis or testing would be risky.',
            '<b>Clinic appointment booking website.</b> Describe what the developer does at each SDLC stage for this project and which document or result each stage produces. Explain why skipping analysis or testing would be risky.',
          ],
        },
      },

      /* ======================= 2. SDLC models ======================= */
      {
        id: 'p2', short: 'SDLC models', title: 'SDLC models: Waterfall, Agile, Spiral',
        objectives: ['analyse the advantages and disadvantages of the waterfall, agile and spiral models (11.2.1.2)'],
        source: [['bzfar: Models of SDLC', BZ + 'sdlc/types_of_sdlc/types_of_system_development_life_cycle/44-1-0-54']],
        theory: [
          `<h3>Waterfall</h3><p>A <b>linear, sequential</b> model: requirements → design → implementation → testing → deployment → maintenance. Each phase is <b>completely finished</b> before the next starts, and you do not go back.</p>`,
          fig(waterfall, 'Waterfall model'),
          `<p><b>+</b> clear structure and well-defined goals and timelines; encourages documentation; progress is easy to understand from outside; suits projects with established technologies and fixed requirements.<br><b>−</b> inflexible to change; the user sees the product only at the end; a misunderstanding in the requirements is found late and is expensive to fix.<br><b>Use when:</b> requirements are clear and stable, the project is small or short, the technology is familiar.</p>`,
          { check: { id: 'p2c1', t: 'multi', q: 'Which are benefits of the waterfall model (exam 2024)?', o: ['clear structure', 'never moves forward until the previous phase is completed', 'easy to change requirements late in the project', 'encourages documentation'], a: [0, 1, 3] } },
          `<h3>Agile</h3><p>An <b>iterative and incremental</b> model. Work is split into short cycles (<b>sprints</b>, usually 1–4 weeks); after each sprint the team shows a working part of the product to the customer and gets <b>feedback</b>. Requirements are kept as user stories in a backlog and can change.</p>
           <p><b>+</b> flexible, adapts to change; frequent delivery of working software; close collaboration with the customer; risks found early.<br><b>−</b> needs the customer to be involved all the time; less documentation; final cost and deadline are uncertain; scope can keep growing (“scope creep”).<br><b>Use when:</b> requirements are likely to change and fast feedback matters (apps, websites, start-ups).</p>`,
          meme2('The client changes the requirements again', ['🌊 Waterfall team', '😱 “Back to stage one…”'], ['🏃 Agile team', '😎 “Add it to the next sprint.”'], ''),
          `<h3>Spiral</h3><p>An iterative model focused on <b>risk</b> (Barry Boehm). The project goes round a spiral many times; every loop has four parts: <b>planning → risk analysis → engineering (build a prototype) → evaluation by the customer</b>. After each cycle a prototype or draft is created.</p>
           <p><b>+</b> risks identified and reduced early; flexible; the customer sees prototypes; good for quality.<br><b>−</b> complex and expensive; needs risk-analysis experts; too much overhead for small projects; the end date is hard to predict.<br><b>Use when:</b> large, expensive, high-risk projects with unclear requirements (banking, aerospace, medical systems).</p>`,
          { check: { id: 'p2c2', t: 'match', q: 'Match the feature to the model (exam 2025).', o: [['Each phase completely wraps up before the next begins', 'Waterfall'], ['Development over multiple short cycles with customer feedback', 'Agile'], ['After each risk-driven cycle a prototype is created', 'Spiral']] } },
          { check: { id: 'p2c3', t: 'mcq', q: 'A bank builds a large new payment system with many unknown risks. The best model is…', o: ['Waterfall', 'Spiral', 'no model', 'Batch'], a: 1 } },
        ],
        practice: [
          { id: 'p2p1', t: 'tf', q: 'In the waterfall model it is easy to go back and change the requirements after design.', a: false },
          { id: 'p2p2', t: 'mcq', q: 'A disadvantage of Agile is…', o: ['the customer must be involved all the time', 'no feedback is collected', 'the product is delivered only at the end', 'there is no testing'], a: 0 },
          { id: 'p2p3', t: 'fill', q: 'Short development cycles in Agile are called ________.', a: ['sprints', 'sprint', 'iterations'] },
          { id: 'p2p4', t: 'match', q: 'Choose a model for each project.', o: [['Small school timetable printout with fixed rules', 'Waterfall'], ['A start-up mobile app whose features change weekly', 'Agile'], ['Flight control software with high risks', 'Spiral']] },
          { id: 'p2p5', t: 'mcq', q: 'What is the key difference between Waterfall and Spiral?', o: ['Waterfall is linear; Spiral repeats cycles centred on risk analysis', 'Spiral has no testing', 'Waterfall uses prototypes in every cycle', 'There is no difference'], a: 0 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q1(a)', marks: 3, html: `${lateness}<p>Give one feature of each system development life cycle model: (i) Spiral model; (ii) Agile model; (iii) Waterfall model.</p>`, ms: '(i) Spiral: once a model stage is completed, it cannot be revised / after each cycle a prototype or draft is created. (ii) Agile: development over multiple short cycles / flexibility / close collaborative work with the customer (feedback). (iii) Waterfall: each phase completely wrapping up before the next phase begins / no way to go back to previous stages / suitable for small projects. 1 mark each.' },
          { id: 2, src: 'Paper 2, 2024, Q1(b)', marks: 2, html: '<p>Name two benefits of using a waterfall model of the software development lifecycle (SDLC).</p>', ms: 'Uses clear structure / never moving forward until the previous phase has been completed / highly structured with well-defined goals and timelines / encourages documentation / projects and progress are easily understood from the outside / well-suited to projects using established technologies or standard requirements (max 2).' },
        ],
        homework: {
          marks: 10, minWords: 220,
          rubric: ['All three models described correctly (3)', 'Advantages and disadvantages of each model linked to the scenario (4)', 'A model chosen and justified for the scenario (2)', 'Explains how the choice would change if requirements were unclear / stable (1)'],
          variants: [
            '<b>Late-arrivals system</b> for one school. The principal knows exactly what is needed; the budget is small. Compare Waterfall, Agile and Spiral for this project, choose one and justify. Explain how your choice would change if the principal kept changing his mind.',
            '<b>A food-delivery mobile app</b> for a new start-up that wants to test ideas with real customers every two weeks. Compare Waterfall, Agile and Spiral for this project, choose one and justify. Explain how your choice would change if all requirements were fixed in a contract.',
            '<b>A national exam results system</b> – millions of records, high security risks, unclear integration with other ministries’ systems. Compare Waterfall, Agile and Spiral, choose one and justify. Explain how your choice would change if it were a small system for one school.',
          ],
        },
      },

      /* ======================= 3. Data collection ======================= */
      {
        id: 'p3', short: 'Data collection', title: 'Data collection methods',
        objectives: ['compare methods of collecting data about the current system: interview, questionnaire, observation, document analysis (11.2.1.3)'],
        source: [['bzfar: Data collection methods', 'http://www.bzfar.org/publ/sdlc/stages_of_sdlc/data_collection_methods/47-1-0-56']],
        theory: [
          `<h3>Why collect data?</h3><p>At the analysis stage the developer must understand <b>how the current system works</b>, what problems it has and what the users need. The facts are collected with four main methods. In the project you usually combine two or three methods and <b>justify</b> your choice.</p>`,
          tbl(['Method', 'How', 'Advantages', 'Disadvantages'], [
            ['<b>Interview</b>', 'face-to-face conversation with the client or key users; start with general questions, then detailed ones', 'collects more detailed information; you can ask follow-up and extra questions; you see reactions', 'time- and resource-consuming; hard to cover many people or people in different places; the interviewer may influence answers (bias); the person may not be honest'],
            ['<b>Questionnaire</b>', 'a set of written questions (paper or online) given to many people', 'reaches many people quickly and cheaply; anonymous – more honest answers; easy to analyse (closed questions)', 'limited depth – hard to capture complex opinions; low response rate; questions cannot be explained; may not represent everyone'],
            ['<b>Observation</b>', 'watching users do their work in the current system', 'shows what really happens, not what people say; finds hidden problems', 'people may behave differently when watched; takes time; does not show reasons'],
            ['<b>Document analysis</b>', 'studying existing forms, reports, notebooks, receipts, files', 'documents are stable – can be read and reviewed many times; shows real data, formats, field sizes, min/max values; cheap', 'documents may be out of date or incomplete; do not show opinions or problems'],
          ]),
          { check: { id: 'p3c1', t: 'match', q: 'Match the advantage to the method.', o: [['Collects detailed information and allows follow-up questions', 'interview'], ['Reaches hundreds of students quickly', 'questionnaire'], ['Shows what users really do', 'observation'], ['Can be read and reviewed many times', 'document analysis']] } },
          meme('Questionnaire sent to 300 students', '📨📨📨', 'Responses received: 7', 'low response rate is a real disadvantage'),
          `<h3>Quantitative and qualitative data</h3><p><b>Quantitative</b> data are numbers that can be counted and graphed (“How many times a week are you late?” – 0, 1, 2…). Closed questions in questionnaires give quantitative data. <b>Qualitative</b> data are opinions, descriptions and reasons (“What annoys you about the current system?”). Interviews and open questions give qualitative data.</p>
           <p><b>Good questions</b> are short, clear, neutral (not leading: <i>not</i> “Don’t you agree the notebook is terrible?”), and ask one thing at a time.</p>`,
          { check: { id: 'p3c2', t: 'multi', q: 'Which are disadvantages of questionnaires (exam 2024)?', o: ['limited depth of responses', 'low response rates', 'very expensive for each person', 'answers may not represent the whole population'], a: [0, 1, 3] } },
          { check: { id: 'p3c3', t: 'mcq', q: '“How many minutes late were you?” gives… data.', o: ['qualitative', 'quantitative', 'no', 'encrypted'], a: 1 } },
        ],
        practice: [
          { id: 'p3p1', t: 'mcq', q: 'The developer wants to know the format and maximum length of the data in the secretary’s notebook. Best method?', o: ['questionnaire', 'document analysis', 'observation of students', 'none'], a: 1 },
          { id: 'p3p2', t: 'tf', q: 'During an interview the interviewer can unintentionally influence the answers.', a: true },
          { id: 'p3p3', t: 'mcq', q: 'Which question is leading (bad)?', o: ['How do you record late students now?', 'Don’t you think the old notebook is useless?', 'How long does it take to find a record?', 'What would you like the new system to do?'], a: 1 },
          { id: 'p3p4', t: 'multi', q: 'Which methods are suitable to get opinions from all 600 students?', o: ['online questionnaire', 'interview each student', 'observation of every lesson'], a: [0] },
          { id: 'p3p5', t: 'fill', q: 'Opinions and descriptions are ________ data.', a: ['qualitative'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q1(b)', marks: 2, html: `${lateness}<p>The developer may use interviews or analyse existing documentation to collect data before developing a new system.<br>(i) State one advantage of using an interview. [1]<br>(ii) State one advantage of analysing existing documentation. [1]</p>`, ms: '(i) Collection of more detailed information / can easily add extra questions. (ii) Documents are stable, meaning that they can be read and reviewed multiple times / efficient and effective way of gathering data because documents are manageable and practical resources. Do not accept advantages not related to the scenario.' },
          { id: 2, src: 'Paper 2, 2024, Q1(c)', marks: 4, html: '<p>When developing a new computerised system, a developer collects data. State two disadvantages of using questionnaires and two disadvantages of using interviews when collecting data.</p>', ms: 'Questionnaire: limited depth of responses – challenging to capture complex thoughts, emotions or subjective experiences through closed-ended questions (1); low response rates and non-response bias – may not be representative of the entire population, leading to inaccurate results (1). Interviews: time and resource intensive – difficult to cover a large sample size or… (1) …geographically dispersed participants (1); potential for interviewer bias – interviewers may unintentionally influence the responses (1) (max 4).' },
        ],
        homework: {
          marks: 10, minWords: 200,
          rubric: ['Two or three methods chosen and justified for the scenario (3)', 'Five interview questions: general → detailed, including data limits (min/max) (3)', 'Five questionnaire questions: mix of closed (quantitative) and open (qualitative), not leading (3)', 'One limitation of your plan and how to reduce it (1)'],
          variants: [
            '<b>Late-arrivals system.</b> Plan the data collection: which methods you would use with the secretary, the principal and the students, and why. Write five interview questions for the secretary and five questionnaire questions for students. Name one limitation of your plan.',
            '<b>School library</b> (paper cards for loans). Plan the data collection: methods for the librarian, teachers and students, and why. Write five interview questions for the librarian and five questionnaire questions for readers. Name one limitation of your plan.',
            '<b>Sports section</b> (attendance and payments in a notebook). Plan the data collection: methods for the coach, the administrator and parents, and why. Write five interview questions for the coach and five questionnaire questions for parents. Name one limitation of your plan.',
          ],
        },
      },

      /* ======================= 4. Analysis & alternatives ======================= */
      {
        id: 'p4', short: 'Analysis', title: 'Project analysis and alternative solutions',
        objectives: ['analyse the current system and write requirements for the new one', 'compare alternative solutions to a problem in order to choose the most effective one (11.2.1.5)'],
        source: [['bzfar: Project. Data analysis', BZ + 'sdlc/types_of_sdlc/course_work_nis_analysis/44-1-0-60'], ['bzfar: Alternative solutions', BZ + 'sdlc/stages_of_sdlc/alternative_solutions_to_a_problem/47-1-0-59']],
        theory: [
          `<h3>What goes into the Analysis chapter of your project</h3><ol>
           <li><b>The organisation and the client</b> – who they are, what they do, who will use the system.</li>
           <li><b>Investigation</b> – the data collection methods you chose and why; interview and questionnaire results with evidence (photos/screens of the current forms).</li>
           <li><b>The current system</b> – how the work is done now, where the data comes from; an <b>input – process – output</b> table; a <b>context-level DFD</b> and flowcharts of the current processes.</li>
           <li><b>Problems</b> of the current system and its advantages / disadvantages.</li>
           <li><b>Alternative solutions</b> – at least three, with advantages and disadvantages, and the chosen one justified.</li>
           <li><b>Requirements</b> – a numbered list for the new system, agreed with the client (a letter from the client as evidence).</li></ol>`,
          tbl(['Input', 'Process', 'Output'], [['student name, class, arrival time, reason', 'record the late arrival; count late arrivals per student per month', 'list of late students for the day; monthly report for the principal; warning when a student is late 3+ times']]),
          { check: { id: 'p4c1', t: 'mcq', q: 'In the input–process–output table, “monthly report for the principal” is…', o: ['an input', 'a process', 'an output', 'a requirement of the hardware'], a: 2 } },
          `<h3>Writing requirements</h3><p>A requirement says what the new system must do or how well. Good requirements are <b>specific and measurable</b>: “The system must show the list of today’s late students in under 3 seconds” – not “the system must be fast”. Number them so that at the evaluation stage you can check each one.</p>`,
          { check: { id: 'p4c2', t: 'mcq', q: 'Which requirement is best written?', o: ['The system should be nice.', 'The system must allow the secretary to record a late arrival in no more than 3 clicks.', 'The system must be good for everyone.', 'Fast system.'], a: 1 } },
          `<h3>Alternative solutions</h3><p>Almost every problem can be solved in several ways. Comparing options shows the client you chose the most effective one, not just the first idea.</p>${tbl(['Option', 'Advantages', 'Disadvantages'], [
            ['Spreadsheet (off-the-shelf)', 'cheap, available immediately, staff already know it', 'easy to make errors, weak security, hard for many users at once'],
            ['Desktop application + database', 'fast, works offline, full control of data', 'must be installed and updated on every computer; only on that PC'],
            ['Web application', 'works in any browser, users always have the latest version, nothing to install, less dependent on the device', 'needs internet and a server; security of the server must be maintained'],
            ['Mobile application', 'easy access and portability; can work offline and sync when online; notifications', 'two platforms (Android/iOS) to develop; small screen; must be installed'],
          ])}<p><b>Criteria for choosing:</b> cost, development time, the users’ devices and skills, number of users, internet access, security, ease of maintenance.</p>`,
          meme('Client: “I need a system”', '🧑‍💼', 'Developer: “Here are three options with pros and cons”', 'that is how you get full marks in Analysis'),
          { check: { id: 'p4c3', t: 'multi', q: 'Which are advantages of a web application (exam 2025)?', o: ['users always have the latest version', 'nothing to install except a browser', 'works without internet in all cases', 'less dependent on end devices'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 'p4p1', t: 'match', q: 'Input, process or output (late-arrivals system)?', o: [['arrival time typed by the secretary', 'input'], ['counting late arrivals per month', 'process'], ['warning letter to parents', 'output']] },
          { id: 'p4p2', t: 'tf', q: 'In the project you should offer the client at least three alternative solutions.', a: true },
          { id: 'p4p3', t: 'mcq', q: 'Which DFD is drawn for the current system in the analysis chapter?', o: ['context-level (Level 0) DFD', 'ERD', 'class diagram', 'no diagram'], a: 0 },
          { id: 'p4p4', t: 'mcq', q: 'Teachers work in different classrooms and need to see late students on phones. The most suitable option is…', o: ['a spreadsheet on the secretary’s PC', 'a web or mobile application', 'the paper notebook', 'a desktop app on one PC'], a: 1 },
          { id: 'p4p5', t: 'fill', q: 'Requirements are numbered so that each can be checked at the ________ stage.', a: ['evaluation'] },
        ],
        trainers: [{ name: 'DFD trainer', url: TR + '/dfd', what: 'Draw the context-level DFD of the current system: one process, the external entities and labelled data flows.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q1(c)', marks: 3, html: `${lateness}<p>Suggest one suitable application type as a solution for this new system. Justify your suggestion.</p>`, ms: '1 mark for the name of the platform, 1 mark for an advantage, 1 mark for its description. Web application: operations on servers, users always have the latest version; no need to install or update anything except browsers; less dependent on end devices / saves memory. Mobile application: easy access, portability; offline mode, data updated when online (max 3).' },
        ],
        homework: {
          marks: 12, minWords: 250,
          rubric: ['Current system described with an input–process–output table (3)', 'Three problems of the current system (2)', 'Three alternative solutions with advantages and disadvantages, one chosen and justified by criteria (4)', 'At least five numbered, specific and measurable requirements (3)'],
          variants: [
            '<b>Late-arrivals system</b> (the secretary’s notebook). Write a short Analysis: describe the current system with an input–process–output table, list three problems, compare three alternative solutions and choose one, and write at least five numbered requirements. Optional: draw the context DFD in the DFD trainer.',
            '<b>School library loans</b> (paper reader cards). Write a short Analysis: describe the current system with an input–process–output table, list three problems, compare three alternative solutions and choose one, and write at least five numbered requirements. Optional: draw the context DFD in the DFD trainer.',
            '<b>Classroom design requests</b> – teachers ask the designer on paper and requests get lost (bzfar case). Write a short Analysis: describe the current system with an input–process–output table, list three problems, compare three alternative solutions (e.g. website, mobile app, desktop app) and choose one, and write at least five numbered requirements.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.1C ======================= */
    test: {
      id: 't1c', title: 'Unit test 11.1C: Project development – analysis', minutes: 40,
      questions: [
        { id: 't1c01', t: 'order', q: 'Order the SDLC stages.', o: ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'] },
        { id: 't1c02', t: 'mcq', q: 'Comparing the new system with the client’s original requirements happens at…', o: ['design', 'implementation', 'evaluation', 'analysis'], a: 2 },
        { id: 't1c03', t: 'mcq', q: 'Agreeing screen layouts and report formats with the client is part of…', o: ['design', 'testing', 'evaluation', 'maintenance'], a: 0 },
        { id: 't1c04', t: 'tf', q: 'Requirements are collected at the analysis stage.', a: true },
        { id: 't1c05', t: 'match', q: 'Match the model.', o: [['linear, no going back', 'Waterfall'], ['short sprints with customer feedback', 'Agile'], ['cycles centred on risk analysis', 'Spiral']] },
        { id: 't1c06', t: 'multi', q: 'Benefits of the waterfall model:', o: ['clear structure', 'encourages documentation', 'easy to change requirements late', 'progress easy to understand from outside'], a: [0, 1, 3] },
        { id: 't1c07', t: 'mcq', q: 'A disadvantage of Agile:', o: ['customer must be involved constantly', 'no working software until the end', 'cannot change requirements', 'no testing'], a: 0 },
        { id: 't1c08', t: 'mcq', q: 'The model best for a large, high-risk project with unclear requirements:', o: ['Waterfall', 'Spiral', 'Batch', 'none'], a: 1 },
        { id: 't1c09', t: 'fill', q: 'In Agile, work is done in short cycles called ________.', a: ['sprints', 'sprint', 'iterations'] },
        { id: 't1c10', t: 'match', q: 'Match the advantage to the data collection method.', o: [['detailed answers, follow-up questions', 'interview'], ['many people quickly and cheaply', 'questionnaire'], ['shows what users really do', 'observation'], ['shows real data formats and limits', 'document analysis']] },
        { id: 't1c11', t: 'multi', q: 'Disadvantages of interviews:', o: ['time and resource intensive', 'interviewer bias', 'cannot ask follow-up questions', 'hard to cover many or distant people'], a: [0, 1, 3] },
        { id: 't1c12', t: 'mcq', q: 'A closed question with numeric answers gives… data.', o: ['qualitative', 'quantitative', 'encrypted', 'no'], a: 1 },
        { id: 't1c13', t: 'tf', q: '“Don’t you agree the old system is awful?” is a good neutral question.', a: false },
        { id: 't1c14', t: 'mcq', q: 'In the IPO table, “list of late students for today” is…', o: ['input', 'process', 'output', 'data store'], a: 2 },
        { id: 't1c15', t: 'mcq', q: 'Which requirement is measurable?', o: ['The system must be user-friendly.', 'The report must be generated in under 5 seconds.', 'The system must be modern.', 'Good design.'], a: 1 },
        { id: 't1c16', t: 'multi', q: 'Advantages of a web application:', o: ['latest version for every user', 'nothing to install except a browser', 'works without internet', 'less dependent on the device'], a: [0, 1, 3] },
        { id: 't1c17', t: 'mcq', q: 'An advantage of a mobile application:', o: ['portability and offline mode with sync', 'runs only on one PC', 'needs no development', 'large screen'], a: 0 },
        { id: 't1c18', t: 'tf', q: 'At least three alternative solutions should be compared before choosing one.', a: true },
      ],
      written: [
        { html: `${lateness}<p>(a) Choose two data collection methods for this project and justify each. (b) Compare the Waterfall and Agile models and recommend one for this project.</p>`, marks: 6, min: 70, ms: '(a) Two methods with justification linked to the scenario, e.g. interview with the secretary – detailed information about the current notebook, follow-up questions; document analysis of the notebook – real data, formats, stable source; questionnaire for students/teachers – many people quickly (2+1). (b) Waterfall – linear, clear structure, documentation, inflexible; Agile – short cycles, feedback, flexible, needs customer involvement (2); recommendation with a reason (1).' },
        { html: `${lateness}<p>Write four specific, measurable requirements for the new system and suggest a suitable application type with one justification.</p>`, marks: 4, min: 50, ms: 'Four specific, measurable requirements, e.g. record a late arrival in ≤ 3 clicks; monthly report per class; warning after 3 late arrivals; only the secretary and principal can edit records (½ each → 2). Application type (web or mobile) (1) with a justification (1).' },
      ],
    },
  });
})();
