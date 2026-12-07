/* Unit 11.1A Computer systems: software – content.
   Theory is written for this course, based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked in each topic.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const BZ = 'https://www.bzfar.org/publ/';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;

  const box = (x, y, w, t, fill = '#fff', stroke = '#111417') => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="6" fill="${fill}" stroke="${stroke}"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle">${t}</text>`;
  const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5a636b"/>`;
  const softTree = `<svg viewBox="0 0 700 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <rect x="290" y="10" width="120" height="34" rx="6" fill="#111417"/><text x="350" y="32" text-anchor="middle" fill="#fff" font-weight="600">Software</text>
    ${ln(350, 44, 160, 80)}${ln(350, 44, 540, 80)}
    ${box(90, 80, 140, 'System software', '#fde8e7', '#e8251a')}${box(470, 80, 150, 'Application software', '#e6f4ec', '#18794e')}
    ${ln(160, 114, 40, 160)}${ln(160, 114, 120, 160)}${ln(160, 114, 200, 160)}${ln(160, 114, 280, 160)}
    ${box(5, 160, 70, 'OS')}${box(85, 160, 72, 'Utilities')}${box(165, 160, 80, 'Translators')}${box(253, 160, 76, 'Libraries')}
    ${ln(545, 114, 400, 160)}${ln(545, 114, 530, 160)}${ln(545, 114, 640, 160)}
    ${box(345, 160, 115, 'General-purpose')}${box(470, 160, 115, 'Special-purpose')}${box(595, 160, 100, 'Bespoke')}
    <text x="167" y="225" text-anchor="middle" fill="#5a636b">runs and looks after the computer</text><text x="520" y="225" text-anchor="middle" fill="#5a636b">does a job for the user</text></svg>`;
  const aiCircles = `<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="14">
    <ellipse cx="260" cy="130" rx="250" ry="122" fill="#eef1f3" stroke="#111417"/><text x="260" y="34" text-anchor="middle" font-weight="600">Artificial Intelligence</text><text x="260" y="52" text-anchor="middle" fill="#5a636b" font-size="12">machines doing “intelligent” tasks</text>
    <ellipse cx="260" cy="150" rx="175" ry="88" fill="#e6f4ec" stroke="#18794e"/><text x="260" y="90" text-anchor="middle" font-weight="600" fill="#18794e">Machine Learning</text><text x="260" y="107" text-anchor="middle" fill="#5a636b" font-size="12">learns patterns from data</text>
    <ellipse cx="260" cy="175" rx="100" ry="48" fill="#fde8e7" stroke="#e8251a"/><text x="260" y="172" text-anchor="middle" font-weight="600" fill="#e8251a">Deep Learning</text><text x="260" y="190" text-anchor="middle" fill="#5a636b" font-size="12">many-layer neural networks</text></svg>`;
  const transl = `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <defs><marker id="ar1a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111417"/></marker></defs>
    ${box(10, 20, 150, 'Source code (Python)')}<line x1="160" y1="37" x2="250" y2="37" stroke="#111417" marker-end="url(#ar1a)"/>${box(250, 20, 140, '<tspan font-weight="600">Compiler</tspan>', '#fde8e7', '#e8251a')}<line x1="390" y1="37" x2="480" y2="37" stroke="#111417" marker-end="url(#ar1a)"/>${box(480, 20, 190, 'Executable file (.exe)')}
    ${box(10, 80, 150, 'Source code (Python)')}<line x1="160" y1="97" x2="250" y2="97" stroke="#111417" marker-end="url(#ar1a)"/>${box(250, 80, 140, '<tspan font-weight="600">Interpreter</tspan>', '#e6f4ec', '#18794e')}<line x1="390" y1="97" x2="480" y2="97" stroke="#111417" marker-end="url(#ar1a)"/>${box(480, 80, 190, 'Line translated + run at once')}
    ${box(10, 140, 150, 'Assembly (LDA, ADD)')}<line x1="160" y1="157" x2="250" y2="157" stroke="#111417" marker-end="url(#ar1a)"/>${box(250, 140, 140, '<tspan font-weight="600">Assembler</tspan>', '#eef1f3')}<line x1="390" y1="157" x2="480" y2="157" stroke="#111417" marker-end="url(#ar1a)"/>${box(480, 140, 190, 'Machine code 1:1')}</svg>`;

  window.COURSE = window.COURSE || { term: 'Term 2', units: [] };
  window.COURSE.units.push({
    id: '1a', code: '11.1A', term: 'Term 1', title: 'Computer systems: software',
    topics: [
      /* ======================= 1. Software classification ======================= */
      {
        id: 's1', short: 'Software types', title: 'Classification of software',
        objectives: ['classify software into system and application software (11.3.1.1)', 'describe open-source and closed-source (proprietary) software'],
        source: [['bzfar: Classification of software', BZ + 'software/applications/classification_of_software_klassifikacija_programmnogo_obespechenija/15-1-0-26']],
        theory: [
          `<h3>Hardware needs software</h3><p><b>Hardware</b> is the physical part of a computer you can touch: processor, memory, screen, keyboard. <b>Software</b> is the set of programs – lists of instructions – that tell the hardware what to do. Without software a computer is just an expensive box.</p>
           <p>All software falls into two big families:</p><ul>
           <li><b>System software</b> – runs and maintains the computer itself and provides a platform for other programs. The user often does not even notice it working. Examples: the operating system, antivirus, disk defragmenter, compiler.</li>
           <li><b>Application software</b> – helps the user do a particular job: write an essay, edit a photo, play music, book a ticket. Examples: word processor, browser, game, school e-journal.</li></ul>`,
          fig(softTree, 'The software family tree'),
          { check: { id: 's1c1', t: 'match', q: 'Is each program system or application software?', o: [['Operating system', 'system software'], ['Spreadsheet', 'application software']], hints: ['Does it look after the computer, or does a job for the user?'] } },
          `<h3>System vs application software – key differences</h3>${tbl(['', 'System software', 'Application software'], [
            ['Purpose', 'controls hardware, runs the computer, gives a platform for apps', 'performs a specific task for the user'],
            ['Dependence', 'works without application software', 'needs system software (an OS) to run'],
            ['When it runs', 'starts when the computer is switched on and runs all the time', 'runs only when the user opens it'],
            ['User interaction', 'mostly works in the background', 'the user works with it directly'],
            ['Who writes it', 'written in low-level or system languages, close to hardware', 'usually written in high-level languages'],
            ['Examples', 'Windows, Linux, drivers, antivirus, compiler', 'Word, Chrome, Photoshop, games'],
          ])}`,
          meme2('How a computer sees it', ['🛠️ System software', '“I keep the lights on.”'], ['🎨 Application software', '“I make the user happy.”'], 'Both are needed: apps cannot run without the OS'),
          { check: { id: 's1c2', t: 'mcq', q: 'Which statement is TRUE?', o: ['Application software can run without an operating system', 'System software starts when the computer is switched on', 'A browser is system software', 'A compiler is application software'], a: 1, hints: ['Which software is running before you open anything?'], why: 'The OS loads when the computer starts and runs all the time; applications run on top of it.' } },
          `<h3>Open-source and closed-source software</h3><p>Software is also classified by its <b>licence</b> – what you are allowed to do with it.</p><ul>
           <li><b>Open-source software</b> is released under a licence that lets anyone <b>see, copy, modify and share the source code</b>, usually without paying a fee or royalty. Examples: Linux, LibreOffice, Firefox, Python.</li>
           <li><b>Closed-source (proprietary) software</b> – the source code is kept secret by the company that owns it. You buy a licence to <i>use</i> the program but you cannot change it. Examples: Microsoft Windows, Adobe Photoshop.</li></ul>
           ${tbl(['', 'Open-source', 'Closed-source'], [['Cost', 'usually free', 'licence must be bought'], ['Source code', 'can be read and changed', 'hidden, cannot be changed'], ['Support', 'community forums, no guaranteed support', 'official customer support, regular updates'], ['Security', 'many people check the code, but attackers can read it too', 'code is protected; bugs are fixed only by the owner'], ['Functionality', 'may be smaller', 'often a wider range of functions']])}`,
          { check: { id: 's1c3', t: 'multi', q: 'Which are advantages of closed-source software over open-source (exam 2024)?', o: ['official customer support', 'regular updates', 'you can modify the source code', 'source code is protected'], a: [0, 1, 3], hints: ['Changing the code is an open-source feature.'] } },
        ],
        practice: [
          { id: 's1p1', t: 'match', q: 'Classify each program.', o: [['Disk defragmenter', 'system – utility'], ['Media player', 'application'], ['Printer driver', 'system – part of the OS'], ['Python compiler', 'system – translator']] },
          { id: 's1p2', t: 'tf', q: 'Open-source software lets the user read and modify the source code.', a: true },
          { id: 's1p3', t: 'mcq', q: 'A school wants free office software that its IT club may change. The best choice is…', o: ['closed-source software', 'open-source software', 'a computer game', 'a device driver'], a: 1 },
          { id: 's1p4', t: 'multi', q: 'Choose TWO differences between system and application software.', o: ['System software controls the hardware; application software does user tasks', 'Application software needs system software to run', 'System software always costs more', 'Application software runs all the time in the background'], a: [0, 1] },
          { id: 's1p5', t: 'fill', q: 'Software whose source code is kept secret by the owner is called ________-source software.', a: ['closed', 'proprietary'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q5(a)', marks: 2, html: '<p>An IT school trains information security specialists. The school uses various types of software.</p><p>Describe two features of open-source software.</p>', ms: 'Generally an open-source software is free to use / the source code is free to modify / an open-source software does not offer extensive support / open source enables technology agility (max 2).' },
          { id: 2, src: 'Paper 1, 2024, Q3(a)', marks: 4, html: '<p>Software can be open-source or closed-source.</p><p>(i) Describe open-source software. [2]<br>(ii) Give two advantages of closed-source software over open-source software. [2]</p>', ms: '(i) Software that is released under a software licence that… (1) …permits each recipient to copy and modify the software (1); does not require recipients to pay a fee or royalty… (1) …for the permission to copy, modify or distribute the software (1) (max 2). (ii) Range of functionality / security (as source code is protected) / customer support / regular updates / troubleshooting available (max 2).' },
        ],
        homework: {
          marks: 8, minWords: 160,
          rubric: ['Every program from the list classified correctly as system or application, with the subtype (3)', 'Three differences between system and application software explained with your own examples (3)', 'Licence (open- or closed-source) of two programs identified and one advantage of each explained (2)'],
          variants: [
            '<b>Your home computer.</b> List 8 programs installed on your home computer or phone. Classify each as system or application software (with the subtype). Explain three differences between the two families using your programs as examples. Choose one open-source and one closed-source program from your list and give one advantage of each.',
            '<b>The school computer lab.</b> The lab has: Windows, drivers for the projector, an antivirus, 7-Zip, Python with IDLE, Microsoft Word, Chrome, GIMP. Classify each (with the subtype), explain three differences between system and application software using these programs, and for GIMP (open-source) and Word (closed-source) give one advantage of each.',
            '<b>A small design studio</b> uses Linux, a backup utility, a printer driver, Photoshop, Inkscape, Telegram, Zoom and Firefox. Classify each (with the subtype), explain three differences between system and application software using these programs, and for Inkscape (open-source) and Photoshop (closed-source) give one advantage of each.',
          ],
        },
      },

      /* ======================= 2. Application software ======================= */
      {
        id: 's2', short: 'Applications', title: 'Application software: general, special, bespoke',
        objectives: ['describe general-purpose, special-purpose and bespoke application software (11.3.1.3)', 'compare off-the-shelf and custom-written software and justify a choice (11.3.1.4)'],
        source: [['bzfar: Application software', BZ + 'software/applications/application_software/15-1-0-25']],
        theory: [
          `<h3>Three kinds of application software</h3><ul>
           <li><b>General-purpose software</b> – off-the-shelf software that can be used for <b>many different tasks</b>. A spreadsheet can hold marks, a budget or a timetable. Examples: word processor, spreadsheet, presentation software, database software (DBMS).</li>
           <li><b>Special-purpose software</b> – off-the-shelf software made for <b>one particular task</b>. Examples: web browser, media player, email client, photo editor, an IDE for programming, a tax calculator.</li>
           <li><b>Bespoke (custom-written) software</b> – written <b>specially for one client</b> to meet their exact requirements. Examples: a booking system for one airline, the school’s own e-journal, a CRM for one bank.</li></ul>
           <p><b>Off-the-shelf</b> means ready-made and sold to everyone – you can download or buy it today.</p>`,
          { check: { id: 's2c1', t: 'match', q: 'Match the description to the software type (exam 2023).', o: [['It can only be used for one particular task.', 'Special-purpose software'], ['It is off-the-shelf software that can be used for a variety of tasks.', 'General-purpose software'], ['It is developed to meet the user’s specific requirements.', 'Bespoke software']], hints: ['“Specific requirements of one user” = made to order.'] } },
          meme('When the client says “Just make it like Excel, but only for us”', '🧑‍💼➡️👨‍💻', 'That is bespoke software', 'and it will take months'),
          `<h3>Off-the-shelf or bespoke?</h3>${tbl(['', 'Off-the-shelf (general / special purpose)', 'Bespoke (custom-written)'], [
            ['Cost', 'cheaper – the cost of development is shared by many buyers', 'expensive – one client pays for all the development'],
            ['Availability', 'available immediately', 'takes time to analyse, design, write and test'],
            ['Testing', 'used by thousands of people, so most bugs are already found and fixed', 'tested only by the developer and the client – may contain bugs'],
            ['Support', 'user groups, forums, tutorials, training courses', 'support only from the developer, often paid'],
            ['Functions', 'may contain functions you never use and miss some you need', 'contains exactly the functions the client needs'],
            ['Ownership', 'you buy a licence to use it', 'the client can own the code and change it without permission from a third party'],
          ])}
           <p><b>How to choose:</b> if a ready-made product already does the job (keeping marks, writing letters) – buy off-the-shelf. If the organisation has a unique process, needs to integrate with its own systems or wants a competitive advantage – order bespoke software.</p>`,
          { check: { id: 's2c2', t: 'mcq', q: 'A store wants to start using software tomorrow and has a small budget. It should choose…', o: ['bespoke software', 'off-the-shelf software', 'a new operating system', 'a compiler'], a: 1, hints: ['Which type is available immediately and is cheaper?'], why: 'Off-the-shelf software is available immediately and is cheaper because it is mass-produced.' } },
          { check: { id: 's2c3', t: 'multi', q: 'Which are disadvantages of bespoke software?', o: ['higher initial cost', 'development takes time', 'it contains many unnecessary functions', 'ongoing maintenance and support must be paid for'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 's2p1', t: 'match', q: 'Classify each program.', o: [['Spreadsheet', 'general-purpose'], ['Web browser', 'special-purpose'], ['Booking system written for Air Astana', 'bespoke']] },
          { id: 's2p2', t: 'tf', q: 'Off-the-shelf software is usually free of most bugs because it has been used by many people.', a: true },
          { id: 's2p3', t: 'mcq', q: 'Which is an advantage of bespoke software?', o: ['It is available immediately', 'It is cheap', 'It contains only the functions the client needs', 'There are many online forums about it'], a: 2 },
          { id: 's2p4', t: 'fill', q: 'Ready-made software that is sold to many customers is called off-the-________ software.', a: ['shelf'] },
          { id: 's2p5', t: 'mcq', q: 'An IDE such as PyCharm is an example of…', o: ['general-purpose software', 'special-purpose software', 'bespoke software', 'a utility'], a: 1, why: 'It is ready-made and has one purpose – writing programs.' },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q3(b); Paper 1, 2025, Q3(a)', marks: 4, html: '<p>A store wants to digitalise its daily purchasing and selling details to make it easier to control them.<br>(i) Give one reason the store should buy general purpose software in this case. [1]<br>(ii) Give one reason why the store might decide to order custom-written software. [1]<br>(iii) State one advantage and one disadvantage of implementing bespoke software. [2]</p>', ms: '(i) Immediately available / probably cheaper as it is mass produced / free of bugs as used by many / there is often a user group to help with troubleshooting. (ii) Only contains the functions required / the company retains the licence / can be adapted without permission from a third party / includes functions not available in general purpose software. (iii) Advantage: custom-built to meet specific needs / the organisation owns the code. Disadvantage: higher initial cost / development requires time / ongoing maintenance and support.' },
        ],
        homework: {
          marks: 8, minWords: 180,
          rubric: ['Three suitable programs proposed (one general-purpose, one special-purpose, one bespoke) and linked to the scenario (3)', 'Off-the-shelf and bespoke compared on at least three criteria (cost, time, testing, support, functions) (3)', 'Clear final recommendation justified by the scenario (2)'],
          variants: [
            '<b>A family pharmacy</b> with 3 branches wants to keep track of medicines, sales and expiry dates. Propose a general-purpose, a special-purpose and a bespoke solution, compare off-the-shelf and bespoke software for the pharmacy on at least three criteria, and recommend one with a justification.',
            '<b>A driving school</b> wants to plan lessons, keep records of students and send reminders. Propose a general-purpose, a special-purpose and a bespoke solution, compare off-the-shelf and bespoke software for the school on at least three criteria, and recommend one with a justification.',
            '<b>A city sports centre</b> wants online booking of courts, membership cards and reports for the manager. Propose a general-purpose, a special-purpose and a bespoke solution, compare off-the-shelf and bespoke software for the centre on at least three criteria, and recommend one with a justification.',
          ],
        },
      },

      /* ======================= 3. System software ======================= */
      {
        id: 's3', short: 'System software', title: 'System software: OS, utilities, translators, libraries',
        objectives: ['describe the components of system software (11.3.1.2)', 'explain the purpose of utility programs, translators and library programs'],
        source: [['bzfar: System software', BZ + 'software/system_software/system_software_classification/14-1-0-294']],
        theory: [
          `<h3>Four groups of system software</h3><ol>
           <li><b>Operating system (OS)</b> – the main program that manages hardware, memory, files, processes and the user interface (next topics).</li>
           <li><b>Utility programs</b> – small programs that <b>maintain, protect and tune</b> the computer.</li>
           <li><b>Translators</b> – convert program code written by a programmer into machine code (compiler, interpreter, assembler).</li>
           <li><b>Library programs</b> – collections of ready-made, tested routines (functions) that programmers reuse instead of writing them again, e.g. <code>math.sqrt()</code> in Python or a DLL in Windows.</li></ol>`,
          `<h3>Utility programs</h3>${tbl(['Utility', 'What it does'], [
            ['Antivirus', 'scans files and memory, detects and removes or quarantines malware'],
            ['Disk defragmenter', 'puts the scattered parts of files on a hard disk back together so they are read faster'],
            ['Disk cleanup', 'deletes temporary and unnecessary files to free space'],
            ['File compression', 'makes files smaller (ZIP, RAR) for storage and sending'],
            ['Backup', 'copies data to another place so it can be restored after loss'],
            ['Disk formatting / checking', 'prepares a disk for use, finds and marks bad sectors'],
            ['Firewall', 'filters network traffic and blocks unauthorised connections'],
          ])}`,
          { check: { id: 's3c1', t: 'match', q: 'Match each problem to the utility that solves it.', o: [['The disk is full of temporary files', 'disk cleanup'], ['A file is too big to email', 'file compression'], ['A virus deleted your project', 'backup (restore)'], ['The hard disk reads files slowly', 'defragmenter']], hints: ['Think: which tool would you open first?'] } },
          meme('Me: “I’ll back up my project tomorrow”', '💻🔥', 'The laptop: “Tomorrow?”', 'Backup is a utility – use it today'),
          `<h3>Translators</h3><p>Computers only execute <b>machine code</b> (binary). Programmers write <b>source code</b> in a programming language, so a translator is needed.</p><ul>
           <li><b>Compiler</b> – translates the <b>whole program at once</b> into an executable (object) file. The program then runs without the compiler. Errors are listed after compilation.</li>
           <li><b>Interpreter</b> – translates and executes the program <b>one line at a time</b>. It stops at the first error, so it is good for learning and debugging. It is needed every time the program runs.</li>
           <li><b>Assembler</b> – translates <b>assembly language</b> into machine code; one assembly instruction usually becomes one machine instruction.</li></ul>`,
          fig(transl, 'Three kinds of translator'),
          { check: { id: 's3c2', t: 'mcq', q: 'Which translator produces an executable file that runs without the translator?', o: ['interpreter', 'compiler', 'library', 'defragmenter'], a: 1, hints: ['Which one translates the whole program at once?'] } },
          { check: { id: 's3c3', t: 'tf', q: 'A library program is a collection of pre-written, tested routines that programmers can reuse.', a: true } },
        ],
        practice: [
          { id: 's3p1', t: 'match', q: 'Match the program to the group of system software.', o: [['Linux', 'operating system'], ['WinRAR', 'utility'], ['Python interpreter', 'translator'], ['math module in Python', 'library program']] },
          { id: 's3p2', t: 'multi', q: 'Which are advantages of an interpreter (exam 2023)?', o: ['relatively easy to debug – errors are shown when each line runs', 'takes less memory for translation', 'creates an executable file', 'the whole code translates faster'], a: [0, 1], why: 'Creating an executable and fast whole-program translation are compiler advantages.' },
          { id: 's3p3', t: 'mcq', q: 'Which utility puts fragments of files on a hard disk back together?', o: ['antivirus', 'defragmenter', 'firewall', 'compression'], a: 1 },
          { id: 's3p4', t: 'tf', q: 'A compiled program has to be translated again every time it is run.', a: false },
          { id: 's3p5', t: 'fill', q: 'A ________ translates assembly language into machine code.', a: ['assembler'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q10(a)', marks: 4, html: '<p>A compiler and interpreter are translator programs that translate high-level programming language code into low-level programming language code.</p><p>(i) Describe two advantages of using a compiled programming language over an interpreted one. [2]<br>(ii) Describe two advantages of using an interpreted programming language instead of a compiled one. [2]</p>', ms: '(i) Does not need to compile every time the program is executed / creates an executable or object file / the whole code translates faster (max 2). (ii) Relatively easy to debug, find errors – displays errors when each instruction is run / takes less memory for translation / each line of code is translated to machine code and executed at the same time (max 2).' },
          { id: 2, src: 'Paper 2, 2022, Q1(b)–(c)', marks: 6, html: '<p>A teacher gives students an executable file (*.exe) that helps to calculate and manage their pocket money.</p><p>(b)(i) Give two advantages of giving only the executable file. [2]<br>(ii) Give two disadvantages of giving only the executable file. [2]<br>(c) Give one reason why the teacher uses an interpreter. Explain your answer. [2]</p>', ms: '(b)(i) It can be executed on any computer / no need for additional software / students cannot make changes (impossible to break) / no room for breach of copyright (max 2). (ii) It is impossible to adjust for each student / any changes have to be made centrally by the teacher and spread again / students cannot see the algorithm or logic / students cannot make changes – not flexible / the file may be infected with a virus (max 2). (c) For education purposes… so students interact with the code line by line / for debugging… interpreters read code line by line, which helps to find errors at early stages / adding new blocks of code… to test the added code immediately, separately from the rest (reason 1 + explanation 1).' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['Four utilities chosen for the scenario, each with its purpose explained (4)', 'Choice of compiler or interpreter justified for the scenario (2)', 'Explains how library programs help the developer (2)'],
          variants: [
            '<b>A school computer lab</b> of 30 PCs is slow, full of old files and sometimes infected from USB sticks. Recommend four utilities and explain each. The programming teacher must choose between a compiler and an interpreter for Grade 8 beginners – advise and justify. Explain how library programs help students write programs.',
            '<b>A freelance video editor</b> keeps huge project files on a laptop and sends them to clients. Recommend four utilities and explain each. She also writes small scripts to rename files – should she use a compiled or an interpreted language? Justify. Explain how library programs help her write scripts.',
            '<b>A small accounting office</b> keeps clients’ financial data on 5 computers. Recommend four utilities and explain each. A developer will give the office a finished program that clients must not change – compiler or interpreter? Justify. Explain how library programs help the developer.',
          ],
        },
      },

      /* ======================= 4. OS functions ======================= */
      {
        id: 's4', short: 'OS functions', title: 'Functions of an operating system',
        objectives: ['explain the main functions of an operating system (11.3.1.3)'],
        source: [['bzfar: Functions of operating system', BZ + 'software/operating_system/operating_systems/34-1-0-29']],
        theory: [
          `<h3>The OS is the manager of the computer</h3><p>An <b>operating system</b> is system software that controls the hardware, manages resources and lets the user and the applications work with the computer. Examples: Windows, macOS, Linux, Android, iOS.</p>
           <p>Think of the OS as a school principal: teachers (applications) do the teaching, but the principal decides who uses which classroom (memory), sets the timetable (processor time), keeps the archive (files) and checks who comes in (security).</p>`,
          `<h3>Main functions</h3>${tbl(['Function', 'What the OS does'], [
            ['User interface', 'gives the user a way to communicate with the computer – GUI, command line, voice'],
            ['Input / output control', 'receives data from input devices and sends data to output devices'],
            ['Hardware & peripheral management', 'uses <b>device drivers</b> to talk to printers, cameras, keyboards'],
            ['File management', 'creates, names, saves, copies, deletes files and folders; controls access'],
            ['Memory management', 'decides which program gets which part of RAM, moves data between RAM and virtual memory, protects programs from each other'],
            ['Processor management / multitasking', 'shares CPU time between processes so several programs seem to run at once'],
            ['Software management', 'loads, runs, installs and removes applications'],
            ['Interrupt & error handling', 'reacts to interrupts (key pressed, printer out of paper) and shows error messages'],
            ['Security', 'user accounts, passwords, access rights, updates'],
          ])}<p>Programs ask the OS for these services through an <b>API</b> (application programming interface) – for example, “open this file” or “draw a window” – so programmers do not have to control the hardware directly.</p>`,
          { check: { id: 's4c1', t: 'match', q: 'Match the situation to the OS function.', o: [['You plug in a new printer and it works', 'hardware management via drivers'], ['Music plays while you type an essay', 'multitasking / processor management'], ['You enter a password to log in', 'security'], ['You rename a folder', 'file management']], hints: ['Which manager would be responsible?'] } },
          meme('Chrome with 40 tabs:', '🐷🧠', 'The OS: “Fine. Virtual memory it is.”', 'memory management in action'),
          { check: { id: 's4c2', t: 'mcq', q: 'Which OS function decides which program gets space in RAM?', o: ['file management', 'memory management', 'user interface', 'error handling'], a: 1 } },
        ],
        practice: [
          { id: 's4p1', t: 'multi', q: 'Which are functions of an operating system?', o: ['memory management', 'interrupt handling', 'writing essays', 'management of user accounts', 'editing photos'], a: [0, 1, 3] },
          { id: 's4p2', t: 'fill', q: 'Small programs that let the OS communicate with a particular hardware device are called device ________.', a: ['drivers', 'driver'] },
          { id: 's4p3', t: 'tf', q: 'Applications use an API to ask the operating system for services.', a: true },
          { id: 's4p4', t: 'mcq', q: 'The printer runs out of paper and a message appears. Which function is this?', o: ['interrupt and error handling', 'file management', 'multitasking', 'software installation'], a: 0 },
          { id: 's4p5', t: 'order', q: 'Put the steps in order: the user saves a file.', o: ['The user clicks “Save” in the application', 'The application asks the OS through the API', 'The OS finds free space on the disk', 'The OS writes the data and updates the file table'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q6(b)', marks: 2, html: '<p>Explain two functions of an operating system.</p>', ms: 'Provides an interface for computer interaction / management of hardware and peripherals / processor management for multitasking / management and loading of software / management of user accounts / control of inputs and outputs / memory management / interrupt handling / error handling / security (max 2). For “explain”, say what the OS does.' },
          { id: 2, src: 'Paper 1, 2024, Q4(a)', marks: 3, html: '<p>A student uses his tablet for drawing. The tablet has an operating system.</p><p>Describe the tasks performed by the operating system to manage the main memory in the tablet.</p>', ms: 'Reads / writes data to / from RAM (1), e.g. current data or instructions from an app so the CPU can access it (1); allocates virtual memory (1) when there is insufficient RAM to run a program (1); allocates RAM to optimise performance (1); paging / segmentation (1) (max 3).' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['At least five OS functions explained (5)', 'Each function illustrated with a real action from the scenario (2)', 'Explains what an API is and why programmers need it (1)'],
          variants: [
            '<b>Your phone in one morning.</b> Describe your morning with your smartphone (alarm, music, messages, camera, charging). For at least five OS functions, explain what the OS did at each moment. Explain what an API is using one app as an example.',
            '<b>Printing a school project.</b> You open a Word file from a USB stick, add a photo, print it and save it. For at least five OS functions, explain what the OS did at each step. Explain what an API is using Word as an example.',
            '<b>An online lesson.</b> You join a video lesson, share your screen, open a browser and a Python IDE at the same time, and your headphones disconnect. For at least five OS functions, explain what the OS did. Explain what an API is using the video app as an example.',
          ],
        },
      },

      /* ======================= 5. Types of OS ======================= */
      {
        id: 's5', short: 'OS types', title: 'Types of operating systems',
        objectives: ['compare single-user and multi-user, single-tasking and multitasking operating systems (11.3.1.4–5)', 'describe real-time, network and batch operating systems'],
        source: [['bzfar: Types of operating systems (part 1)', BZ + 'software/operating_system/types_of_operating_systems_part_1/34-1-0-30'], ['bzfar: Types of operating systems (part 2)', BZ + 'software/operating_system/types_of_operating_systems_part_2/34-1-0-104']],
        theory: [
          `<h3>By number of users and tasks</h3><ul>
           <li><b>Single-user, single-tasking</b> – one user, one program at a time. Example: an old MS-DOS, a simple embedded device (washing machine).</li>
           <li><b>Single-user, multitasking</b> – one user runs several programs at the same time. Example: Windows on a laptop, Android.</li>
           <li><b>Multi-user</b> – many users work with the same computer’s resources at the same time, each with their own <b>account</b>, files and rights; users can be put into <b>groups</b>. Example: Linux / Windows Server on a school server.</li></ul>
           <p><b>Multitasking</b> does not mean the CPU does everything at once: the OS gives each process a tiny slice of time and switches very quickly, so programs seem to run together.</p>`,
          { check: { id: 's5c1', t: 'mcq', q: 'Your laptop plays music while you write an essay. Its OS is…', o: ['single-user, single-tasking', 'single-user, multitasking', 'batch', 'real-time'], a: 1 } },
          `<h3>Special types</h3>${tbl(['Type', 'Key idea', 'Used for', 'Pros / cons'], [
            ['<b>Real-time OS (RTOS)</b>', 'responds to input within a guaranteed, very short time (deadline)', 'aircraft autopilot, ABS brakes, life-support machines, industrial robots', '+ fast, predictable, reliable; − expensive, complex, usually runs only a few tasks'],
            ['<b>Network OS (NOS)</b>', 'runs on a server, manages users and shared resources of a network', 'school or office networks: shared files, printers, databases', '+ central security and backups, shared resources, remote access; − server is a single point of failure, needs an administrator, costly'],
            ['<b>Batch OS</b>', 'collects similar jobs into a batch and processes them together with no user interaction', 'payroll, utility bills, bank statements at night', '+ efficient for large volumes, computer used when idle; − no interaction, errors found only after the whole batch, results are delayed'],
          ])}
           <p>A network OS manages user accounts through <b>authentication</b> (checking who you are – login, password) and <b>authorisation</b> (deciding what you are allowed to access).</p>`,
          meme('Batch OS at 03:00', '🌙🧾🧾🧾', '“Printing 50 000 electricity bills. Nobody touch me.”', 'no user interaction'),
          { check: { id: 's5c2', t: 'match', q: 'Match the system to the OS type.', o: [['Pacemaker / life support', 'real-time OS'], ['School server with student accounts', 'network OS'], ['Monthly salary calculation at night', 'batch OS']], hints: ['Which one has strict deadlines? Which one has no user present?'] } },
          { check: { id: 's5c3', t: 'multi', q: 'Which are features of a batch operating system (exam 2023)?', o: ['jobs with similar requirements are grouped and run together', 'doesn’t require user interaction', 'responds within milliseconds', 'data is collected for a period and then processed'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 's5p1', t: 'tf', q: 'In a multi-user OS each user has their own account and access rights.', a: true },
          { id: 's5p2', t: 'mcq', q: 'Why is a network OS suitable for a school attendance database used by many teachers?', o: ['files can be shared and security is handled centrally on the server', 'it has no user accounts', 'it runs without a network', 'it is a real-time OS'], a: 0 },
          { id: 's5p3', t: 'mcq', q: 'One disadvantage of a network OS is…', o: ['the server is a single point of failure', 'users cannot share printers', 'there is no security', 'it cannot store files'], a: 0 },
          { id: 's5p4', t: 'fill', q: 'Checking who the user is (login and password) is called ________; deciding what they may access is authorisation.', a: ['authentication'] },
          { id: 's5p5', t: 'multi', q: 'Where is a real-time OS needed?', o: ['aircraft flight control', 'car airbags', 'printing bank statements overnight', 'industrial robot arm'], a: [0, 1, 3] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q6(c)', marks: 2, html: '<p>Some computers use batch operating systems. Give two features of the batch operating system.</p>', ms: 'Jobs with similar requirements are batched together and run through the computer as a group / data is collected for a defined period of time and processed as a pack of similar tasks / sorting is performed before processing / doesn’t require user interaction (max 2).' },
          { id: 2, src: 'Paper 1, 2022, Q7(b)', marks: 3, html: '<p>A programmer develops a new system to capture and store data about students’ attendance. A network operating system is used to work with a database in the new system.</p><p>Explain why a network operating system is appropriate in this case.</p>', ms: 'The files of the database could be shared among the staff who work with it / highly stable centralised servers / data security can be provided because of user authentication / security concerns are handled through servers / server access is possible remotely from different locations and types of systems (max 3).' },
          { id: 3, src: 'Paper 1, 2025, Q3(b); Paper 1, 2022, Q4(c)', marks: 6, html: '<p>(a) Describe how a network operating system implements user account management. [2]<br>(b) Identify the purpose of the following features of a multi-user operating system: (i) having accounts [2]; (ii) working in user groups [2].</p>', ms: '(a) NOS provides user authentication and authorisation mechanisms… (1) …ensuring that only authorised users can access network resources (1) / NOS verifies user identities… (1) …to assign appropriate access rights (1). (b)(i) To restrict permission… for security reasons… for using different accounts / separate working space. (ii) To get access to specific materials… to divide by tasks.' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['Correct OS type chosen for each of the three systems (3)', 'Each choice justified with features of that OS type (3)', 'One disadvantage of each chosen type explained (2)'],
          variants: [
            '<b>A hospital</b> has (1) a heart-monitoring machine in intensive care, (2) a network of 40 computers for doctors with shared patient records, (3) a system that prints all patients’ bills at the end of each month. Choose an OS type for each, justify it, and give one disadvantage of each type.',
            '<b>An airport</b> has (1) a runway-lights and radar control system, (2) office computers that share files and printers, (3) a nightly job that calculates staff salaries. Choose an OS type for each, justify it, and give one disadvantage of each type.',
            '<b>A car factory</b> has (1) robot arms that weld car bodies, (2) the engineers’ network with shared drawings, (3) a weekly report of production figures processed overnight. Choose an OS type for each, justify it, and give one disadvantage of each type.',
          ],
        },
      },

      /* ======================= 6. User interfaces ======================= */
      {
        id: 's6', short: 'Interfaces', title: 'User interfaces: GUI, CLI, NLI, gestures',
        objectives: ['compare command-line, graphical, natural-language and gesture-based interfaces (11.3.1.11–14)'],
        source: [['bzfar: User interface', BZ + 'software/system_software/types_of_user_interfaces/14-1-0-105']],
        theory: [
          `<h3>What is a user interface?</h3><p>The <b>user interface (UI)</b> is the part of the system through which a person and a computer communicate: how the user gives commands and how the computer shows results.</p>`,
          tbl(['Interface', 'How it works', 'Advantages', 'Disadvantages'], [
            ['<b>Graphical (GUI)</b>', 'Windows, Icons, Menus, Pointer (WIMP); touch screens', 'easy for beginners, intuitive, no commands to learn, many programs look similar', 'needs more memory, processing power and bandwidth; slower for repetitive expert tasks'],
            ['<b>Command-line (CLI)</b>', 'the user types text commands, e.g. <code>ping</code>, <code>ls</code>, <code>ipconfig</code>', 'uses very few resources, fast for experts, commands can be combined into scripts, works over slow remote connections (Telnet/SSH)', 'commands must be learned; easy to make typing mistakes; hard for beginners'],
            ['<b>Natural-language (NLI)</b>', 'the user speaks or types ordinary sentences – Siri, Alexa, chatbots', 'natural, hands-free, helpful for people with disabilities', 'language is ambiguous – misunderstanding, accents, homophones, limited vocabulary'],
            ['<b>Gesture-based (GRI)</b>', 'movements of hands or body – swipe, pinch, Kinect, VR controllers', 'intuitive, no keyboard, good for games and sterile environments (surgery)', 'gestures can be misread, users must learn them, tiring arms, limited set of commands'],
          ]),
          { check: { id: 's6c1', t: 'match', q: 'Match the example to the interface.', o: [['Typing ipconfig in a terminal', 'CLI'], ['“Alexa, play some music”', 'natural-language'], ['Swiping and pinching on a tablet', 'gesture-based'], ['Clicking icons with a mouse', 'GUI']] } },
          meme2('Choosing an interface', ['🖱️ GUI', '“I’ll click it.”'], ['⌨️ CLI', '“I’ll type it. In 0.3 seconds.”'], 'Beginners love GUI, administrators love CLI'),
          { check: { id: 's6c2', t: 'mcq', q: 'Why does a system administrator manage a remote server through a CLI?', o: ['the server does not need to run a graphical interface, so fewer resources and less bandwidth are used', 'CLI is easier for beginners', 'CLI never allows mistakes', 'CLI shows pictures'], a: 0, hints: ['Think about memory, CPU and network.'] } },
        ],
        practice: [
          { id: 's6p1', t: 'fill', q: 'WIMP stands for Windows, Icons, Menus and ________.', a: ['pointer', 'pointers'] },
          { id: 's6p2', t: 'mcq', q: 'One disadvantage of a natural-language interface is…', o: ['it is ambiguous and can misinterpret the user', 'it uses a mouse', 'it needs typed commands', 'it is only for experts'], a: 0 },
          { id: 's6p3', t: 'tf', q: 'A GUI usually needs more memory and processing power than a CLI.', a: true },
          { id: 's6p4', t: 'mcq', q: 'A surgeon wants to browse X-ray images without touching anything. Best interface?', o: ['CLI', 'gesture-based', 'keyboard menus', 'batch'], a: 1 },
          { id: 's6p5', t: 'multi', q: 'Choose disadvantages of a gesture-based interface.', o: ['gestures may be misinterpreted', 'users must learn and remember gestures', 'needs typed commands', 'limited range of commands'], a: [0, 1, 3] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q4(b)', marks: 2, html: '<p>A system administrator controls a server using a command line interface. State one advantage and one disadvantage of using a command line interface for managing the server work.</p>', ms: 'Advantages: the server does not need a complex OS and so does not use unnecessary computing resources / can run complex commands quickly / the server does not need to run a GUI. Disadvantages: difficult for novices / need to know the commands first / easy to make mistakes, e.g. typing errors. 1 mark for advantage, 1 mark for disadvantage.' },
          { id: 2, src: 'Paper 1, 2025, Q3(c)', marks: 2, html: '<p>Write one disadvantage of each of the following user interfaces: natural-language; gesture-recognition.</p>', ms: 'Natural language: ambiguous, leading to misinterpretation / may struggle with colloquial language, homophones or context / users may need to learn specific commands / limited vocabulary. Gesture recognition: misinterpretation – fails to distinguish gestures accurately / users must learn and remember gestures / limited range of commands. 1 mark for each interface.' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['Suitable interface chosen for each of the users (3)', 'Each choice justified with features of the interface (3)', 'One problem of each chosen interface and how to reduce it (2)'],
          variants: [
            '<b>A smart home</b> is used by (1) a grandmother who does not like computers, (2) a teenager who loves gadgets, (3) the IT technician who configures the home server remotely. Choose an interface for each, justify it, and describe one problem of each interface and how to reduce it.',
            '<b>A museum</b> wants an interface for (1) visitors at an interactive exhibit, (2) a visually impaired visitor, (3) the administrator who updates 50 exhibit computers. Choose an interface for each, justify it, and describe one problem of each interface and how to reduce it.',
            '<b>A hospital</b> wants an interface for (1) a surgeon during an operation, (2) a receptionist booking appointments, (3) the network administrator. Choose an interface for each, justify it, and describe one problem of each interface and how to reduce it.',
          ],
        },
      },

      /* ======================= 7. Programming languages ======================= */
      {
        id: 's7', short: 'Languages', title: 'Low-level and high-level programming languages',
        objectives: ['describe the generations of programming languages and compare low-level and high-level languages (11.5.1.1–2)'],
        source: [['bzfar: Low and high level languages', 'http://www.bzfar.org/publ/algorithms_programming/programming_languages/low_and_high_level_languages/42-1-0-39']],
        theory: [
          `<h3>Generations of programming languages</h3>${tbl(['Generation', 'Language', 'Example', 'Level'], [
            ['1GL', 'machine code', '<code>10110000 01100001</code>', 'low-level'],
            ['2GL', 'assembly language', '<code>LDA A</code> · <code>ADD ONE</code> · <code>STA A</code>', 'low-level'],
            ['3GL', 'high-level procedural / OOP languages', 'Python, C++, Java, Pascal', 'high-level'],
            ['4GL', 'languages close to human language for a specific area', 'SQL: <code>SELECT name FROM Students</code>', 'high-level'],
            ['5GL', 'describe the problem and constraints, the system finds the solution', 'Prolog, AI systems', 'high-level'],
          ])}
           <ul><li><b>Machine code</b> – binary instructions the CPU executes directly. No translation is needed.</li>
           <li><b>Assembly language</b> uses short <b>mnemonics</b> instead of binary. Usually <b>one assembly instruction is translated into one machine-code instruction</b> by an assembler.</li>
           <li><b>High-level languages</b> use English-like words and maths notation. One line usually becomes many machine instructions; a compiler or interpreter is needed.</li></ul>`,
          { check: { id: 's7c1', t: 'order', q: 'Order from the LOWEST level to the HIGHEST.', o: ['Machine code (1GL)', 'Assembly language (2GL)', 'Python (3GL)', 'SQL (4GL)'] } },
          `<h3>Low-level vs high-level</h3>${tbl(['', 'Low-level', 'High-level'], [
            ['Readability', 'hard to read and write', 'close to English, easy to read'],
            ['Portability', 'machine-dependent – written for one type of CPU', 'portable – runs on different machines after translation'],
            ['Speed & memory', 'very fast, small programs, direct control of hardware', 'usually slower, uses more memory'],
            ['Development', 'slow, error-prone, hard to debug and maintain; needs knowledge of the computer’s architecture', 'quick to write, debug and maintain; many libraries'],
            ['Typical use', 'device drivers, embedded systems, parts of an OS', 'apps, websites, games, data analysis'],
          ])}`,
          meme('Writing “Hello, world” in machine code', '🥵 01001000 01100101…', 'Python: print("Hello, world")', 'that is why we use high-level languages'),
          { check: { id: 's7c2', t: 'multi', q: 'Why are programmers less likely to use low-level languages (exam 2024)?', o: ['programs are machine-dependent and not portable', 'difficult to develop, debug and maintain', 'they run too fast', 'the programmer must know the architecture of the particular machine'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 's7p1', t: 'match', q: 'Match the code to its generation.', o: [['01101100 00000011', '1GL'], ['ADD ONE', '2GL'], ['for i in range(5):', '3GL'], ['SELECT * FROM Books', '4GL']] },
          { id: 's7p2', t: 'tf', q: 'Machine code needs a translator before the CPU can execute it.', a: false },
          { id: 's7p3', t: 'mcq', q: 'Relationship between assembly language and machine code:', o: ['one assembly instruction is usually translated into one machine-code instruction', 'one assembly line becomes hundreds of machine instructions', 'they are not related', 'assembly is interpreted line by line by Python'], a: 0 },
          { id: 's7p4', t: 'mcq', q: 'Which task is the best reason to use a low-level language?', o: ['a school website', 'a device driver for a new sensor with very little memory', 'a quiz game for phones', 'a spreadsheet macro'], a: 1 },
          { id: 's7p5', t: 'fill', q: 'Assembly language uses short words called ________ instead of binary codes.', a: ['mnemonics', 'mnemonic'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q7(a)–(b)', marks: 3, html: '<p>Low-level and high-level programming languages can be classified into generations.</p><p>(a) Describe the relationship between the second-generation programming language and machine code. [1]<br>(b) Give two reasons why programmers are less likely to use low-level programming languages. [2]</p>', ms: '(a) (Usually) one assembly language / second-generation instruction is translated into one machine-code instruction. (b) Programs developed using low-level languages are machine dependent and not portable / difficult to develop, debug and maintain / more error prone / the programmer must have additional knowledge of the computer architecture of the particular machine (max 2).' },
          { id: 2, src: 'Paper 2, 2022, Q1(a)', marks: 2, html: '<p>Give two differences between first-generation and second-generation programming languages.</p>', ms: 'First-generation (machine language) instructions are executed directly by the CPU, while second-generation needs an assembler to convert the instructions to machine or object code / it is easier to debug code written in the second-generation language than in the first-generation (max 2). Do not accept answers without comparison.' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['Language level chosen for each task and justified (3)', 'Low- and high-level languages compared on at least three criteria (3)', 'The role of translators (assembler / compiler / interpreter) in the scenario explained (2)'],
          variants: [
            '<b>A robotics team</b> must write (1) firmware for a tiny motor controller with 2 KB of memory, (2) a phone app to control the robot, (3) a database query to find the best test runs. For each choose the language level/generation and justify. Compare low- and high-level languages on three criteria and explain which translators are needed.',
            '<b>A game studio</b> needs (1) a very fast graphics routine for one specific console, (2) the game logic and menus, (3) reports on players from the database. For each choose the language level/generation and justify. Compare low- and high-level languages on three criteria and explain which translators are needed.',
            '<b>A smart-watch company</b> needs (1) code that reads the heart-rate sensor, (2) a companion app for iOS and Android, (3) statistics from the users’ database. For each choose the language level/generation and justify. Compare low- and high-level languages on three criteria and explain which translators are needed.',
          ],
        },
      },

      /* ======================= 8. Paradigms ======================= */
      {
        id: 's8', short: 'Paradigms', title: 'Imperative and declarative programming',
        objectives: ['distinguish between imperative and declarative programming (11.5.1.3)'],
        source: [['bzfar: Imperative and declarative programming', BZ + 'algorithms_programming/programming_languages/declarative_and_imperative_programming_languages/42-1-0-33']],
        theory: [
          `<h3>HOW versus WHAT</h3><p>A <b>programming paradigm</b> is a style of writing programs.</p><ul>
           <li><b>Imperative programming</b> describes <b>HOW</b> to get the result: a clearly defined <b>sequence of instructions</b> that change the program’s state (variables). Sub-types: <b>procedural</b> (Pascal, C, Python with functions) and <b>object-oriented</b> (Java, C#, C++).</li>
           <li><b>Declarative programming</b> describes <b>WHAT</b> result is needed and leaves the “how” to the language. Sub-types: <b>query</b> (SQL), <b>logic</b> (Prolog), <b>functional</b> (Haskell); markup and style languages such as HTML and CSS are also declarative.</li></ul>`,
          `<h3>Same task, two styles: students older than 16</h3><p><b>Imperative (Python)</b></p><pre><code>result = []
for s in students:
    if s.age > 16:
        result.append(s.name)</code></pre><p><b>Declarative (SQL)</b></p><pre><code>SELECT name FROM Students WHERE age > 16;</code></pre><p>In Python we write every step of the loop. In SQL we only describe the result; the DBMS decides how to find it.</p>`,
          meme2('Ordering a pizza', ['🧑‍🍳 Imperative', '“Knead dough, add sauce, 200 °C, 12 min…”'], ['📱 Declarative', '“One large margherita, please.”'], ''),
          { check: { id: 's8c1', t: 'mcq', q: 'Which code is declarative?', o: ['a for-loop that adds numbers one by one', '<code>SELECT COUNT(*) FROM Books;</code>', 'a while-loop that reads a file', 'a Java class with methods'], a: 1 } },
          tbl(['', 'Imperative', 'Declarative'], [['Focus', 'how to achieve the result (steps)', 'what the result should be'], ['Execution order', 'clearly defined sequence of instructions', 'order is not clearly delineated – decided by the system'], ['State', 'variables change during execution', 'little or no changing state'], ['Sub-types', 'procedural, object-oriented', 'functional, logic, query'], ['Examples', 'C++, Python, Pascal, Java, C#, PHP', 'SQL, Prolog, Haskell, HTML, CSS']]),
          { check: { id: 's8c2', t: 'match', q: 'Imperative or declarative?', o: [['Prolog', 'declarative – logic'], ['Pascal', 'imperative – procedural'], ['Java', 'imperative – object-oriented'], ['SQL', 'declarative – query']] } },
        ],
        practice: [
          { id: 's8p1', t: 'tf', q: 'Imperative programs consist of a clearly defined sequence of instructions.', a: true },
          { id: 's8p2', t: 'multi', q: 'Which languages are declarative?', o: ['SQL', 'Haskell', 'C++', 'Prolog', 'Pascal'], a: [0, 1, 3] },
          { id: 's8p3', t: 'fill', q: 'Declarative programming focuses on ________ the program should do; imperative focuses on how.', a: ['what'] },
          { id: 's8p4', t: 'mcq', q: 'Object-oriented programming belongs to…', o: ['imperative programming', 'declarative programming', 'machine code', 'query languages'], a: 0 },
        ],
        trainers: [{ name: 'DML trainer (declarative SQL)', url: 'https://sql-trainer-omega.vercel.app/dml', what: 'Write a few SELECT queries and notice that you describe WHAT you want, not HOW to find it.' }],
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q9', marks: 2, html: '<p>Write two differences between declarative and imperative programming.</p>', ms: 'Declarative programming focuses on what the program should perform, while imperative focuses on how the program should achieve the result / in declarative programming execution is not clearly delineated, whereas an imperative program is made up of a clearly defined sequence of instructions / functional, logic and query programming are declarative, while procedural and object-oriented programming are imperative (max 2).' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Imperative solution: correct step-by-step algorithm or code (3)', 'Declarative solution: correct SQL query (or other declarative description) (3)', 'Two differences between the paradigms explained with reference to your solutions (2)'],
          variants: [
            '<b>Library:</b> table <code>Books(title, author, year)</code>. Task: find titles of books published after 2015. Write an imperative solution (pseudocode or Python loop over a list of books) and a declarative SQL query. Explain two differences between the two paradigms using your solutions.',
            '<b>Shop:</b> table <code>Products(name, price, stock)</code>. Task: find names of products with price below 1000 that are in stock. Write an imperative solution (pseudocode or Python loop) and a declarative SQL query. Explain two differences between the two paradigms using your solutions.',
            '<b>School:</b> table <code>Students(name, grade, score)</code>. Task: count students of grade 11 with score above 80. Write an imperative solution (pseudocode or Python loop) and a declarative SQL query. Explain two differences between the two paradigms using your solutions.',
          ],
        },
      },

      /* ======================= 9. AI ======================= */
      {
        id: 's9', short: 'AI', title: 'Artificial intelligence, machine learning and society',
        objectives: ['explain the concepts of artificial intelligence, machine learning and deep learning (11.4.3.3)', 'discuss the benefits and risks of using AI in society (11.4.3.1)'],
        source: [['bzfar: AI, ML and DL', BZ + 'artificial_intelligence/artificial_intelligence/artificial_intelligence_machine_learning_and_deep_learning/36-1-0-295'], ['bzfar: AI in society', BZ + 'cyber_security_and_ethics/ethical_issues/artificial_intelligence_in_society/28-1-0-296']],
        theory: [
          `<h3>AI, ML, DL – nested ideas</h3><ul>
           <li><b>Artificial intelligence (AI)</b> – any technique that lets a computer perform tasks that normally need human intelligence: recognising speech, making decisions, translating, playing chess. Early AI used hand-written rules (<b>expert systems</b>).</li>
           <li><b>Machine learning (ML)</b> – a part of AI where the program <b>learns patterns from data</b> instead of following rules written by a programmer. Example: a spam filter learns from thousands of emails marked “spam / not spam”.</li>
           <li><b>Deep learning (DL)</b> – a part of ML that uses <b>neural networks with many layers</b>; it needs a lot of data and computing power. Examples: face recognition, recognising hand-written digits, voice assistants, image generators.</li></ul>`,
          fig(aiCircles, 'Deep learning ⊂ machine learning ⊂ AI'),
          `<p><b>Two phases of ML:</b> <b>training</b> – the model studies examples and adjusts itself; <b>inference</b> – the trained model makes predictions about new data.</p>
           <p><b>AI in different areas</b> (exam 2025): <i>medicine</i> – disease diagnosis, interpreting X-rays and scans, drug discovery, personalised treatment; <i>gaming</i> – behaviour of non-player characters (NPCs), procedurally generated levels, analysing player behaviour; <i>society</i> – crime-data analytics, social-media moderation, smart-city traffic lights.</p>`,
          { check: { id: 's9c1', t: 'mcq', q: 'A program learns to recognise cats after seeing 100 000 labelled photos. This is…', o: ['an expert system with hand-written rules', 'machine learning', 'a batch OS', 'a compiler'], a: 1 } },
          meme('AI: “I am 99% sure this is a dog”', '🐶❓🧁', 'It was a muffin.', 'AI outputs can be wrong – always check'),
          `<h3>Benefits and risks</h3>${tbl(['Benefits', 'Risks'], [
            ['efficiency – automates routine work 24/7', 'unreliable outputs – AI can be confidently wrong (“hallucinations”)'],
            ['decision support – finds patterns humans miss', 'bias – learns unfair patterns from biased data'],
            ['science and medicine – faster diagnosis, new drugs', 'privacy – needs huge amounts of personal data'],
            ['personalised learning and services', 'explainability – hard to understand why a model decided something'],
            ['accessibility – speech-to-text, translation', 'jobs may change or disappear; deepfakes and misinformation'],
          ])}<p><b>Safeguards:</b> human checking of important decisions, testing models for bias, protecting personal data, clear rules on how AI may be used (including academic honesty at school).</p>`,
          { check: { id: 's9c2', t: 'multi', q: 'Which are risks of AI?', o: ['bias in decisions', 'privacy of personal data', 'faster diagnosis of diseases', 'misinformation and deepfakes'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 's9p1', t: 'match', q: 'Match the example to the area (exam 2025).', o: [['Interpreting medical images', 'medicine'], ['Behaviour of non-player characters', 'gaming industry'], ['Moderating social-media posts', 'society']] },
          { id: 's9p2', t: 'tf', q: 'Deep learning is a part of machine learning.', a: true },
          { id: 's9p3', t: 'mcq', q: 'Using a trained model to predict for new data is called…', o: ['training', 'inference', 'compilation', 'normalisation'], a: 1 },
          { id: 's9p4', t: 'mcq', q: 'A hiring AI rejects most women because past data contained mostly men. This risk is…', o: ['bias', 'portability', 'multitasking', 'encryption'], a: 0 },
          { id: 's9p5', t: 'fill', q: 'Neural networks with many layers are used in ________ learning.', a: ['deep'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2025, Q6(a)', marks: 3, html: '<p>The use of Artificial Intelligence (AI) has been steadily increasing in various spheres of life. Give one example of using AI in the following areas: medicine; gaming industry; society.</p>', ms: 'Medicine: disease diagnosis / medical imaging interpretation / drug discovery and development / personalised treatment plans. Gaming industry: non-player character (NPC) behaviour / procedural content generation / player behaviour analysis. Society: predictive analytics systems (analyse crime data) / social media moderation / smart city infrastructure. 1 mark for each area; do not accept a name of software without purpose/description.' },
        ],
        homework: {
          marks: 10, minWords: 220,
          rubric: ['AI, ML and DL explained correctly and linked to the scenario (3)', 'Two benefits explained for the scenario (2)', 'Three risks explained for the scenario (3)', 'Two realistic safeguards proposed (2)'],
          variants: [
            '<b>AI in your school.</b> The school plans an AI system that checks essays, predicts students’ final grades and suggests extra tasks. Explain which parts are AI / ML / DL, two benefits, three risks and two safeguards. Give your own opinion at the end.',
            '<b>AI in a city clinic.</b> A clinic plans AI that reads X-rays and a chatbot that books appointments and answers patients’ questions. Explain which parts are AI / ML / DL, two benefits, three risks and two safeguards. Give your own opinion at the end.',
            '<b>AI in a bank.</b> A bank plans AI that decides who gets a loan and detects suspicious card payments. Explain which parts are AI / ML / DL, two benefits, three risks and two safeguards. Give your own opinion at the end.',
          ],
        },
      },

      /* ======================= 10. VR / AR ======================= */
      {
        id: 's10', short: 'VR / AR', title: 'Virtual and augmented reality',
        objectives: ['explain the concepts of virtual reality and augmented reality and their use (11.4.3.2)'],
        source: [['bzfar: Virtual and augmented reality', BZ + 'artificial_intelligence/artificial_intelligence/virtual_and_augmented_reality/36-1-0-28']],
        theory: [
          `<h3>Replace or add?</h3><ul>
           <li><b>Virtual reality (VR)</b> <b>replaces</b> the real world with a computer-generated 3D environment. A headset covers the user’s whole field of vision; head tracking, motion controllers and headphones make the user feel “inside”. Devices: VR headsets (Meta Quest, HTC Vive), controllers, haptic gloves.</li>
           <li><b>Augmented reality (AR)</b> <b>adds</b> digital objects and information on top of the real world, seen through a phone or tablet camera or AR glasses. Examples: Pokémon GO, IKEA Place (furniture in your room), Google Translate camera, navigation arrows on a car windscreen.</li></ul>
           <p>Short version: <b>VR replaces your vision, AR adds to it.</b></p>`,
          meme2('Same student, two technologies', ['🥽 VR', 'walks on Mars from the classroom'], ['📱 AR', 'sees a 3D heart on the desk'], ''),
          { check: { id: 's10c1', t: 'match', q: 'VR or AR?', o: [['A flight simulator headset that blocks the room', 'VR'], ['Phone camera shows how a sofa looks in your room', 'AR'], ['Arrows drawn on the real road in a car display', 'AR – head-up display'], ['A fully computer-generated ancient city tour', 'VR – immersive tour']] } },
          `<h3>Uses, advantages and disadvantages</h3>${tbl(['', 'Uses', 'Advantages', 'Disadvantages'], [
            ['VR', 'pilot and surgeon training, games, virtual tours, therapy for phobias', 'safe practice of dangerous tasks, full immersion, cheaper than real training equipment', 'expensive headsets, motion sickness, isolates the user, needs a powerful computer'],
            ['AR', 'education, navigation, shopping, maintenance instructions, real-time information', 'works with a phone, user still sees the real world, real-time context information', 'drains battery, distraction (danger when walking or driving), privacy of camera data, less immersive'],
          ])}`,
          { check: { id: 's10c2', t: 'multi', q: 'Which are purposes of AR (exam 2025)?', o: ['real-time access to information about the physical world', 'immersive, interactive learning', 'training and simulations', 'replacing the user’s whole field of vision'], a: [0, 1, 2] } },
        ],
        practice: [
          { id: 's10p1', t: 'tf', q: 'AR completely replaces the real world with a virtual one.', a: false },
          { id: 's10p2', t: 'mcq', q: 'One disadvantage of VR is…', o: ['motion sickness', 'it works on every phone', 'the user sees the real room', 'no special device is needed'], a: 0 },
          { id: 's10p3', t: 'mcq', q: 'A mechanic sees step-by-step repair instructions over the real engine through glasses. This is…', o: ['VR', 'AR', 'CLI', 'batch processing'], a: 1 },
          { id: 's10p4', t: 'fill', q: 'VR replaces your vision; AR ________ to it.', a: ['adds'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q7(c)', marks: 2, html: '<p>Augmented reality and virtual reality technologies are gaining popularity. Explain the difference between virtual and augmented reality.</p>', ms: 'A virtual reality replaces your vision, augmented reality adds to it (1). VR completely covers and replaces your field of vision; AR apps only show up on your smartphone or tablet screen (1) (max 2).' },
          { id: 2, src: 'Paper 1, 2025, Q6(b)', marks: 2, html: '<p>State two purposes of Augmented Reality.</p>', ms: 'AR provides real-time access… to information, data and context relevant to the physical world / …to immersive and interactive learning experiences / …for training and simulations across various industries / AR provides entertainment through mobile games (max 2). Accept other suitable answers.' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['A VR application and an AR application proposed for the scenario and described (2)', 'Difference between VR and AR explained using the scenario (2)', 'Two advantages and two disadvantages for the scenario (4)'],
          variants: [
            '<b>A history museum</b> wants to attract teenagers. Propose one VR and one AR application for the museum, explain the difference between VR and AR using your ideas, and give two advantages and two disadvantages of using them in the museum.',
            '<b>A medical college</b> wants to improve anatomy and surgery training. Propose one VR and one AR application, explain the difference between VR and AR using your ideas, and give two advantages and two disadvantages for the college.',
            '<b>A furniture shop</b> wants to sell more online. Propose one VR and one AR application, explain the difference between VR and AR using your ideas, and give two advantages and two disadvantages for the shop.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.1A ======================= */
    test: {
      id: 't1a', title: 'Unit test 11.1A: Computer systems – software', minutes: 40,
      questions: [
        { id: 't1a01', t: 'mcq', q: 'Which is system software?', o: ['web browser', 'antivirus', 'presentation software', 'a game'], a: 1 },
        { id: 't1a02', t: 'tf', q: 'Application software needs an operating system to run.', a: true },
        { id: 't1a03', t: 'multi', q: 'Choose features of open-source software.', o: ['source code can be modified', 'generally free to use', 'guaranteed official support', 'source code is hidden'], a: [0, 1] },
        { id: 't1a04', t: 'match', q: 'Match the software type.', o: [['Spreadsheet', 'general-purpose'], ['Media player', 'special-purpose'], ['School’s own e-journal written to order', 'bespoke']] },
        { id: 't1a05', t: 'mcq', q: 'Main reason to choose off-the-shelf software:', o: ['contains only required functions', 'available immediately and cheaper', 'the client owns the code', 'no licence needed'], a: 1 },
        { id: 't1a06', t: 'match', q: 'Match the utility to its job.', o: [['Defragmenter', 'reorganises fragmented files on a hard disk'], ['Compression', 'reduces file size'], ['Backup', 'keeps a copy to restore lost data']] },
        { id: 't1a07', t: 'mcq', q: 'Which translator executes a program line by line?', o: ['compiler', 'interpreter', 'assembler', 'linker'], a: 1 },
        { id: 't1a08', t: 'multi', q: 'Advantages of a compiler over an interpreter:', o: ['does not need to translate every time the program runs', 'creates an executable file', 'stops at each error – easier to debug', 'takes less memory for translation'], a: [0, 1] },
        { id: 't1a09', t: 'fill', q: 'Programs that let the OS control hardware devices are called device ________.', a: ['drivers', 'driver'] },
        { id: 't1a10', t: 'multi', q: 'Which are functions of an operating system?', o: ['memory management', 'file management', 'interrupt handling', 'spell-checking documents'], a: [0, 1, 2] },
        { id: 't1a11', t: 'mcq', q: 'An airbag controller needs a…', o: ['batch OS', 'real-time OS', 'network OS', 'single-tasking OS for games'], a: 1 },
        { id: 't1a12', t: 'mcq', q: 'Payroll processed overnight without users is typical of a…', o: ['batch OS', 'real-time OS', 'GUI', 'NLI'], a: 0 },
        { id: 't1a13', t: 'tf', q: 'A network OS provides authentication and authorisation of users.', a: true },
        { id: 't1a14', t: 'match', q: 'Match the interface to a disadvantage.', o: [['CLI', 'commands must be learned'], ['GUI', 'needs more memory and processing power'], ['Natural-language', 'ambiguous – can misinterpret the user'], ['Gesture-based', 'gestures may be misread; tiring arms']] },
        { id: 't1a15', t: 'order', q: 'Order the generations from first to fourth.', o: ['machine code', 'assembly language', 'Python / Java', 'SQL'] },
        { id: 't1a16', t: 'mcq', q: 'Low-level programs are…', o: ['portable between all computers', 'machine-dependent', 'always written in SQL', 'slow'], a: 1 },
        { id: 't1a17', t: 'mcq', q: 'Which paradigm describes WHAT the result should be?', o: ['imperative', 'declarative', 'procedural', 'object-oriented'], a: 1 },
        { id: 't1a18', t: 'multi', q: 'Which languages are imperative?', o: ['C++', 'Pascal', 'Prolog', 'SQL', 'Java'], a: [0, 1, 4] },
        { id: 't1a19', t: 'tf', q: 'Machine learning programs learn patterns from data rather than following only hand-written rules.', a: true },
        { id: 't1a20', t: 'mcq', q: 'An AI that learned unfair patterns from historical data shows…', o: ['bias', 'efficiency', 'portability', 'inference'], a: 0 },
        { id: 't1a21', t: 'mcq', q: 'Seeing a 3D model of a planet on your real desk through a phone camera is…', o: ['VR', 'AR', 'CLI', 'RTOS'], a: 1 },
      ],
      written: [
        { html: '<p>A small online shop is choosing software. Explain the difference between off-the-shelf and bespoke software and recommend one for the shop with two reasons. Then name two utility programs the shop should use and explain why.</p>', marks: 6, min: 70, ms: 'Off-the-shelf: ready-made, sold to many, available immediately, cheaper, well-tested; bespoke: written for one client, only required functions, costly and slow (2). Recommendation with two reasons linked to the shop (2). Two utilities, e.g. backup – restore orders after data loss; antivirus – protect customers’ data; compression – smaller files (2).' },
        { html: '<p>Compare a graphical user interface and a command-line interface (two points), and explain which one an administrator should use to manage a remote web server and why.</p>', marks: 4, min: 50, ms: 'GUI: easy for beginners, intuitive, uses more resources; CLI: fast for experts, few resources, commands must be learned (2). CLI for the remote server: the server does not need to run a GUI, less memory/bandwidth, commands can be scripted / run quickly (2).' },
      ],
    },
  });
})();
