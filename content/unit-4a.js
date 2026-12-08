/* Unit 11.4A Project development: implementation – content.
   Theory is written for this course following the NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.4A.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const PLAN = ['NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.4A', ''];
  const TR = 'https://sql-trainer-omega.vercel.app';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const code = (s) => `<pre><code>${esc(s)}</code></pre>`;

  const methods = `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="12">
    <text x="10" y="20" font-weight="600">time →</text>
    ${[['Direct', [[0, 260, '#c3cad0'], [260, 600, '#e8251a']]], ['Parallel', [[0, 380, '#c3cad0'], [180, 600, '#e8251a', 1]]], ['Phased', [[0, 380, '#c3cad0'], [180, 280, '#e8251a'], [280, 380, '#e8251a'], [380, 600, '#e8251a']]], ['Pilot', [[0, 380, '#c3cad0'], [180, 380, '#e8251a', 2], [380, 600, '#e8251a']]]].map(([n, bars], i) => { const y = 40 + i * 52; return `<text x="10" y="${y + 18}" font-weight="600">${n}</text>` + bars.map(([a, b, col, k]) => `<rect x="${90 + a * 0.85}" y="${k === 1 ? y + 16 : k === 2 ? y + 16 : y}" width="${(b - a) * 0.85}" height="${k ? 12 : 26}" rx="3" fill="${col}" opacity="${col === '#c3cad0' ? 1 : 0.85}"/>`).join(''); }).join('')}
    <rect x="90" y="232" width="14" height="10" fill="#c3cad0"/><text x="110" y="241">old system</text><rect x="200" y="232" width="14" height="10" fill="#e8251a"/><text x="220" y="241">new system (phased: part by part; pilot: one branch first)</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 4', units: [] };
  window.COURSE.units.push({
    id: '4a', code: '11.4A', term: 'Term 4', title: 'Project development: implementation',
    topics: [
      /* ======================= 1. Database ======================= */
      {
        id: 'i1', short: 'Project database', title: 'Creating the database for a new system',
        objectives: ['create a database with multiple tables for a new system (11.4.1.11)', 'use the SELECT command to extract data from multiple tables (11.4.2.4)'],
        source: [PLAN],
        theory: [
          `<h3>From design to a real database</h3><p>In Term 2 you designed the system: ERD, data dictionary, normalisation to 3NF. Now you <b>build</b> it. Work in this order:</p><ol><li>Create the database: <code>CREATE DATABASE clinic;</code></li><li>Create the tables <b>without</b> foreign keys first (the “one” side), then the tables that refer to them (the “many” side).</li><li>Add constraints: <code>PRIMARY KEY</code>, <code>FOREIGN KEY … REFERENCES</code>, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, sensible data types and sizes from the data dictionary.</li><li>Insert test records into every table (at least 5–10 per table).</li><li>Write and test the SELECT queries your web pages will need.</li></ol>`,
          code(`CREATE TABLE Doctors (
  DoctorID   INT PRIMARY KEY AUTO_INCREMENT,
  FullName   VARCHAR(60) NOT NULL,
  Speciality VARCHAR(40) NOT NULL
);

CREATE TABLE Patients (
  PatientID  INT PRIMARY KEY AUTO_INCREMENT,
  FullName   VARCHAR(60) NOT NULL,
  Phone      CHAR(11) UNIQUE,
  BirthDate  DATE
);

CREATE TABLE Appointments (
  AppID      INT PRIMARY KEY AUTO_INCREMENT,
  PatientID  INT NOT NULL,
  DoctorID   INT NOT NULL,
  AppDate    DATE NOT NULL,
  AppTime    TIME NOT NULL,
  FOREIGN KEY (PatientID) REFERENCES Patients(PatientID),
  FOREIGN KEY (DoctorID)  REFERENCES Doctors(DoctorID)
);`),
          { check: { id: 'i1c1', t: 'mcq', q: 'Why must Doctors and Patients be created before Appointments?', o: ['Appointments has foreign keys that refer to them', 'tables must be created in alphabetical order', 'Appointments is the biggest table', 'there is no reason'], a: 0 } },
          `<h3>Queries across tables</h3>${code(`-- today's appointments with patient and doctor names
SELECT a.AppTime, p.FullName AS Patient, d.FullName AS Doctor
FROM Appointments a
JOIN Patients p ON a.PatientID = p.PatientID
JOIN Doctors  d ON a.DoctorID  = d.DoctorID
WHERE a.AppDate = CURDATE()
ORDER BY a.AppTime;`)}<p>Without the <code>ON</code> condition every appointment would be joined with every patient – a huge wrong result (a Cartesian product).</p>`,
          meme('Forgetting the JOIN condition', '📋 3 appointments × 500 patients', '= 1500 “appointments”', 'always write ON … = …'),
          { check: { id: 'i1c2', t: 'tf', q: 'Inserting an appointment for PatientID 99 that does not exist in Patients will be refused because of the foreign key.', a: true } },
        ],
        practice: [
          { id: 'i1p1', t: 'order', q: 'Order the steps of building the project database.', o: ['CREATE DATABASE', 'CREATE tables on the “one” side', 'CREATE tables with foreign keys', 'INSERT test records', 'write and test SELECT queries'] },
          { id: 'i1p2', t: 'fill', q: 'Which keyword links a foreign key to the table it points to? FOREIGN KEY (DoctorID) ________ Doctors(DoctorID)', a: ['references'] },
          { id: 'i1p3', t: 'mcq', q: 'Which constraint stops two patients from having the same phone number?', o: ['NOT NULL', 'UNIQUE', 'DEFAULT', 'AUTO_INCREMENT'], a: 1 },
          { id: 'i1p4', t: 'mcq', q: 'What is missing? <code>SELECT p.FullName, a.AppDate FROM Appointments a JOIN Patients p;</code>', o: ['the ON condition', 'ORDER BY', 'a semicolon', 'nothing'], a: 0 },
        ],
        trainers: [{ name: 'DDL trainer', url: TR + '/ddl', what: 'CREATE TABLE with keys and constraints.' }, { name: 'Database trainer', url: TR + '/db', what: 'Build a multi-table database step by step.' }, { name: 'DML trainer', url: TR + '/dml', what: 'INSERT test data and SELECT with JOIN.' }],
        exam: [],
        homework: {
          marks: 12, minWords: 80,
          rubric: ['At least three related tables in 3NF with correct data types (3)', 'Primary and foreign keys and at least two other constraints (3)', 'Test data: at least 5 records per table (2)', 'Two SELECT queries joining tables, with results shown (screenshots) (4)'],
          variants: [
            '<b>Your own project.</b> Write the SQL script that creates the database of your project (from your ERD and data dictionary), fills it with test data, and two SELECT queries joining at least two tables that your web pages will need. Attach screenshots of the results.',
            '<b>School library.</b> Write the SQL script for Readers, Books and Loans (with keys and constraints), add test data and two SELECT queries: books currently on loan with reader names; number of loans per reader. Attach screenshots of the results.',
            '<b>Hobby clubs.</b> Write the SQL script for Clubs, Students and Membership (with keys and constraints), add test data and two SELECT queries: members of one club with their classes; number of members in each club. Attach screenshots of the results.',
          ],
        },
      },

      /* ======================= 2. Web application ======================= */
      {
        id: 'i2', short: 'Web application', title: 'Developing the web application',
        objectives: ['create an interface using HTML and CSS (11.5.3.2)', 'implement site navigation (11.5.3.3)', 'use a procedural scripting language to process HTML form data (11.5.4.6)'],
        source: [PLAN],
        theory: [
          `<h3>Structure of a small PHP project</h3>${code(`project/
├── db.php            connection (one place for the password)
├── header.php        <head>, logo, navigation menu
├── footer.php
├── style.css         one stylesheet for all pages
├── index.php         home page
├── add.php           form + INSERT (prepared statement)
├── list.php          SELECT … JOIN, table of records
└── search.php        form + SELECT … WHERE ?`)}<p>Every page starts with <code>require 'header.php';</code> – the menu is written once and is the same on all pages (consistency).</p>`,
          { check: { id: 'i2c1', t: 'mcq', q: 'Why put the menu in header.php and include it on every page?', o: ['it is written once and stays consistent everywhere', 'PHP cannot show menus otherwise', 'it makes the database faster', 'it hides the menu'], a: 0 } },
          `<h3>One page = form + processing</h3>${code(`<?php require 'db.php'; require 'header.php';
$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {          // the form was sent
    $name = trim($_POST['name'] ?? '');
    $doc  = (int)($_POST['doctor'] ?? 0);
    if ($name === '' || $doc === 0) {
        $msg = 'Please fill in all fields.';
    } else {
        $st = $conn->prepare('INSERT INTO Patients (FullName) VALUES (?)');
        $st->bind_param('s', $name);
        $msg = $st->execute() ? 'Saved!' : 'Error: ' . $st->error;
    }
}
?>
<form method="post">
  <label for="name">Name</label> <input id="name" name="name" required>
  <select name="doctor"><!-- options from SELECT * FROM Doctors --></select>
  <button>Save</button>
</form>
<p><?= htmlspecialchars($msg) ?></p>`)}<p>The <b>select list of doctors is filled from the database</b>, so the user cannot type a non-existent doctor (lookup check).</p>`,
          meme2('Project week plan', ['📅 Monday', '“I’ll do it all on Sunday.”'], ['🔥 Sunday 23:40', '“Parse error on line 1”'], 'Build and test a little every lesson'),
          `<h3>Milestones</h3><ol><li>Pages and navigation in HTML/CSS (prototype from Term 2 becomes real).</li><li>Connection + list page (SELECT).</li><li>Add form (validation + INSERT).</li><li>Search / filter page and one report (JOIN, GROUP BY).</li><li>Testing (next topics) and fixing.</li></ol>`,
          { check: { id: 'i2c2', t: 'tf', q: 'A select list filled from the Doctors table works as a lookup validation check.', a: true } },
        ],
        practice: [
          { id: 'i2p1', t: 'fill', q: 'Which PHP statement inserts another file (e.g. the menu) into a page? (one word)', a: ['require', 'include', 'require_once', 'include_once'] },
          { id: 'i2p2', t: 'mcq', q: 'How does a PHP page know that the form was submitted?', o: ["$_SERVER['REQUEST_METHOD'] === 'POST'", 'echo POST', 'the page is red', 'CSS'], a: 0 },
          { id: 'i2p3', t: 'multi', q: 'What makes navigation in a web application good?', o: ['the same menu on every page', 'the current page is highlighted', 'links to pages that don’t exist', 'clear names of menu items'], a: [0, 1, 3] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q4(a)–(b)', marks: 4, html: '<p>A small clinic initially used a spreadsheet containing the following columns to record visitors: ID, Client name, Gender, Date of Birth, Phone number, Address, Booking date, Booking time, Speciality, Doctor name. It was decided to create a website where users can book an appointment.</p><p>(a) Describe two advantages of the new system. [2]<br>(b) Describe the essential characteristics of a user-friendly website. [2]</p>', ms: '(a) Advantages of a website/database over the spreadsheet, e.g. clients can book online at any time without calling; no duplicated / inconsistent data; several staff can work at once; faster search and reports (accept any suitable, 1 each). (b) Effective navigation / good error handling / intuitive, easy to use, predictable / able to communicate with the user / ability to personalise / tolerant of user errors / speaks the user’s language / gives soft hints (any two).' },
        ],
        homework: {
          marks: 15, minWords: 120,
          rubric: ['At least four pages with a shared header/menu and stylesheet (3)', 'List page with SELECT … JOIN shown as a table (3)', 'Add form with validation and a prepared INSERT (4)', 'Search or report page (3)', 'Short report: screenshots and what you would improve (2)'],
          variants: [
            '<b>Your own project.</b> Build the web application for your project: home, list, add and search/report pages with one menu and one stylesheet, connected to your database from topic 1. Hand in the code (or a link to the repository) and a short report with screenshots.',
            '<b>Library web app.</b> Build pages: home, list of books on loan (JOIN), “Issue a book” (select lists of readers and books from the database, validation, INSERT), and “Books of one author” search. Hand in the code and a short report with screenshots.',
            '<b>Hobby clubs web app.</b> Build pages: home, list of clubs with number of members (GROUP BY), “Join a club” form (validation, INSERT), and “Members of a club” search. Hand in the code and a short report with screenshots.',
          ],
        },
      },

      /* ======================= 3. Testing ======================= */
      {
        id: 'i3', short: 'Testing', title: 'Testing with normal, extreme and erroneous data',
        objectives: ['perform testing using normal data (11.5.4.10)', 'perform testing using extreme data (11.5.4.11)', 'perform testing using erroneous data (11.5.4.12)'],
        source: [PLAN],
        theory: [
          `<h3>Why test?</h3><p>Testing shows that the system does what the requirements say and handles mistakes safely. A program that works only for “nice” input is not finished. You plan tests <b>before</b> running them and record the results in a <b>test plan</b>.</p>${tbl(['Test data type', 'Meaning', 'Example: age must be 14–18'], [
            ['<b>Normal</b> (valid)', 'typical data inside the allowed range – should be <b>accepted</b>', '15, 16'],
            ['<b>Extreme</b> (boundary)', 'data exactly <b>on the limits</b> of the range – should be <b>accepted</b>', '14 and 18'],
            ['<b>Erroneous</b> (invalid)', 'data that should be <b>rejected</b>: out of range or wrong type', '13, 19, −5, “sixteen”, empty'],
          ])}<p>Many teachers also test values <b>just outside</b> the boundary (13, 19) – they are erroneous data.</p>`,
          { check: { id: 'i3c1', t: 'match', q: 'The program accepts a month number 1–12 (exam 2024). Match the test data.', o: [['5', 'normal'], ['12', 'extreme'], ['13', 'erroneous'], ['"july"', 'erroneous – wrong type']] } },
          meme('Tester walks into a bar', '🍺 orders 1 beer, 0 beers, −1 beers, 999999 beers, “a lizard”', 'First real customer asks where the toilet is. The bar explodes.', 'test erroneous data too'),
          `<h3>Test plan</h3>${tbl(['№', 'What is tested', 'Test data', 'Type', 'Expected result', 'Actual result', 'Pass?'], [
            ['1', 'age field', '16', 'normal', 'accepted, record saved', 'saved', '✔'],
            ['2', 'age field', '18', 'extreme', 'accepted', 'saved', '✔'],
            ['3', 'age field', '19', 'erroneous', 'error “Age must be 14–18”', 'saved!', '✘ → fix the range check'],
            ['4', 'name field', '(empty)', 'erroneous', 'error “Name is required”', 'error shown', '✔'],
          ])}<p>When a test fails you fix the code and <b>run the test again</b>. Screenshots of actual results are evidence for your project.</p>`,
          { check: { id: 'i3c2', t: 'mcq', q: 'A password must be 8–20 characters. Which is extreme data?', o: ['a 12-character password', 'a 20-character password', 'a 25-character password', 'an empty password'], a: 1 } },
        ],
        practice: [
          { id: 'i3p1', t: 'mcq', q: 'A mark from 0 to 100. Which is normal data?', o: ['0', '57', '101', '"A"'], a: 1 },
          { id: 'i3p2', t: 'multi', q: 'Choose ALL erroneous data for a quantity 1–10.', o: ['0', '11', '"ten"', '10', '-3'], a: [0, 1, 2, 4] },
          { id: 'i3p3', t: 'fill', q: 'Data on the limits of the allowed range is called ________ (or boundary) data.', a: ['extreme'] },
          { id: 'i3p4', t: 'mcq', q: 'In a test plan, the result the program should give is the…', o: ['expected result', 'actual result', 'test data', 'boundary'], a: 0 },
          { id: 'i3p5', t: 'tf', q: 'If an erroneous value is accepted by the program, the test has passed.', a: false },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 3, 2024, Q2(a)–(b)', marks: 8, html: '<p>(a) Write a pseudocode or programming code to output the season name (spring, summer, autumn, or winter) according to the number of month entered by a user. The code must show an error message if the entered number is incorrect. [5]<br>(b) Give one example for each test data type for the code in 2(a): normal, extreme, erroneous. [3]</p>', ms: '(a) Input number of month (1); IF-ELSE statement (1); nested condition (1); OR operation (1); message for correct month number (1); message for incorrect month number (1) – max 5; allow correct use of CASE for 2 marks instead of IF/nested IF. (b) Normal: 1 to 12 (1); Extreme: 1 or 12 (1); Erroneous: 0, −15, 13, july (1).' },
          { id: 2, src: 'Paper 3, 2025, Q7(c)(i)–(ii)', marks: 2, html: `<p>The pseudocode for a Caesar-cipher function is given below.</p>${code(`FUNCTION Encrypt(text)
  alphabet ← ['a', 'b', … , 'z']
  result ← ""
  text ← text.lower()
  FOR i ← 0 TO length(text)-1 DO
    FOR j ← 0 TO length(alphabet)-1 DO
      IF text[i] = alphabet[j] THEN
        result ← result + alphabet[j+1]
      ENDIF
    ENDFOR
  ENDFOR
  RETURN result
ENDFUNCTION`)}<p>(i) Provide one example of normal data for the algorithm. [1]<br>(ii) Provide one example of erroneous data for the algorithm. [1]</p>`, ms: '(i) Any text without letter ‘z’ (1). (ii) Any text with letter ‘z’ or containing numbers or symbols (1).' },
        ],
        homework: {
          marks: 10, minWords: 100,
          rubric: ['Test plan with at least 8 tests covering normal, extreme and erroneous data (4)', 'Expected and actual results filled in honestly (2)', 'Evidence (screenshots) for at least three tests (2)', 'At least one failed test fixed and re-tested, with explanation (2)'],
          variants: [
            '<b>Your own project.</b> Write a test plan for the add form of your web application (at least 8 tests: normal, extreme, erroneous for at least three fields), run the tests, fill in actual results with screenshots, fix any failures and re-test.',
            '<b>Olympiad registration form</b> (grade 9–12, age 13–18, email, phone 11 digits). Write a test plan with at least 8 tests, run them on your form from Term 3, fill in actual results with screenshots, fix any failures and re-test.',
            '<b>Shop order form</b> (quantity 1–50, price > 0, delivery date not in the past). Write a test plan with at least 8 tests, run them on your own code, fill in actual results with screenshots, fix any failures and re-test.',
          ],
        },
      },

      /* ======================= 4. Errors ======================= */
      {
        id: 'i4', short: 'Errors', title: 'Types of programming errors',
        objectives: ['describe a syntax error (11.5.4.13)', 'describe a logical error (11.5.4.14)', 'describe a runtime error (11.5.4.15)'],
        source: [PLAN],
        theory: [
          tbl(['Error', 'What it is', 'When found', 'Example'], [
            ['<b>Syntax error</b>', 'the code breaks the <b>rules (grammar)</b> of the language, so it cannot be translated', 'by the translator before / while running; the program does not start', '<code>echo "Hi"</code> without <code>;</code>, <code>prnt(x)</code>, missing <code>}</code>'],
            ['<b>Logical error</b>', 'the program runs but gives the <b>wrong result</b> – the algorithm is wrong', 'only by testing with known expected results', 'using <code>&lt;</code> instead of <code>&lt;=</code>; average divided by the wrong number; printing the wrong variable'],
            ['<b>Runtime error</b>', 'the program starts but <b>crashes while running</b> because an operation is impossible', 'during execution, often only for some input', 'division by zero; array index out of range; converting “abc” to a number; missing file / database'],
          ]),
          { check: { id: 'i4c1', t: 'match', q: 'Match the error.', o: [['a missing bracket – the program does not start', 'syntax error'], ['total is calculated but the answer is wrong', 'logical error'], ['program stops: division by zero', 'runtime error']] } },
          meme2('Three kinds of bugs', ['🙅 Syntax', '“I won’t even start.”'], ['🤥 Logic', '“I’ll run and lie to you.”'], 'and Runtime: “I’ll run… until I crash.”'),
          `<h3>Find the errors (exam 2024)</h3>${code(` 1 compnum = 50
 2 PRINT "Can you guess the number I am thinking of?"
 3 INPUT guess
 4 count = 1
 5 WHILE guess != compnum
 6   IF guess < compnum
 7     PRINT "Too low"
 8   ELSE
 9     PRINT "Too high"
10   count = count + 1
11   PRINT "Have another guess: "
12   INPUT guess
13 PRINT "Well done, you took ", compnum, " attempts"`)}<p>Line 13 prints <code>compnum</code> (always 50) instead of <code>count</code> – the program runs but the message is wrong: a <b>logic error</b>. Entering a word such as “twenty” for <code>guess</code> causes a <b>runtime error</b> (it cannot be compared with a number).</p>`,
          { check: { id: 'i4c2', t: 'fill', q: 'Rewrite line 13 correctly: PRINT "Well done, you took ", ______, " attempts"', a: ['count'] } },
          `<h3>Debugging tips</h3><ul><li>Read the error message: it gives the line number (syntax and runtime errors).</li><li>For logic errors use a <b>trace table</b> or print intermediate values (<code>var_dump($x);</code>).</li><li>Change one thing at a time and re-test.</li></ul>`,
        ],
        practice: [
          { id: 'i4p1', t: 'mcq', q: '<code>$avg = $sum / $count;</code> crashes when the list is empty. This is a…', o: ['syntax error', 'logical error', 'runtime error', 'not an error'], a: 2 },
          { id: 'i4p2', t: 'mcq', q: 'A loop <code>for ($i = 1; $i &lt; 10; $i++)</code> should print 1 to 10 but stops at 9. This is a…', o: ['syntax error', 'logical error', 'runtime error', 'hardware error'], a: 1 },
          { id: 'i4p3', t: 'mcq', q: '<code>if ($x &gt; 5 { echo "big"; }</code> – error type?', o: ['syntax', 'logical', 'runtime', 'none'], a: 0 },
          { id: 'i4p4', t: 'tf', q: 'Logical errors are found by the translator.', a: false },
          { id: 'i4p5', t: 'fill', q: 'Accessing $arr[10] in an array of 5 elements causes a ________ error.', a: ['runtime', 'run-time', 'execution'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 3, 2024, Q2(c)', marks: 3, html: '<p>Read the pseudocode shown in the theory (number-guessing game, lines 1–13).</p><p>(i) State the number of the line that contains a logic error. [1]<br>(ii) Rewrite the code in the line you identified in 2(c)(i) in correct form. [1]<br>(iii) Give one example of the value for guess that will cause a runtime error. [1]</p>', ms: '(i) Line 13 (1). (ii) PRINT "Well done, you took ", count, " attempts" (1). (iii) INPUT a string as the variable guess, e.g. “Twenty” (1). Accept any correct answer.' },
          { id: 2, src: 'Paper 3, 2025, Q7(c)(iii)–(iv)', marks: 5, html: '<p>For the Encrypt() function from the testing topic:</p><p>(iii) Determine the type of error in the Encrypt() function when it takes the value “buZz”. Justify. [2]<br>(iv) Write pseudocode that corrects the error identified in (iii). [3]</p>', ms: '(iii) Runtime error / execution error (1); out of range array – alphabet[j+1] when j = 25 (1). (iv) IF text[i] = alphabet[j] THEN (1) IF text[i] = ’z’ THEN (1) result ← result + alphabet[0] (1) ELSE result ← result + alphabet[j+1]. Accept ‘a’ instead of alphabet[0].' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Three errors of each type created and explained in your own code (3)', 'For each: how it was found and how it was fixed (3)', 'One logic error found with a trace table (2)'],
          variants: [
            '<b>Your project code.</b> Find (or deliberately add and then remove) one syntax, one logic and one runtime error in your PHP project. For each: show the code, the message or wrong result, how you found it and the fix. Use a trace table for the logic error.',
            '<b>Average mark program.</b> Write a short program that reads marks and prints the average. Show a version with a syntax error, one with a logic error (wrong average) and one with a runtime error (empty list). Explain each and fix it. Use a trace table for the logic error.',
            '<b>Ticket price program</b> (from Term 3). Show a version with a syntax error, one with a logic error (wrong discount boundary) and one with a runtime error (text instead of a number). Explain each and fix it. Use a trace table for the logic error.',
          ],
        },
      },

      /* ======================= 5. Implementation methods ======================= */
      {
        id: 'i5', short: 'Implementation', title: 'Methods of system implementation',
        objectives: ['list the methods of system implementation (11.2.2.6)', 'compare the advantages and disadvantages of implementation methods (11.2.2.7)'],
        source: [PLAN],
        theory: [
          `<h3>Changing from the old system to the new one</h3><p>When the new system is ready and tested it must replace the old one – this is <b>implementation</b> (changeover). Users must be trained and data must be transferred. There are four methods:</p>`,
          fig(methods, 'Four implementation methods'),
          tbl(['Method', 'How', 'Advantages', 'Disadvantages', 'Use when'], [
            ['<b>Direct</b>', 'the old system stops and the new one starts on a set day', 'fastest and cheapest; no need to keep two systems', 'very risky – if the new system fails there is no backup; staff must be trained beforehand', 'small, simple systems; confidence that it works; old system unusable'],
            ['<b>Parallel</b>', 'old and new systems run <b>at the same time</b>; outputs are compared', 'safest – the old system is a backup; results can be checked', 'expensive and time-consuming – double work, extra staff', 'critical systems where errors are unacceptable (banks, ports, payroll)'],
            ['<b>Phased</b>', 'the new system is introduced <b>module by module</b>', 'problems affect only one part; staff learn gradually', 'takes a long time; parts of old and new must work together', 'large systems made of separate modules'],
            ['<b>Pilot</b>', 'the whole new system is tried in <b>one branch / department</b> first, then everywhere', 'faults affect only one part of the organisation; the pilot staff can train the others; easier to manage', 'slower; the pilot site may not be typical; extra cost in that branch', 'organisations with several similar branches (shops, schools, clinics)'],
          ]),
          { check: { id: 'i5c1', t: 'match', q: 'Match the situation to the method (exam 2025).', o: [['cargo-port tracking: old and new systems run together and outputs are compared', 'parallel'], ['a café sure that the new ordering system will work', 'direct'], ['a chain of 10 shops tries the system in one shop first', 'pilot'], ['clubs first, then meetings, then participants are moved to the new system', 'phased']] } },
          meme('Direct changeover on Monday 8:00', '🔌❌🆕', 'Monday 8:05: “Where is the backup?”', 'direct = fastest, but risky'),
          { check: { id: 'i5c2', t: 'mcq', q: 'Which method is the most expensive but the safest?', o: ['direct', 'parallel', 'phased', 'pilot'], a: 1 } },
        ],
        practice: [
          { id: 'i5p1', t: 'tf', q: 'In direct changeover, the old system remains available as a backup.', a: false },
          { id: 'i5p2', t: 'mcq', q: 'A bank changes its payroll system and cannot risk wrong salaries. Best method?', o: ['direct', 'parallel', 'none', 'pilot in one ATM'], a: 1 },
          { id: 'i5p3', t: 'mcq', q: 'One advantage of a pilot implementation for a coffee-house chain:', o: ['faults affect only one coffee house', 'it is the fastest method', 'no training needed', 'two systems run in every coffee house'], a: 0 },
          { id: 'i5p4', t: 'fill', q: 'Introducing the new system module by module is called ________ implementation.', a: ['phased'] },
          { id: 'i5p5', t: 'multi', q: 'Hardware requirements to consider when implementing a new system (exam 2025):', o: ['reliable network equipment', 'backup devices and storage', 'uninterruptible power supply', 'a new font'], a: [0, 1, 2] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q3(a)–(b)', marks: 5, html: '<p>(a) Suggest an implementation method for the following situations.<br>(i) A system that tracks the arrival of cargo ships at the seaport is being replaced. The new system is connected while the old system is still running. These two systems are used simultaneously to ensure that the new system outputs exactly the same data as the old one. [1]<br>(ii) A school has introduced a new system for managing hobby clubs for students. The old system is a paper log. Gradually, over time, a new system for managing clubs, their participants, meetings and their leaders is being introduced. At first, the new system simply manages hobby clubs. Then it manages scheduled meetings. Gradually, it expands to include management of managers and participants. Once implementation is complete, the old paper log system is no longer used. [1]<br>(iii) A cafe is introducing a system that allows customers to complete their orders electronically instead of ordering from the staff. The management is confident that the system will work. [1]<br>(b) Specify two hardware requirements when implementing the new system in task 3a(ii). [2]</p>', ms: '(a)(i) parallel (1); (ii) pilot – as printed in the official mark scheme (the description, module by module, also fits phased implementation; discuss with your teacher) (1); (iii) direct (1). (b) Reliable network equipment / backup devices and storage systems / uninterruptible power supplies (max 2). Accept other suitable answers.' },
          { id: 2, src: 'Paper 1, 2022, Q3(d)', marks: 2, html: '<p>A company that develops bespoke software creates an application for coffee house cashiers to take orders (authorisation, choosing from 4 coffee types, registering the order, printing the confirmation). Give one benefit for each of the following implementation methods in this scenario: Direct; Pilot.</p>', ms: 'Direct: fastest implementation / no need to keep two systems at the same time (1). Pilot: faults affect only one part of the coffee house, if any / easier to manage implementation / staff can be trained gradually, self-train further / check and test before full implementation (1).' },
          { id: 3, src: 'Paper 2, 2023, Q4(g)–(h)', marks: 3, html: '<p>A small clinic is replacing its spreadsheet with a booking website.<br>(g) Choose one type of system implementation that could be used by the clinic. [1]<br>(h) Write one advantage and one disadvantage of the system implementation method that you have chosen in task 4(g). [2]</p>', ms: '(g) Direct or parallel (1) – do not accept pilot and phased. (h) Direct: advantage – fastest method (1); disadvantage – very risky (1). Parallel: advantage – availability of the old system as a backup / more secure (1); disadvantage – very expensive and time-consuming / additional manpower for operating two systems (1). Award 1 mark if an incorrect changeover in (g) is correctly explained in (h).' },
        ],
        homework: {
          marks: 8, minWords: 180,
          rubric: ['All four methods described correctly (2)', 'Method chosen for the scenario and justified (2)', 'One advantage and one disadvantage of the chosen method for this scenario (2)', 'Implementation plan: training, data transfer, timing (2)'],
          variants: [
            '<b>Your own project.</b> Describe the four implementation methods, choose one for introducing your system at the client’s organisation, give an advantage and a disadvantage for this client, and write a short implementation plan (training, transfer of existing data, dates).',
            '<b>A city clinic network</b> (5 clinics) replaces paper registration with a booking website. Describe the four methods, choose one and justify, give an advantage and a disadvantage for the clinics, and write a short implementation plan.',
            '<b>A school</b> replaces paper library cards with your library web application. Describe the four methods, choose one and justify, give an advantage and a disadvantage for the school, and write a short implementation plan.',
          ],
        },
      },

      /* ======================= 6. Project defence ======================= */
      {
        id: 'i6', short: 'Project defence', title: 'Project documentation and defence',
        objectives: ['define the main stages of the system development life cycle (11.2.1.1)', 'present and defend a project: analysis, design, implementation, testing, evaluation (repetition)'],
        source: [PLAN],
        theory: [
          `<h3>What your project report contains</h3>${tbl(['Chapter', 'What to include', 'Course topics'], [
            ['1. Analysis', 'client and problem, data collection (interview / questionnaire results), current system (IPO table, context DFD), alternative solutions, requirements', '11.1C'],
            ['2. Design', 'Level-1 DFD, ERD, data dictionary, normalisation, flowcharts, interface prototypes, hardware and software requirements', '11.2A, 11.2B'],
            ['3. Implementation', 'SQL script, key parts of the code with comments, screenshots of the pages', '11.3B, 11.4A'],
            ['4. Testing', 'test plan with normal / extreme / erroneous data, evidence, fixes', '11.4A'],
            ['5. Evaluation', 'each requirement checked (met / partly / not met), client feedback, limitations, future improvements, implementation method', '11.1C, 11.4A'],
          ])}`,
          { check: { id: 'i6c1', t: 'match', q: 'In which chapter does it go?', o: [['interview results with the client', 'Analysis'], ['ERD and data dictionary', 'Design'], ['SQL script and screenshots of pages', 'Implementation'], ['each requirement checked against the result', 'Evaluation']] } },
          `<h3>Defending the project (5–7 minutes)</h3><ol><li><b>Problem and client</b> – one slide: who, what was wrong.</li><li><b>Solution</b> – why this type of application (alternatives).</li><li><b>Live demo</b> – the main scenario: add, list, search. Prepare test data; have screenshots in case the internet fails.</li><li><b>How it is built</b> – ERD and one interesting piece of code.</li><li><b>Testing and evaluation</b> – what works, what doesn’t yet, next steps.</li></ol><p>Expect questions such as “Why did you use a foreign key here?”, “What happens if I enter text in this field?”, “Which implementation method would you use?”, “What are the minimum hardware requirements?”</p>`,
          meme('Live demo during the defence', '💻🎤', '“It worked five minutes ago…”', 'test the demo on the classroom computer before'),
          { check: { id: 'i6c2', t: 'multi', q: 'Why should minimum hardware requirements be discussed at early stages (exam 2022)?', o: ['to ensure the hardware is compatible with the new system', 'to set a budget', 'to choose the colour of the website', 'to provide optimum performance'], a: [0, 1, 3] } },
        ],
        practice: [
          { id: 'i6p1', t: 'order', q: 'Order the chapters of the project report.', o: ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'] },
          { id: 'i6p2', t: 'mcq', q: 'The evaluation chapter is mainly based on…', o: ['the original requirements', 'the colour scheme', 'the number of pages', 'the length of the code'], a: 0 },
          { id: 'i6p3', t: 'tf', q: 'It is useful to have screenshots ready in case the live demo fails.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2022, Q3(e)', marks: 2, html: '<p>For the coffee-house cashier application, give two reasons why minimum requirements for hardware should be discussed at early stages of system development.</p>', ms: 'To ensure that hardware devices are compatible with the new system / to know what is needed to run the system / to provide optimum performance / to set a budget (max 2).' },
        ],
        homework: {
          marks: 15, minWords: 300,
          rubric: ['Evaluation: every requirement checked with evidence (4)', 'Client feedback and at least two limitations (3)', 'Two realistic future improvements (2)', 'Defence slides: problem, solution, demo plan, ERD, testing (4)', 'List of five possible questions with your answers (2)'],
          variants: [
            '<b>Evaluation and defence – your project.</b> Write the evaluation chapter (requirements table met / partly / not met with evidence, client feedback, limitations, improvements) and prepare 6–8 slides for the defence. Add five questions the commission may ask and your answers.',
            '<b>Evaluation and defence – team project.</b> Write the evaluation chapter of your team project and describe your own contribution. Prepare 6–8 slides for the defence. Add five questions the commission may ask and your answers.',
            '<b>Evaluation and defence – peer review.</b> Write the evaluation chapter of your project, then review a classmate’s project with the same requirements table and give two suggestions. Prepare 6–8 slides for your defence and five questions with answers.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.4A ======================= */
    test: {
      id: 't4a', title: 'Unit test 11.4A: Project development – implementation', minutes: 40,
      questions: [
        { id: 't4a01', t: 'mcq', q: 'Which table must be created first?', o: ['Orders (with FOREIGN KEY CustomerID)', 'Customers', 'any order works with foreign keys', 'none'], a: 1 },
        { id: 't4a02', t: 'fill', q: 'Complete: FOREIGN KEY (ClubID) ________ Clubs(ClubID)', a: ['references'] },
        { id: 't4a03', t: 'mcq', q: 'A JOIN without an ON condition produces…', o: ['a Cartesian product – every row with every row', 'an empty table', 'an error always', 'only matching rows'], a: 0 },
        { id: 't4a04', t: 'mcq', q: 'Why is a select list of doctors filled from the database useful?', o: ['the user cannot choose a non-existent doctor (lookup)', 'it looks nicer', 'it deletes doctors', 'it is faster to type'], a: 0 },
        { id: 't4a05', t: 'match', q: 'Age must be 12–16. Match.', o: [['14', 'normal'], ['16', 'extreme'], ['17', 'erroneous']] },
        { id: 't4a06', t: 'multi', q: 'Erroneous data for a quantity 1–5:', o: ['0', '6', '"two"', '5'], a: [0, 1, 2] },
        { id: 't4a07', t: 'mcq', q: 'In a test plan, “Actual result” means…', o: ['what the program really did', 'what should happen', 'the input', 'the boundary'], a: 0 },
        { id: 't4a08', t: 'match', q: 'Match the error.', o: [['missing semicolon', 'syntax error'], ['wrong formula – wrong answer', 'logical error'], ['division by zero – program crashes', 'runtime error']] },
        { id: 't4a09', t: 'tf', q: 'A program with a logical error does not start.', a: false },
        { id: 't4a10', t: 'mcq', q: 'Array index out of range is a…', o: ['syntax error', 'logical error', 'runtime error', 'normal data'], a: 2 },
        { id: 't4a11', t: 'match', q: 'Match the implementation method.', o: [['old and new run together', 'parallel'], ['old stops, new starts the same day', 'direct'], ['one branch first', 'pilot'], ['module by module', 'phased']] },
        { id: 't4a12', t: 'mcq', q: 'The riskiest implementation method is…', o: ['direct', 'parallel', 'phased', 'pilot'], a: 0 },
        { id: 't4a13', t: 'mcq', q: 'A disadvantage of parallel implementation:', o: ['expensive – double work', 'no backup', 'faults affect everyone', 'very fast'], a: 0 },
        { id: 't4a14', t: 'order', q: 'Order the project chapters.', o: ['Analysis', 'Design', 'Implementation', 'Testing', 'Evaluation'] },
        { id: 't4a15', t: 'mcq', q: 'Each requirement is checked against the finished system in…', o: ['analysis', 'design', 'evaluation', 'implementation'], a: 2 },
        { id: 't4a16', t: 'tf', q: 'After fixing a failed test you should run the test again.', a: true },
      ],
      written: [
        { html: '<p>A program accepts the number of a month (1–12) and prints the season. (a) Give one example of normal, extreme and erroneous data. (b) Describe the difference between a logic error and a runtime error with an example for this program.</p>', marks: 5, min: 50, ms: '(a) Normal 2–11 (1); extreme 1 or 12 (1); erroneous 0 / 13 / “july” (1). (b) Logic error – program runs but gives the wrong season, e.g. month 3 printed as winter because of a wrong condition (1); runtime error – crash during execution, e.g. entering text that cannot be compared/converted (1).' },
        { html: '<p>A chain of 8 pharmacies is introducing a new stock system. Recommend an implementation method, and give one advantage and one disadvantage of it for this chain. Compare it with one other method.</p>', marks: 5, min: 60, ms: 'Method named and justified for 8 branches (pilot expected; accept others if justified) (1+1); advantage in context (1); disadvantage in context (1); comparison with another method (1).' },
      ],
    },
  });
})();
