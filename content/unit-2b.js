/* Unit 11.2B Project development: design – content.
   Theory is written for this course, based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked in each topic.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 and their mark schemes. */
(function () {
  const BZ = 'https://www.bzfar.org/publ/';
  const TR = 'https://sql-trainer-omega.vercel.app';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const img = (src, cap, w) => `<figure class="fig"><img src="${src}" alt="${cap}" ${w ? `style="max-width:${w}px"` : ''}><figcaption>${cap}</figcaption></figure>`;
  const coffee = '<p>A company creates an application for coffee house cashiers to take orders. The main functions are: authorisation; choosing from 4 main coffee types; registering the order; printing out the confirmation for the user about the order placed.</p>';
  const lateness = '<p>A school secretary uses a notebook to keep records of students who arrive late. The school principal hires a software developer to create an automated system for tracking students’ arrival times.</p>';
  const clinic = '<p>A small clinic used a spreadsheet with the columns ID, Client name, Gender, Date of Birth, Phone number, Address, Booking date, Booking time, Speciality, Doctor name to record visitors. It was decided to create a website where users can book an appointment.</p>';
  const store2025 = '<p>An online store has 2 access modes: customer mode and administrator mode. The database contains 3 tables: a table of customers and administrators, a table of orders, a table with a description of goods. The customer can order the desired product through log in. The administrator can add the product to the database.</p>';

  const dfdSymbols = `<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <rect x="10" y="30" width="120" height="50" fill="#fff" stroke="#111417" stroke-width="2"/><text x="70" y="60" text-anchor="middle" font-weight="600">Customer</text><text x="70" y="105" text-anchor="middle">External entity</text>
    <rect x="170" y="20" width="120" height="70" rx="12" fill="#fff" stroke="#111417" stroke-width="2"/><line x1="170" y1="42" x2="290" y2="42" stroke="#111417"/><text x="230" y="36" text-anchor="middle">1</text><text x="230" y="70" text-anchor="middle" font-weight="600">Place order</text><text x="230" y="115" text-anchor="middle">Process (verb + noun)</text>
    <path d="M330 35 H470 M330 75 H470 M330 35 V75" fill="none" stroke="#111417" stroke-width="2"/><line x1="360" y1="35" x2="360" y2="75" stroke="#111417"/><text x="345" y="60" text-anchor="middle">D1</text><text x="415" y="60" text-anchor="middle" font-weight="600">Orders</text><text x="400" y="105" text-anchor="middle">Data store</text>
    <line x1="500" y1="55" x2="620" y2="55" stroke="#111417" stroke-width="2"/><path d="M620 55 l-12 -6 v12 z" fill="#111417"/><text x="560" y="45" text-anchor="middle">order details</text><text x="560" y="105" text-anchor="middle">Data flow (labelled)</text></svg>`;
  const flowSymbols = `<svg viewBox="0 0 660 130" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="12.5">
    <rect x="10" y="25" width="90" height="40" rx="20" fill="#fff" stroke="#111417" stroke-width="2"/><text x="55" y="50" text-anchor="middle">START</text><text x="55" y="95" text-anchor="middle">Terminator</text>
    <path d="M135 25 H225 L205 65 H115 Z" fill="#fff" stroke="#111417" stroke-width="2"/><text x="170" y="50" text-anchor="middle">INPUT x</text><text x="170" y="95" text-anchor="middle">Input / output</text>
    <rect x="245" y="25" width="95" height="40" fill="#fff" stroke="#111417" stroke-width="2"/><text x="292" y="50" text-anchor="middle">s = s + x</text><text x="292" y="95" text-anchor="middle">Process</text>
    <path d="M410 15 L460 45 L410 75 L360 45 Z" fill="#fff" stroke="#111417" stroke-width="2"/><text x="410" y="49" text-anchor="middle">x &gt; 0?</text><text x="410" y="95" text-anchor="middle">Decision</text>
    <path d="M490 25 H570 L585 45 L570 65 H490 L475 45 Z" fill="#fff" stroke="#111417" stroke-width="2"/><text x="530" y="49" text-anchor="middle">i = 1, 10</text><text x="530" y="95" text-anchor="middle">Loop</text>
    <line x1="600" y1="45" x2="650" y2="45" stroke="#111417" stroke-width="2"/><path d="M650 45 l-10 -5 v10 z" fill="#111417"/><text x="625" y="95" text-anchor="middle">Flow line</text></svg>`;
  const wire = `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <rect x="10" y="10" width="500" height="280" fill="#fff" stroke="#111417" stroke-width="2"/><rect x="10" y="10" width="500" height="36" fill="#eef1f3" stroke="#111417"/>
    <text x="24" y="33" font-weight="700">LOGO</text>${['Home', 'Clubs', 'My bookings', 'Log out'].map((m, i) => `<text x="${170 + i * 85}" y="33">${m}</text>`).join('')}
    <text x="30" y="80" font-weight="700" font-size="16">Book a club session</text>
    <text x="30" y="112">Club</text><rect x="140" y="98" width="220" height="24" fill="#fff" stroke="#5a636b"/><text x="345" y="115">▾</text><text x="380" y="115" fill="#e8251a">drop-down list</text>
    <text x="30" y="146">Date</text><rect x="140" y="132" width="220" height="24" fill="#fff" stroke="#5a636b"/><text x="380" y="149" fill="#e8251a">date picker</text>
    <text x="30" y="180">Time</text>${['15:00', '16:00', '17:00'].map((t, i) => `<circle cx="${150 + i * 75}" cy="176" r="7" fill="#fff" stroke="#5a636b"/><text x="${162 + i * 75}" y="181">${t}</text>`).join('')}<text x="380" y="181" fill="#e8251a">radio buttons</text>
    <rect x="140" y="204" width="14" height="14" fill="#fff" stroke="#5a636b"/><text x="162" y="216">Remind me by SMS</text><text x="380" y="216" fill="#e8251a">check box</text>
    <rect x="140" y="238" width="110" height="32" rx="5" fill="#111417"/><text x="195" y="259" fill="#fff" text-anchor="middle">Book</text><text x="380" y="259" fill="#e8251a">button</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 2', units: [] };
  window.COURSE.units.push({
    id: '2b', code: '11.2B', term: 'Term 2', title: 'Project development: design',
    topics: [
      /* ======================= 1. Designing a new system ======================= */
      {
        id: 'b1', short: 'Design', title: 'Designing a new system',
        objectives: ['describe what is produced at the design stage of a project', 'link the SMART objectives of a system to its DFD, ERD, flowcharts and prototype'],
        source: [['bzfar: Project work. Stage design', BZ + 'sdlc/stages_of_sdlc/project_work_stage_design/47-1-0-92']],
        theory: [
          `<h3>Where design fits</h3><p>In the system life cycle the <b>analysis</b> stage answers <i>what</i> the client needs; the <b>design</b> stage answers <i>how</i> the new system will do it – before a single line of code is written. Every design document must be traceable to the previous one: objectives → DFD processes → flowcharts; DFD data stores → ERD tables → data dictionaries.</p>`,
          `<h3>The design stage of your project, step by step</h3><ol>
           <li><b>SMART objectives</b> of the new system (Specific, Measurable, Achievable, Relevant, Time-bound). They become the processes of the DFD.</li>
           <li><b>Level 1 DFD</b> – at least the processes Sign up, Sign in, Add data, Output data, Update data, and at least two data stores.</li>
           <li><b>ERD</b> built from the DFD data stores (the same number of tables), with 1:1 or 1:M relationships only.</li>
           <li><b>Data dictionary</b> for every ERD table.</li>
           <li><b>Flowcharts</b> – one for each DFD process, annotated.</li>
           <li><b>Menu structure</b> – the hierarchy of pages / modules.</li>
           <li><b>Prototypes</b> of the main window and of every input and output form, approved by the client.</li>
           <li><b>Hardware and software requirements</b> – minimum specifications with their purpose.</li>
           <li><b>Intended benefits</b> compared with the old system, and <b>limitations</b> of the solution.</li></ol>`,
          meme2('Starting to code without a design', ['🏗️', 'Day 1: “I’ll just start coding”'], ['🔥', 'Day 30: rewriting everything for the 4th time'], 'Design first'),
          { check: { id: 'b1c1', t: 'order', q: 'Put these design documents in the order they are produced in the project.', o: ['SMART objectives', 'Level 1 DFD', 'ERD', 'Data dictionaries', 'Flowcharts for each process'] } },
          `<h3>Analysis or design?</h3>${tbl(['Activity', 'Stage'], [['Interviewing users, observing the old system, questionnaires', 'Analysis'], ['Drawing the DFD, ERD, data dictionary and flowcharts', 'Design'], ['Coordinating report layouts and screen presentations', 'Design'], ['Comparing the finished system with the client’s original requirements', 'Evaluation']])}
           <h3>User-friendly interface</h3><p>The design of the screens should be intuitive and predictable, with clear navigation, good error handling and soft hints, and should speak the user’s language.</p>`,
          { check: { id: 'b1c2', t: 'mcq', q: 'At which stage are report layouts and screen presentations coordinated with the client?', o: ['Analysis', 'Design', 'Implementation', 'Evaluation'], a: 1 } },
        ],
        practice: [
          { id: 'b1p1', t: 'match', q: 'Match the activity to the stage.', o: [['Conversation with users of the new system to collect requirements', 'Analysis'], ['Creating the ERD and data dictionary', 'Design'], ['Comparing the system with the original requirements', 'Evaluation']] },
          { id: 'b1p2', t: 'mcq', q: 'In the project, the tables of the ERD must match…', o: ['the flowcharts', 'the data stores of the DFD', 'the menu items', 'the hardware list'], a: 1 },
          { id: 'b1p3', t: 'fill', q: 'One flowchart is drawn for each ________ of the DFD.', a: ['process'] },
          { id: 'b1p4', t: 'multi', q: 'Which are characteristics of a user-friendly website?', o: ['effective navigation', 'good error handling', 'intuitive and predictable', 'as many fonts as possible', 'soft hints for the user'], a: [0, 1, 2, 4] },
          { id: 'b1p5', t: 'tf', q: 'An M:N relationship in the project ERD shows that the data is not yet normalised.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q1(d)', marks: 2, html: `${lateness}<p>For each activity performed by the developer, state the appropriate system life cycle stage (Design or Evaluation) and give a reason:<br>• comparison of the developed new system with the client’s original requirements;<br>• conversation with users of the new system;<br>• coordination of report layouts and screen presentations of the new system.</p>`, ms: 'Comparison with the original requirements – Evaluation; conversation with users of the new system – Evaluation; coordination of report layouts and screen presentations – Design. 1 mark for each column (official answer table).' },
          { id: 2, src: 'Paper 2, 2023, Q4(b)', marks: 2, html: `${clinic}<p>Describe the essential characteristics of a user-friendly website.</p>`, ms: 'Effective navigation / good error handling / be intuitive, easy to use, predictable / be able to communicate with the user / provide the ability to personalise / be tolerant of user errors / speak the user’s language / give soft hints (any two).' },
        ],
        homework: {
          marks: 8, minWords: 180,
          rubric: ['Three SMART objectives for the scenario (3)', 'Lists the design documents you would produce and links each one to the objectives (3)', 'Describes one intended benefit compared with the old system and one limitation (2)'],
          variants: [
            '<b>School canteen pre-order system.</b> Students order lunch online before 10:00; the canteen sees how many portions to cook. Write three SMART objectives, explain which design documents you would produce and how they link to each other, and give one intended benefit and one limitation.',
            '<b>Hobby clubs system.</b> The school replaces a paper log of clubs, meetings and participants with an online system. Write three SMART objectives, explain which design documents you would produce and how they link to each other, and give one intended benefit and one limitation.',
            '<b>Lost-and-found service.</b> Students post found items with a photo and owners claim them after logging in. Write three SMART objectives, explain which design documents you would produce and how they link to each other, and give one intended benefit and one limitation.',
          ],
        },
      },

      /* ======================= 2. Level 1 DFD ======================= */
      {
        id: 'b2', short: 'DFD', title: 'Level 1 data flow diagram (DFD)',
        objectives: ['create the first level data flow diagram to input, process, store and output data for the computing system (11.2.2.1)', 'apply the rules for drawing DFDs'],
        source: [['bzfar: Data flow diagram (DFD)', BZ + 'sdlc/types_of_sdlc/data_flow_diagram_dfd/44-1-0-57']],
        theory: [
          `<h3>What a DFD shows</h3><p>A <b>data flow diagram</b> shows how data moves through a system: where it comes from (input), what happens to it (processing), where it is kept (storage) and where it goes (output). It does not show the order of steps or decisions – that is the job of a flowchart.</p>`,
          fig(dfdSymbols, 'The four DFD symbols'),
          `<ul><li><b>External entity</b> – a person, organisation or another system outside the system that supplies or receives data (customer, administrator, bank). It does not process data.</li>
           <li><b>Process</b> – transforms input data into output; numbered; named <b>verb + noun</b>: “Log in”, “Place order”, “Calculate bill”.</li>
           <li><b>Data store</b> – where data is kept for later use (Customers, Orders, Products); in a project usually a database table.</li>
           <li><b>Data flow</b> – an arrow showing data moving; <b>every flow is labelled</b> with the data it carries (order details, login and password).</li></ul>`,
          { check: { id: 'b2c1', t: 'match', q: 'Match the element to the symbol.', o: [['Customer', 'External entity'], ['Calculate total', 'Process'], ['Orders table', 'Data store'], ['payment details →', 'Data flow']] } },
          `<h3>Rules</h3><ul><li>Data cannot go directly from <b>entity to entity</b>, from <b>entity to data store</b>, from <b>data store to entity</b> or from <b>store to store</b> – a <b>process</b> must be in between.</li>
           <li>Every process has at least one input and one output: no <b>black hole</b> (inputs only), no <b>miracle</b> (outputs only), no <b>grey hole</b> (outputs that cannot come from the inputs).</li>
           <li>Every data store is read by and written to by processes.</li><li>Do not accept flows without labels or processes without verbs (mark scheme).</li></ul>`,
          meme2('Customer ➜ Orders (data store)', ['🙅', 'An entity writes straight into a table'], ['✅', 'Customer ➜ 2 Place order ➜ Orders'], 'Always put a process in between'),
          `<h3>Levels</h3><ul><li><b>Level 0 (context diagram)</b> – the whole system is <b>one process</b> with its external entities; no data stores.</li>
           <li><b>Level 1</b> – the single process is split into the main processes, with the data stores and flows between them.</li>
           <li><b>Level 2</b> – one complex process is split further.</li></ul>
           <p>To turn a Level 1 DFD back into Level 0: <b>combine all processes into one</b> and <b>delete the data stores</b>.</p>`,
          { check: { id: 'b2c2', t: 'multi', q: 'Which data flows break the DFD rules?', o: ['Customer → Admin', 'Customer → Orders (store)', 'Products (store) → Orders (store)', 'Customer → 1 Log in', '2 Place order → Orders (store)'], a: [0, 1, 2] } },
        ],
        practice: [
          { id: 'b2p1', t: 'mcq', q: 'Which is a correct name for a process?', o: ['Orders', 'Customer', 'Generate bill', 'Database'], a: 2, hints: ['A process name starts with a verb.'] },
          { id: 'b2p2', t: 'fill', q: 'A process that has inputs but no outputs is called a ________ hole.', a: ['black'] },
          { id: 'b2p3', t: 'order', q: 'Toy store: put the flow of data in order.', o: ['Shop assistant scans the chosen toy', 'Process 1 Scan barcode sends ToyID', 'Process 2 Generate bill reads Price and Toy description from the Toy database', 'The bill is presented to the client'] },
          { id: 'b2p4', t: 'mcq', q: 'How do you turn a Level 1 DFD into a Level 0 DFD?', o: ['add more processes', 'combine all processes into one and delete the data stores', 'remove the external entities', 'draw a flowchart'], a: 1 },
          { id: 'b2p5', t: 'tf', q: 'A DFD shows the order in which decisions are taken.', a: false, why: 'That is a flowchart; a DFD shows the movement of data.' },
          { id: 'b2p6', t: 'multi', q: 'Which are purposes of a DFD in system development?', o: ['shows how data moves between processes', 'shows the data stores of the system', 'gives a holistic view of the system that non-programmers understand', 'replaces the program code'], a: [0, 1, 2] },
        ],
        trainers: [{ name: 'DFD Creator trainer', url: TR + '/dfd', what: 'Read a scenario and build a Level 1 DFD step by step: entities → data stores → processes → data flows → rules check. Three scenarios.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q5', marks: 7, html: '<p>A toy store works as follows. All data about sold toys (<b>ToyID</b>, <b>Price</b>, <b>Toy Description</b>) are stored in the database <b>Toy Database</b>. Each toy has a <b>barcode</b>. A shop assistant <b>scans</b> each chosen toy with a barcode scanner. A process, <b>Generate Bill</b>, outputs a <b>Bill</b> which is presented to the client. <b>Toy Description</b> and <b>Price</b> for each product sold are printed in the bill.</p><p>(a) Write what must be written in each empty place of Figure 1 (processes, data flows, data store). [6] (b) Give the name for this type of diagram. [1]</p>', img: '/img/dfd-toystore.png', ms: '(a) 1 mark each: Scan Barcode; ToyID / Barcode; Generate Bill; Price; Toy Description; Toy Database. (b) Dataflow diagram / DFD; accept level 1 DFD; do not accept level 0 DFD.<br><img class="examimg" src="/img/ms-dfd-2023.png" alt="mark scheme DFD">' },
          { id: 2, src: 'Paper 2, 2025, Q5(a)–(c)', marks: 9, html: `${store2025}<p>(a) Describe a Level 1 DFD for this store: list the external entities, the processes (numbered, verb + noun), the data stores and every data flow with its label (draw it on paper first). [5]<br>(b) Write two rules to follow when creating a DFD. [2]<br>(c) List two steps to transform DFD Level 1 into DFD Level 0. [2]</p>`, ms: '(a) Entities customer, administrator (1); two processes e.g. view products, log in, place an order, add product (1); two other processes (1); data flows (1); three data stores: products, customers and administrators, orders (1). Do not accept flows without labels or processes without verbs. (b) An entity cannot provide data to another entity without processing / data cannot move directly from an entity to a data store / from a data store / from one store to another without being processed (any two). (c) Delete the data stores (1); combine all processes into one (1).<br><img class="examimg" src="/img/ms-dfd-2025.png" alt="mark scheme DFD">' },
          { id: 3, src: 'Paper 2, 2024, Q2(c)', marks: 7, html: '<p>An online store accepts orders through calls. An order includes customer information and information about ordered goods. The system checks if a client exists in the database, and if not, the details of the client are added; the order is placed; during checkout customers’ details can be edited. The manager can read and record information about current orders.</p><p>(i) Describe a DFD for this system (entities, processes, data stores, labelled flows). [5] (ii) Explain the purpose of DFD in system development. [2]</p>', ms: '(i) Entity (1); processes 1 and 2 (1); data stores clients and orders (1); 3 of 7 data flows correct (1); all 7 correct (1). (ii) A graphical representation of how data moves between processes / the processes or functions within the system / data storage / a holistic view of the entire software system (any two).<br><img class="examimg" src="/img/ms-dfd-2024.png" alt="mark scheme DFD">' },
        ],
        homework: {
          marks: 8, minWords: 160,
          rubric: ['External entities and data stores identified correctly (2)', 'At least 4 numbered processes named verb + noun (2)', 'All data flows listed with labels and directions, following the rules (3)', 'Explains how the Level 0 DFD of the same system would look (1)'],
          variants: [
            '<b>School canteen pre-order.</b> Students log in, see the menu, order lunch and pay from their balance; the cook sees the number of portions; the admin adds dishes. Describe a Level 1 DFD in text (entities, processes, stores, every labelled flow) and draw it on paper or in the DFD trainer. Then describe the Level 0 DFD.',
            '<b>Library e-catalogue.</b> Readers sign up, search for books and reserve them; the librarian adds books and records loans and returns. Describe a Level 1 DFD in text (entities, processes, stores, every labelled flow) and draw it on paper or in the DFD trainer. Then describe the Level 0 DFD.',
            '<b>Gym booking.</b> Members sign in, view the timetable and book sessions; trainers see the list of members for their session; the manager adds sessions. Describe a Level 1 DFD in text (entities, processes, stores, every labelled flow) and draw it on paper or in the DFD trainer. Then describe the Level 0 DFD.',
          ],
        },
      },

      /* ======================= 3. Database design ======================= */
      {
        id: 'b3', short: 'DB design', title: 'Database design: ERD and data dictionary',
        objectives: ['design the database of a new system from the DFD data stores', 'create an ERD and a data dictionary for the project (11.2.2.2, 11.4.2.1)'],
        source: [['bzfar: Entity-relationship diagrams', BZ + 'database/relational_databases/entity_relationship_diagrams/45-1-0-76'], ['bzfar: Data dictionary', BZ + 'database/relational_databases/data_dictionary/45-1-0-85']],
        theory: [
          `<h3>From DFD to database</h3><p>In the project the <b>data stores of the Level 1 DFD become the tables</b> of the database. The design of the database has three parts:</p><ol>
           <li><b>Tables with keys</b> – each data store → one table; choose the primary keys; normalise to 3NF (topic 11.2A-6).</li>
           <li><b>ERD</b> – the same number of tables as data stores, linked by 1:1 or 1:M relationships. An M:N relationship means a link table is missing.</li>
           <li><b>Data dictionary</b> for each table – field name, data type, size, key, validation, description, example.</li></ol>`,
          `<h3>Worked example: online store (exam 2025)</h3><p>Data stores in the DFD: <i>Users (customers and administrators)</i>, <i>Products</i>, <i>Orders</i>.</p>
           <p><code>User(<u>UserID</u>, Login, PasswordHash, Role)</code><br><code>Product(<u>ProductID</u>, Title, Price, Amount)</code><br><code>Order(<u>OrderID</u>, <i>UserID</i>, <i>ProductID</i>, Quantity, OrderDate)</code></p>
           <p>ERD: User 1 — M Order M — 1 Product.</p>
           ${tbl(['Field', 'Key', 'Type', 'Size', 'Validation', 'Description', 'Example'], [['OrderID', 'PK', 'INT', '10', 'auto increment, unique', 'order number', '1057'], ['UserID', 'FK', 'INT', '10', 'lookup in User', 'who ordered', '12'], ['ProductID', 'FK', 'INT', '10', 'lookup in Product', 'what was ordered', '3'], ['Quantity', '', 'INT', '3', 'range 1–100', 'number of items', '2'], ['OrderDate', '', 'DATE', '', 'not in the future', 'date of the order', '2026-12-08']])}`,
          meme('My ERD has M:N everywhere', '🕸️😵', 'Add link tables – your teacher will thank you', ''),
          { check: { id: 'b3c1', t: 'mcq', q: 'In the project, how many tables should the ERD have?', o: ['always 3', 'as many as the data stores in the DFD', 'as many as the processes', 'one'], a: 1 } },
          { check: { id: 'b3c2', t: 'mcq', q: 'In <code>Order(OrderID, UserID, ProductID, Quantity)</code>, UserID and ProductID are…', o: ['primary keys', 'foreign keys', 'composite keys', 'indexes only'], a: 1 } },
        ],
        practice: [
          { id: 'b3p1', t: 'mcq', q: 'Stores 1 — M Deliveries M — 1 Products. Which table has the foreign keys?', o: ['Stores', 'Products', 'Deliveries', 'all three'], a: 2 },
          { id: 'b3p2', t: 'multi', q: 'Which fields can be used as foreign keys in <code>Deliveries(Store_code, Product_code, Delivery_date, Product_count)</code>?', o: ['Store_code', 'Product_code', 'Delivery_date', 'Product_count'], a: [0, 1] },
          { id: 'b3p3', t: 'tf', q: 'A data dictionary is created for each table of the ERD.', a: true },
          { id: 'b3p4', t: 'match', q: 'Match the design document to its purpose.', o: [['DFD', 'how data moves between processes and stores'], ['ERD', 'which tables exist and how they are related'], ['Data dictionary', 'the fields of each table with types and validation']] },
          { id: 'b3p5', t: 'fill', q: 'Products table: which field is the primary key? <code>Products(Product_code, Title, Amount, Price_tg, Domestic_producer)</code>', a: ['Product_code'] },
        ],
        trainers: [{ name: 'Database trainer', url: TR + '/db', what: 'The whole path of database design and implementation: 0NF → 3NF → CREATE TABLE with keys → DML → INNER JOIN.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q7(a), (c)', marks: 5, html: '<p>The product supply management system uses 3 tables:</p><p><code>Products(Product_code, Title, Amount, Price_tg, Domestic_producer)</code><br><code>Stores(Store_code, Title, Address, Phone_number)</code><br><code>Deliveries(Store_code, Product_code, Delivery_date, Product_count)</code></p><p>(a) Describe the entity-relationship diagram (ERD) for the system: entities and both relationships with their types. [3] (c)(i) Identify the field(s) that can be used as a primary key for the table Products. (ii) Identify the field(s) that can be used as a foreign key for the table Deliveries. [2]</p>', ms: '(a) Define entities (1); relationship between Stores and Deliveries (1); relationship between Products and Deliveries (1) – accept answers with attributes and different symbols. (c)(i) Product_code (1). (ii) Store_code, Product_code – do not award if only one field is given (1).<br><img class="examimg" src="/img/ms-erd-2025.png" alt="mark scheme ERD">' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Tables derived from the data stores, with primary keys (2)', 'ERD described: relationships, types, foreign keys, no M:N (3)', 'Data dictionary for one table with at least 5 fields (3)'],
          variants: [
            '<b>School canteen pre-order</b> (data stores: Students, Dishes, Orders). Design the tables with keys, describe the ERD and write the data dictionary of the Orders table.',
            '<b>Library e-catalogue</b> (data stores: Readers, Books, Loans). Design the tables with keys, describe the ERD and write the data dictionary of the Loans table.',
            '<b>Gym booking</b> (data stores: Members, Sessions, Bookings). Design the tables with keys, describe the ERD and write the data dictionary of the Bookings table.',
          ],
        },
      },

      /* ======================= 4. Flowcharts ======================= */
      {
        id: 'b4', short: 'Flowcharts', title: 'Flowcharts for processes',
        objectives: ['design flowcharts for processes of computing systems (11.2.2.3)', 'use sequence, selection and iteration in a flowchart'],
        source: [['bzfar: Flowcharts', BZ + 'algorithms_programming/flowcharts/flowcharts/43-1-0-61']],
        theory: [
          `<h3>What a flowchart is</h3><p>A <b>flowchart</b> is a diagram of an algorithm: the steps and decisions needed to carry out a process, in order. In the project you draw <b>one flowchart for each DFD process</b> (Sign in, Add product, Place order…).</p>`,
          fig(flowSymbols, 'Flowchart symbols'),
          `<ul><li><b>Terminator</b> (rounded rectangle / oval) – START and END. Every flowchart must be finished with END.</li><li><b>Input / output</b> (parallelogram) – INPUT login, OUTPUT “Access denied”.</li><li><b>Process</b> (rectangle) – a calculation or action: count = count + 1, save data to the database.</li><li><b>Decision</b> (diamond) – a yes/no question with two exits.</li><li><b>Loop</b> (hexagon) – a counted loop: i = 1, 850.</li><li><b>Flow lines</b> (arrows) – the order of execution.</li></ul>
           <div class="key"><b>Exam rule:</b> marks are not awarded for incorrect block shapes, and full marks are not awarded for an unfinished flowchart.</div>`,
          { check: { id: 'b4c1', t: 'match', q: 'Match the block to its shape.', o: [['INPUT login, password', 'parallelogram'], ['password correct?', 'diamond'], ['count = count + 1', 'rectangle'], ['START', 'terminator (rounded)']] } },
          `<h3>Three structures</h3><ul><li><b>Sequence</b> – blocks one after another.</li><li><b>Selection</b> – a decision with “Yes” and “No” branches.</li><li><b>Iteration</b> – a loop: a loop block, or an arrow that returns to an earlier block (e.g. back to the input after a wrong password).</li></ul>`,
          meme('Me drawing a flowchart', '🔁🔁🔁', 'Forgot the END block', 'the loop never ends'),
          { check: { id: 'b4c2', t: 'mcq', q: 'After a wrong password the user should try again. Which structure shows this?', o: ['sequence only', 'a decision whose “No” branch returns to the input block', 'a data store', 'a terminator'], a: 1 } },
        ],
        practice: [
          { id: 'b4p1', t: 'order', q: 'Order the blocks of the flowchart “count late students” (850 students, lessons start at 8:30).', o: ['START', 'count = 0', 'Loop i = 1 to 850', 'Decision: time[i] > 8:30?', 'Yes: count = count + 1', 'After the loop: OUTPUT count', 'END'] },
          { id: 'b4p2', t: 'mcq', q: 'Which shape is used for “Save the data in the database”?', o: ['parallelogram', 'rectangle (process)', 'diamond', 'terminator'], a: 1, why: 'Saving is a process (the official mark scheme of 2023).' },
          { id: 'b4p3', t: 'tf', q: 'A decision block always has exactly two exits.', a: true },
          { id: 'b4p4', t: 'multi', q: 'Which elements must the Product Price Calculator flowchart have (mark scheme 2024)?', o: ['condition', 'loop', 'input', 'output', 'process', 'data store'], a: [0, 1, 2, 3, 4] },
          { id: 'b4p5', t: 'mcq', q: 'If the initial price is less than 1000 tenge, the selling price = price × 1.30, otherwise price × 1.15. Which block decides this?', o: ['loop', 'decision: price_paid < 1000?', 'terminator', 'input'], a: 1 },
        ],
        trainers: [{ name: 'Flowchart trainer', url: TR + '/flow', what: 'Symbols and rules → trace flowcharts → complete the dashed blocks → build your own flowcharts (exam tasks 2022–2025) in a block editor with a live diagram. The trainer runs your flowchart on test data, so any correct solution is accepted.' }],
        exam: [
          { id: 1, src: 'Paper 1, 2022, Q3(b)', marks: 4, html: `${coffee}<p>Draw a flowchart to show the authorisation process for the cashier. Draw it on paper, then describe it here block by block: <i>shape – text in the block – where the arrows go</i>.</p>`, ms: 'Input login and password (1); correct check of entered data (1); returning in case of error / output error message (1); success / enter to app (1). Do not award marks for incorrect block shapes.<br><img class="examimg" src="/img/ms-flow-2022.png" alt="mark scheme" style="max-width:160px">' },
          { id: 2, src: 'Paper 2, 2025, Q1(e)', marks: 4, html: `${lateness}<p>The school has 850 students. The first lesson starts at 8:30 am. Create a flowchart for counting late students, starting from the blocks below. Describe it block by block (shape – text – arrows).</p>`, img: '/img/flow-skeleton-2025.png', ms: 'Loop in the range from 1 to 850 (1); checking a time (1); incrementing the variable count (1); displaying the result (1). Do not award full marks for an unfinished flowchart.<br><img class="examimg" src="/img/ms-flow-2025.png" alt="mark scheme" style="max-width:300px">' },
          { id: 3, src: 'Paper 2, 2023, Q4(c)', marks: 5, html: `${clinic}<p>Draw a flowchart for the registration process of a client that includes: input of name, gender, email and password; the email validated on presence of “.” and “@”; the password validated on presence of uppercase letters and numbers; entered data stored in the database; a confirmation message that the password is accepted. Describe it block by block.</p>`, ms: 'Enter name, gender, e-mail, password (1); e-mail check including “.” and “@” (1); password check including uppercase letters and numbers (1); storing data (1); sensible output message (1). Award marks for password and email checks only if they are part of a decision loop.<br><img class="examimg" src="/img/ms-flow-2023.png" alt="mark scheme" style="max-width:280px">' },
          { id: 4, src: 'Paper 2, 2024, Q4(a)', marks: 5, html: '<p>A food store ordered a Product Price Calculator app. It records the product code, the product name, the price paid and the date of the order. If the initial price is less than 1000 tenge, the selling price is the initial price increased by 30%; otherwise it is increased by 15%. By the end of the day, the total profit from the sale of products is calculated. Draw a flowchart of the app using a loop structure and describe it block by block.</p>', ms: 'Condition (1); loop (1); input (1); output (1); process (1).' },
        ],
        homework: {
          marks: 8, minWords: 140,
          rubric: ['Describes the flowchart block by block with the correct shape for each block (3)', 'Uses a decision and a loop correctly (2)', 'Handles the wrong / unusual input (error message, return to input) (2)', 'Starts with START and finishes with END (1)'],
          variants: [
            '<b>Canteen balance.</b> A student enters the dish code and quantity; the system calculates the cost; if the balance is not enough it shows a message and asks again; otherwise it subtracts the cost and prints a receipt. Draw the flowchart on paper and describe every block.',
            '<b>Library return.</b> The librarian enters the book ID; the system finds the loan; if the book is more than 14 days late a fine of 50 tenge per day is calculated and shown; the loan is closed. Repeat for each returned book until the librarian enters 0. Draw the flowchart on paper and describe every block.',
            '<b>Olympiad results.</b> The teacher enters the scores of 30 students; the program counts how many scored at least 80 and finds the highest score, then outputs both. Draw the flowchart on paper and describe every block.',
          ],
        },
      },

      /* ======================= 5. Prototyping ======================= */
      {
        id: 'b5', short: 'Prototypes', title: 'Prototyping',
        objectives: ['explain the advantages and disadvantages of using prototypes when developing solutions (11.2.2.4)', 'design a labelled prototype of an input form'],
        source: [['bzfar: Prototyping', BZ + 'sdlc/stages_of_sdlc/prototyping/47-1-0-97']],
        theory: [
          `<h3>What is a prototype?</h3><p>A <b>prototype</b> is a model of the future system’s <b>interface</b> – screen layouts, menus and forms – made before the real system is built. It usually does not work (or works only partly), but it lets the client <b>see and try</b> how the system will look and behave. The client gives feedback and finally <b>approves</b> the prototype; in the project you attach a letter of approval.</p>
           <p>Prototypes are created at the <b>design</b> stage – drawn by hand, in PowerPoint, or with wireframing tools (moqups, Figma).</p>`,
          fig(wire, 'A low-fidelity prototype (wireframe) of an input form with labelled components'),
          `<h3>Types</h3><ul><li><b>Low-fidelity</b> – quick sketches / wireframes without colours; cheap, easy to change.</li><li><b>High-fidelity</b> – looks almost like the final product, may be clickable.</li><li><b>Throwaway</b> – built only to agree the requirements, then discarded.</li><li><b>Evolutionary</b> – improved step by step until it becomes the final system.</li></ul>`,
          { check: { id: 'b5c1', t: 'mcq', q: 'At which stage of the system life cycle is the prototype developed?', o: ['Analysis', 'Design', 'Testing', 'Evaluation'], a: 1 } },
          `<h3>Advantages and disadvantages</h3>${tbl(['Advantages', 'Disadvantages'], [['Users take part in the design and give quick feedback', 'Additional development costs; time-consuming'], ['Missing functions and errors are found much earlier', 'Can constrain the designer’s ideas'], ['Developers and users understand the system better', 'If the designer’s knowledge is limited, the complexity may be misjudged → unlimited development time'], ['Reduced time and cost of later changes', 'Users may expect the final system to be ready as soon as they see the prototype']])}`,
          meme2('The prototype', ['👀', 'Client: “Great! So it’s ready tomorrow?”'], ['😅', 'Developer: “It’s only a picture…”'], ''),
          { check: { id: 'b5c2', t: 'multi', q: 'Which are advantages of prototyping?', o: ['missing functionality is detected early', 'quick feedback from users', 'it always reduces the budget to zero', 'users and developers understand the system better'], a: [0, 1, 3] } },
          `<h3>Labelling components</h3><p>When you draw a prototype, write the <b>name of every component</b>: text box, drop-down list, radio buttons, check box, button, label, table, menu. In the exam full marks are given only if components are named.</p>`,
        ],
        practice: [
          { id: 'b5p1', t: 'match', q: 'Choose the component for each input.', o: [['Gender (one of two)', 'radio buttons'], ['Email', 'text box'], ['Doctor speciality from a list', 'drop-down list'], ['“I agree to the rules”', 'check box']] },
          { id: 'b5p2', t: 'mcq', q: 'Which is a disadvantage of prototyping?', o: ['users take part in the design', 'additional development costs', 'errors are found early', 'better understanding of requirements'], a: 1 },
          { id: 'b5p3', t: 'tf', q: 'An evolutionary prototype is thrown away after the requirements are agreed.', a: false },
          { id: 'b5p4', t: 'multi', q: 'An administrator page for managing orders should contain (mark scheme 2025)…', o: ['an orders table with attributes', 'a main menu / navigation', 'at least two buttons with names (save, edit, delete)', 'a video background'], a: [0, 1, 2] },
          { id: 'b5p5', t: 'fill', q: 'A quick sketch of a screen layout without colours and real content is called a ________.', a: ['wireframe', 'low-fidelity prototype', 'low fidelity prototype'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q4(d)–(f)', marks: 5, html: `${clinic}<p>(d) Draw a prototype of the user registration form on paper and list here every component with its name and purpose. [3]<br>(e) Write one disadvantage of using a prototype when developing a new system. [1]<br>(f) Name the stage of the system life cycle in which the prototype is developed. [1]</p>`, ms: '(d) 1 mark for text box / text field; 1 mark for radio button / list box / drop-down / combo box; 1 mark for button. Full marks only if components are named. (e) Additional development costs / time consuming. (f) Design.<br><img class="examimg" src="/img/ms-proto-2023.png" alt="mark scheme" style="max-width:320px">' },
          { id: 2, src: 'Paper 2, 2025, Q2', marks: 6, html: '<p>An online store is to be designed for viewing and selling sports accessories. It will have an administrator mode: the administrator views and manages the orders list.</p><p>(a) Create a prototype of this page on paper and describe its components here. [4]<br>(b) Give one advantage of using a prototype in a project. [1]<br>(c) Give one disadvantage of using a prototype in a project. [1]</p>', ms: '(a) Order table with attributes (1); main menu / navigation (1); at least two buttons with names, e.g. save / edit / delete (2). (b) Easy detection of missing functionality / quick feedback / reduced time and costs / developers and users both understand the system better. (c) Prototype design can constrain a designer’s ideas / complexity misjudged → unlimited development time.<br><img class="examimg" src="/img/ms-proto-2025.png" alt="mark scheme">' },
        ],
        homework: {
          marks: 8, minWords: 160,
          rubric: ['Describes a prototype of two screens with every component named (3)', 'Explains how the client’s feedback could change the prototype (1)', 'Two advantages and two disadvantages of prototyping, explained for this scenario (4)'],
          variants: [
            '<b>School canteen app.</b> Describe a prototype of (1) the menu screen where a student chooses dishes and quantity and (2) the order confirmation screen. Name every component. Then explain two advantages and two disadvantages of prototyping for this project.',
            '<b>Library e-catalogue.</b> Describe a prototype of (1) the search screen with filters and (2) the book page with a “Reserve” button. Name every component. Then explain two advantages and two disadvantages of prototyping for this project.',
            '<b>Clinic booking website.</b> Describe a prototype of (1) the booking form and (2) the doctor’s daily schedule page. Name every component. Then explain two advantages and two disadvantages of prototyping for this project.',
          ],
        },
      },

      /* ======================= 6. Hardware and software requirements ======================= */
      {
        id: 'b6', short: 'HW & SW', title: 'Hardware and software requirements',
        objectives: ['determine the minimum hardware requirements for implementing a new system (11.3.2.1)', 'justify the choice of software for implementing a new system (11.3.1.4)'],
        source: [['bzfar: Hardware & software requirements', BZ + 'computer_system_hardware/input_ouput_devices/hardware_software_requirements/10-1-0-100']],
        theory: [
          `<h3>Hardware requirements</h3><p><b>Hardware requirements</b> are the <b>minimum</b> (and recommended) parameters of the equipment needed for the new system to work without delays: processor speed, amount of RAM, free storage space, graphics card, screen resolution, network connection, and peripheral devices (barcode scanner, fingerprint scanner, receipt printer, UPS).</p>
           <p>Each choice must be <b>justified by the client’s needs</b> – not by your personal preference. Example: “a 17-inch flat monitor, because the receptionist reads a dense timetable and the desk is small”. The ideal solution runs on the client’s existing hardware.</p>`,
          `<h3>Why discuss them early?</h3><ul><li>to make sure the hardware is compatible with the new system;</li><li>to know what is needed to run the system;</li><li>to provide optimum performance;</li><li>to set a budget.</li></ul>`,
          { check: { id: 'b6c1', t: 'multi', q: 'Why are minimum hardware requirements discussed at the early stages of development?', o: ['to check compatibility', 'to know what is needed to run the system', 'to set a budget', 'to choose the colour of the logo'], a: [0, 1, 2] } },
          `<h3>Software requirements</h3><p><b>Software requirements</b> are the programs needed to perform all the functions of the new system – for the <b>developer</b> (code editor, local server such as Apache in XAMPP, DBMS such as MySQL) and for the <b>user</b> (operating system, web browser).</p>
           <h3>Choosing the software</h3>${tbl(['Type', 'Meaning', 'Pros', 'Cons'], [['General-purpose (off-the-shelf)', 'can be used for a variety of tasks (spreadsheet, word processor)', 'immediately available, cheaper, tested by many users, user groups for help', 'may lack required functions or include unnecessary ones'], ['Bespoke (custom-written)', 'developed to meet the user’s specific requirements', 'only the functions needed, the company owns the code and can adapt it', 'higher initial cost, development takes time, needs ongoing maintenance'], ['Special-purpose', 'can only be used for one particular task', 'does that task very well', 'cannot be used for anything else']])}`,
          meme('Justify your hardware', '🖥️💸', '“Because it’s the best” is NOT a justification', 'link every choice to the client’s needs'),
          `<h3>Choosing the type of application</h3><ul><li><b>Web application</b> – runs on a server, so users always have the latest version and install nothing except a browser; saves memory on devices.</li><li><b>Mobile application</b> – easy, portable access; can work offline and update data when online.</li><li><b>Desktop application</b> – works on one computer without the internet; no hosting costs.</li></ul>`,
          { check: { id: 'b6c2', t: 'mcq', q: 'A store wants software that contains only the functions it needs and that it can change without permission from a third party. It should choose…', o: ['general-purpose software', 'bespoke (custom-written) software', 'special-purpose software', 'a game'], a: 1 } },
        ],
        practice: [
          { id: 'b6p1', t: 'match', q: 'Match the description to the software type.', o: [['can be used for a variety of tasks', 'General-purpose'], ['developed for the user’s specific requirements', 'Bespoke'], ['can only be used for one particular task', 'Special-purpose']] },
          { id: 'b6p2', t: 'multi', q: 'Which are hardware requirements for a new school clubs system (exam 2025)?', o: ['reliable network equipment', 'backup devices and storage', 'uninterruptible power supplies', 'a DBMS'], a: [0, 1, 2], why: 'A DBMS is software.' },
          { id: 'b6p3', t: 'mcq', q: 'Which is an advantage of a web application over a desktop application?', o: ['works without the internet', 'users always have the latest version and install nothing except a browser', 'no server is needed', 'it is always free'], a: 1 },
          { id: 'b6p4', t: 'tf', q: '“I chose an i9 processor because I like it” is a good justification of a hardware requirement.', a: false },
          { id: 'b6p5', t: 'mcq', q: 'One disadvantage of bespoke software is…', o: ['it contains unnecessary functions', 'higher initial cost and development time', 'it is mass produced', 'nobody owns the code'], a: 1 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2022, Q3(e)', marks: 2, html: `${coffee}<p>Give two reasons why minimum requirements for hardware should be discussed at early stages of system development.</p>`, ms: 'To ensure that hardware devices are compatible for a new system / to know what is needed to run a system / to provide an optimum performance / to set a budget (max 2).' },
          { id: 2, src: 'Paper 2, 2025, Q3(b)', marks: 2, html: '<p>A school has introduced a new system for managing hobby clubs, their participants, meetings and leaders, replacing a paper log. Specify two hardware requirements when implementing this new system.</p>', ms: 'Reliable network equipment / backup devices and storage systems / uninterruptible power supplies. Accept other suitable answers (max 2).' },
          { id: 3, src: 'Paper 1, 2024, Q3(b); Paper 1, 2025, Q3(a)', marks: 4, html: '<p>A store wants to digitalise its daily purchasing and selling details to make it easier to control them.<br>(i) Give one reason the store should buy general purpose software in this case. [1]<br>(ii) Give one reason why the store might decide to order custom-written software. [1]<br>(iii) State one advantage and one disadvantage of implementing bespoke software. [2]</p>', ms: '(i) Immediately available / probably cheaper as it is mass produced / free of bugs as used by many / user groups to help. (ii) Only contains the functions required / the company retains the licence / can be adapted without permission from a third party / includes functions not available in general purpose software. (iii) Advantage: custom-built to meet specific needs / the organisation owns the code. Disadvantage: higher initial cost / development requires time / ongoing maintenance and support.' },
          { id: 4, src: 'Paper 2, 2025, Q1(c)', marks: 3, html: `${lateness}<p>Suggest one suitable application type as a solution for this new system. Justify your suggestion.</p>`, ms: '1 mark for the name of the platform, 1 mark for an advantage, 1 mark for its description. Web application: operations on servers, users always have the latest version; no need to install or update anything except browsers; less dependent on end devices / saves memory. Mobile application: easy access, portability; offline mode, data updated when online (max 3).' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['At least three hardware requirements with minimum specifications (3)', 'Each hardware choice justified by the client’s needs (2)', 'Software for the developer and for the user, with the choice between general-purpose and bespoke justified (3)'],
          variants: [
            '<b>School canteen pre-order system</b> (students order on phones, the cook uses a computer in the kitchen, receipts are printed). Write the minimum hardware and software requirements and justify every choice.',
            '<b>Library e-catalogue with barcode scanning</b> (two librarian computers, a barcode scanner, readers search from home). Write the minimum hardware and software requirements and justify every choice.',
            '<b>Clinic booking website</b> (the receptionist computer, a printer for appointment slips, patients book online, data must not be lost during power cuts). Write the minimum hardware and software requirements and justify every choice.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.2B ======================= */
    test: {
      id: 't2b', title: 'Unit test 11.2B: Project development – design', minutes: 40,
      questions: [
        { id: 't2b01', t: 'mcq', q: 'The tables of the project ERD are derived from…', o: ['the flowcharts', 'the data stores of the DFD', 'the external entities', 'the menu structure'], a: 1 },
        { id: 't2b02', t: 'mcq', q: 'Coordinating report layouts and screen presentations is done at the stage of…', o: ['analysis', 'design', 'evaluation', 'maintenance'], a: 1 },
        { id: 't2b03', t: 'match', q: 'Match the element to the DFD symbol.', o: [['Customer', 'external entity'], ['Place order', 'process'], ['Orders', 'data store'], ['order details', 'data flow']] },
        { id: 't2b04', t: 'multi', q: 'Which flows break the DFD rules?', o: ['Customer → Administrator', 'Customer → Orders (data store)', '1 Log in → Users (data store)', 'Products (store) → Orders (store)'], a: [0, 1, 3] },
        { id: 't2b05', t: 'mcq', q: 'A process with inputs but no outputs is a…', o: ['miracle', 'black hole', 'grey hole', 'data store'], a: 1 },
        { id: 't2b06', t: 'mcq', q: 'How do you transform a Level 1 DFD into Level 0?', o: ['delete the data stores and combine all processes into one', 'delete the external entities', 'add numbers to the processes', 'draw an ERD'], a: 0 },
        { id: 't2b07', t: 'fill', q: 'A DFD process name consists of a verb and a ________.', a: ['noun'] },
        { id: 't2b08', t: 'tf', q: 'In the project ERD, many-to-many relationships should be resolved with link tables.', a: true },
        { id: 't2b09', t: 'multi', q: 'Which fields are foreign keys in <code>Deliveries(Store_code, Product_code, Delivery_date, Product_count)</code>?', o: ['Store_code', 'Product_code', 'Delivery_date', 'Product_count'], a: [0, 1] },
        { id: 't2b10', t: 'match', q: 'Match the flowchart block to its shape.', o: [['INPUT login', 'parallelogram'], ['count = count + 1', 'rectangle'], ['time > 8:30?', 'diamond'], ['i = 1, 850', 'hexagon']] },
        { id: 't2b11', t: 'mcq', q: 'In the exam, which flowchart is not given full marks?', o: ['one without an END block', 'one drawn with a ruler', 'one with a loop', 'one with comments'], a: 0 },
        { id: 't2b12', t: 'order', q: 'Order the blocks: count students with a temperature above 37.0 among 600 students.', o: ['START', 'count = 0', 'Loop i = 1 to 600', 'temp[i] > 37.0? Yes → count = count + 1', 'OUTPUT count', 'END'] },
        { id: 't2b13', t: 'mcq', q: 'A prototype is created at the stage of…', o: ['analysis', 'design', 'implementation', 'evaluation'], a: 1 },
        { id: 't2b14', t: 'multi', q: 'Which are disadvantages of prototyping?', o: ['additional development costs', 'time-consuming', 'can constrain the designer’s ideas', 'errors are found early'], a: [0, 1, 2] },
        { id: 't2b15', t: 'match', q: 'Choose the form component.', o: [['Gender', 'radio buttons'], ['Speciality from a list', 'drop-down list'], ['Name', 'text box'], ['Send the form', 'button']] },
        { id: 't2b16', t: 'multi', q: 'Which are reasons to discuss minimum hardware requirements early?', o: ['compatibility', 'to know what is needed to run the system', 'optimum performance', 'to set a budget', 'to choose a font'], a: [0, 1, 2, 3] },
        { id: 't2b17', t: 'mcq', q: 'Software developed to meet the user’s specific requirements is…', o: ['general-purpose', 'bespoke', 'special-purpose', 'freeware'], a: 1 },
        { id: 't2b18', t: 'mcq', q: 'An advantage of general-purpose software for a small store is…', o: ['it contains only the functions the store needs', 'it is immediately available and probably cheaper', 'the store owns the code', 'it cannot have bugs'], a: 1 },
        { id: 't2b19', t: 'mcq', q: 'Which advantage belongs to a web application?', o: ['works fully offline', 'users always have the latest version; only a browser is needed', 'needs no server', 'no internet connection is ever required'], a: 1 },
        { id: 't2b20', t: 'tf', q: 'A data dictionary is written for every table of the ERD.', a: true },
      ],
      written: [
        { html: '<p>(Paper 2, 2025, Q5(b)–(c)) (a) Write two rules to follow when creating a data flow diagram. (b) List two steps to transform DFD Level 1 into DFD Level 0.</p>', marks: 4, min: 25, ms: '(a) An entity cannot provide data to another entity without processing / data cannot move directly from an entity to a data store, from a data store, or from one store to another without being processed (any two). (b) Delete the data stores (1); combine all processes into one (1).' },
        { html: `<p>(Paper 2, 2023, Q4(c)) ${clinic} Describe, block by block (shape – text – arrows), a flowchart for the registration of a client: input of name, gender, email and password; email check for “.” and “@”; password check for uppercase letters and numbers; storing the data; a confirmation message.</p>`, marks: 5, min: 50, ms: 'Enter name, gender, e-mail, password (1); e-mail check including “.” and “@” (1); password check including uppercase letters and numbers (1); storing data (1); sensible output message (1). Checks only count if they are part of a decision loop.' },
      ],
    },
  });
})();
