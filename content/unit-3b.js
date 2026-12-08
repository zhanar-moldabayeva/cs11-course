/* Unit 11.3B Web programming – content.
   Theory is written for this course following the NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3B (PHP + MySQL).
   Exam tasks: NIS Grade 12 Computer Science exam papers 2023–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const PLAN = ['NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3B', ''];
  const W3 = 'https://www.w3schools.com/php/';
  const TR = 'https://sql-trainer-omega.vercel.app';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const code = (s) => `<pre><code>${esc(s)}</code></pre>`;
  const c = (s) => `<code>${esc(s)}</code>`;

  const flow = `<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <defs><marker id="ar3b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111417"/></marker></defs>
    <rect x="10" y="40" width="150" height="80" rx="8" fill="#eef1f3" stroke="#111417"/><text x="85" y="70" text-anchor="middle" font-weight="600">Browser</text><text x="85" y="90" text-anchor="middle" fill="#5a636b">HTML form</text><text x="85" y="106" text-anchor="middle" fill="#5a636b">(JavaScript runs here)</text>
    <rect x="260" y="40" width="160" height="80" rx="8" fill="#fde8e7" stroke="#e8251a"/><text x="340" y="70" text-anchor="middle" font-weight="600">Web server</text><text x="340" y="90" text-anchor="middle" fill="#5a636b">register.php</text><text x="340" y="106" text-anchor="middle" fill="#5a636b">(PHP runs here)</text>
    <rect x="520" y="40" width="150" height="80" rx="8" fill="#e6f4ec" stroke="#18794e"/><text x="595" y="75" text-anchor="middle" font-weight="600">MySQL database</text><text x="595" y="95" text-anchor="middle" fill="#5a636b">tables</text>
    <line x1="160" y1="62" x2="258" y2="62" stroke="#111417" marker-end="url(#ar3b)"/><text x="210" y="55" text-anchor="middle" font-size="11">1 POST data</text>
    <line x1="420" y1="62" x2="518" y2="62" stroke="#111417" marker-end="url(#ar3b)"/><text x="470" y="55" text-anchor="middle" font-size="11">2 SQL query</text>
    <line x1="518" y1="100" x2="422" y2="100" stroke="#111417" marker-end="url(#ar3b)"/><text x="470" y="118" text-anchor="middle" font-size="11">3 result</text>
    <line x1="258" y1="100" x2="162" y2="100" stroke="#111417" marker-end="url(#ar3b)"/><text x="210" y="118" text-anchor="middle" font-size="11">4 HTML page</text>
    <text x="340" y="160" text-anchor="middle" fill="#5a636b">the user never sees the PHP code – only the HTML it produces</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 3', units: [] };
  window.COURSE.units.push({
    id: '3b', code: '11.3B', term: 'Term 3', title: 'Web programming',
    topics: [
      /* ======================= 1. Selection ======================= */
      {
        id: 'h1', short: 'PHP & selection', title: 'Scripting language: PHP basics and selection',
        objectives: ['use the algorithmic selection structure in a scripting language (11.5.4.1)', 'process data sent from an HTML form (11.5.4.6)'],
        source: [PLAN, ['W3Schools: PHP if…else', W3 + 'php_if_else.asp']],
        theory: [
          `<h3>Client-side and server-side scripts</h3><p>A <b>scripting language</b> adds logic to web pages. <b>JavaScript</b> runs <b>in the browser</b> (client side) – it reacts instantly to clicks and can check a form before it is sent. <b>PHP</b> runs <b>on the web server</b> (server side) – it receives form data, works with the database and sends back an HTML page. The user never sees PHP code.</p>`,
          fig(flow, 'How a PHP page works'),
          `<h3>PHP syntax in 1 minute</h3>${code(`<?php
  $name = "Aruzhan";          // variables start with $
  $age  = 16;
  echo "Hello, " . $name;     // . joins strings
  echo "<p>Age: $age</p>";    // variables work inside "double quotes"
?>`)}<ul><li>Code goes between ${c('<?php')} and ${c('?>')}; the file is saved as <b>.php</b> and opened through a server (e.g. XAMPP: http://localhost/…).</li><li>Every statement ends with <b>;</b></li><li>${c('echo')} outputs text or HTML.</li></ul>`,
          `<h3>Getting form data</h3><p>If the form is ${c('<form action="cost.php" method="POST">')} with ${c('<select name="person">')}, then in cost.php:</p>${code(`$person = $_POST['person'];   // value of the field with name="person"
$cost = $person * 2000;
echo "Cost: $cost tenge";`)}<p>${c("$_POST['…']")} for method POST, ${c("$_GET['…']")} for method GET. The key is the <b>name</b> attribute of the field.</p>`,
          { check: { id: 'h1c1', t: 'mcq', q: 'The form uses method="POST" and the field is &lt;input name="age"&gt;. How do you read it in PHP?', o: ['$_GET[\'age\']', '$_POST[\'age\']', '$age = POST.age', 'echo age'], a: 1 } },
          `<h3>Selection</h3>${code(`if ($score >= 80) {
    echo "Excellent";
} elseif ($score >= 50) {
    echo "Pass";
} else {
    echo "Try again";
}

switch ($day) {
    case "Sat":
    case "Sun": echo "Weekend"; break;
    default:    echo "School day";
}`)}${tbl(['Operator', 'Meaning'], [['== / !=', 'equal / not equal'], ['=== ', 'equal value AND type'], ['&lt; &gt; &lt;= &gt;=', 'comparison'], ['&amp;&amp;  ||  !', 'and, or, not']])}<p>Remember: ${c('=')} assigns, ${c('==')} compares.</p>`,
          meme('if ($pin = 1234)', '😈', 'Congratulations, every PIN is now correct', '= assigns, == compares'),
          { check: { id: 'h1c2', t: 'mcq', q: 'What does this output when $person = 4?<br><code>if ($person > 2) { $cost = 2*2000 + 2000*0.9*($person-2); } else { $cost = $person*2000; } echo $cost;</code>', o: ['8000', '7600', '7200', '4000'], a: 1, why: '2·2000 + 2000·0.9·2 = 4000 + 3600 = 7600.' } },
        ],
        practice: [
          { id: 'h1p1', t: 'fill', q: 'Which PHP command outputs text to the page?', a: ['echo', 'print'] },
          { id: 'h1p2', t: 'mcq', q: 'Where does PHP code run?', o: ['in the browser', 'on the web server', 'in the database', 'in the printer'], a: 1 },
          { id: 'h1p3', t: 'fill', q: 'Every PHP variable name starts with the symbol…', a: ['$'] },
          { id: 'h1p4', t: 'order', q: 'Put the lines in order to print "Adult" for age 18 or more.', o: ['$age = $_POST[\'age\'];', 'if ($age >= 18) {', '    echo "Adult";', '} else {', '    echo "Child";', '}'] },
          { id: 'h1p5', t: 'mcq', q: 'Which condition is TRUE for a number between 1 and 10 inclusive?', o: ['$n >= 1 || $n <= 10', '$n >= 1 && $n <= 10', '$n > 1 && $n < 10', '$n == 1..10'], a: 1 },
          { id: 'h1p6', t: 'match', q: 'JavaScript or PHP?', o: [['checks a form instantly in the browser before sending', 'JavaScript (client side)'], ['saves data to a MySQL database; its code is hidden from the user', 'PHP (server side)']] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 3, 2023, Q5(b)', marks: 5, html: '<p>The Quest game registration form (previous unit) has <code>&lt;select name="person"&gt;</code> with 1–4 persons and <code>method=\'POST\'</code>.</p><p>(i) Write a code to calculate and output the cost of visiting the Quest game. The price for one person is 2000 tenge. [3]<br>(ii) Modify the program code (b)(i) to calculate the total cost. If the number of players is more than two then 10% discount is awarded for the 3rd and the 4th players. [2]</p>', img: '/img/form-quest-2023.png', ms: '(i) $person = $_POST[\'person\']; (1) $cost = $person * 2000; (1) echo $cost; (1). Accept any language or pseudocode; accept only getting the value of person from the form using a script language. (ii) if ($person > 2) / if ($person==3) … if ($person==4) (1); $cost = 2 * 2000 + 2000 * 0.9 * ($person - 2); (1). Max 2.' },
          { id: 2, src: 'Paper 3, 2023, Q6(a)–(b)', marks: 4, html: `<p>To confirm the payment on the website, the user needs to enter a PIN code.</p>${code(`<!DOCTYPE html>
<head><title> Confirmation page </title></head>
<body>
<script>
  pin = prompt("Input your PIN code:")
  alert("You entered successfully");
</script>
</body>
</html>`)}<p>prompt() – displays a box to input data; alert() – displays a message box.</p><p>(a) The developer has used a variable in the code. State the identifier used. [1]<br>(b) Complete the code to check the PIN code. The PIN code is ‘1234’. If the user enters an incorrect PIN code, display an appropriate message. [3]</p>`, ms: '(a) pin [1]. (b) if (pin == \'1234\') (1) alert("You entered successfully"); (1) else alert("Error, please enter your PIN-code!"); (1) – or the reverse condition with !=. Accept any language or pseudocode. Do not accept the PIN compared as an integer.' },
          { id: 3, src: 'Paper 3, 2024, Q5(e)', marks: 5, html: '<p>The clothes calculator (Fig. 1) has radio buttons coats / boots / jackets and text fields price and quantity. There will be a 10% discount on the total cost if the customer adds a coat to their shopping list. Using a scripting language, write a code to output Payment details (Fig. 2).</p>', img: '/img/proto-calculator-2024.png', ms: 'Get values from the form (1); check whether clothes is coat or not (1); count result with discount (1); count result without discount (1); use HTML tags to output similar to the prototype (1). Accept the names of elements according to their answers in 5(a). Example (JS): price = parseFloat(…price…); quantity = parseInt(…quantity…); total = price * quantity; if (coat checked) total *= 0.9; output "Total Cost: " + total.' },
        ],
        homework: {
          marks: 10, minWords: 60,
          rubric: ['HTML form with correct names and method (2)', 'PHP reads the form values with $_POST (2)', 'Correct selection with at least three branches (if/elseif/else or switch) (4)', 'Clear output and comments explaining the logic (2)'],
          variants: [
            '<b>Cinema tickets.</b> Write a form (age, number of tickets) and ticket.php: price 2500 tenge; children under 12 pay 50%, pensioners 65+ pay 70%; if more than 5 tickets, 10% off the total. Output the total with a short explanation.',
            '<b>Grade calculator.</b> Write a form (student name, test score 0–100) and grade.php that outputs the grade: 85+ “5”, 65–84 “4”, 40–64 “3”, below 40 “2”, and a personal message with the name.',
            '<b>Delivery cost.</b> Write a form (city from a select list, weight in kg) and delivery.php: Astana 1000 tenge, Almaty 1500, other cities 2000; plus 300 tenge for every kg over 5; free delivery for orders over 10 kg to Astana. Output the cost.',
          ],
        },
      },

      /* ======================= 2. Validation ======================= */
      {
        id: 'h2', short: 'Validation', title: 'Data validation and verification in code',
        objectives: ['apply data verification and validation in program code (11.5.4.3)'],
        source: [PLAN, ['W3Schools: PHP form validation', W3 + 'php_form_validation.asp']],
        theory: [
          `<h3>Never trust the input</h3><p><b>Validation</b> – an automatic check that data is <b>sensible and allowed</b> (right type, range, format, not empty). It cannot tell whether the data is actually <i>correct</i>. <b>Verification</b> – a check that data was <b>entered or copied accurately</b>, e.g. typing the password twice (double entry) or showing the data back to the user to confirm.</p>
           <p>Checks can be done in the browser (HTML ${c('required')}, ${c('type="email"')}, JavaScript – fast, friendly) <b>and</b> on the server (PHP – secure, because browser checks can be switched off). A good system does both.</p>`,
          tbl(['Check', 'PHP code', 'Example'], [
            ['Presence', esc("if (empty(trim($name)))"), 'name must not be empty'],
            ['Type', esc('if (!is_numeric($age))'), 'age must be a number'],
            ['Range', esc('if ($age < 14 || $age > 18)'), 'age 14–18'],
            ['Length', esc('if (strlen($pin) != 4)'), 'PIN exactly 4 characters'],
            ['Format', esc('if (!filter_var($email, FILTER_VALIDATE_EMAIL))'), 'email like name@nis.edu.kz'],
            ['Lookup', esc('if (!in_array($cls, ["11C", "11H"]))'), 'class from an allowed list'],
            ['Verification (double entry)', esc('if ($pass !== $pass2)'), 'passwords must match'],
          ]),
          { check: { id: 'h2c1', t: 'match', q: 'Validation or verification?', o: [['age must be between 14 and 18', 'validation – range check'], ['enter the email twice and compare', 'verification – double entry'], ['field must not be empty', 'validation – presence check']] } },
          `<h3>A complete example</h3>${code(`<?php
$errors = [];
$name  = trim($_POST['name'] ?? '');
$age   = $_POST['age'] ?? '';
$email = $_POST['email'] ?? '';

if ($name === '')                       $errors[] = "Name is required.";
if (!is_numeric($age) || $age < 14 || $age > 18)
                                        $errors[] = "Age must be a number from 14 to 18.";
if (!filter_var($email, FILTER_VALIDATE_EMAIL))
                                        $errors[] = "Email is not valid.";

if (count($errors) > 0) {
    foreach ($errors as $e) echo "<p class='err'>$e</p>";
} else {
    echo "Welcome, " . htmlspecialchars($name) . "!";
}
?>`)}<p>${c('htmlspecialchars()')} turns ${c('<')} and ${c('>')} into harmless text, so a user cannot inject HTML or JavaScript into your page (XSS). ${c("?? ''")} gives an empty string when the field was not sent at all (you can also use ${c('isset()')}).</p>`,
          meme('Your form without server-side validation', '🧾 Age: “banana”', 'Database: “I accept.”', 'validate on the server too'),
          { check: { id: 'h2c2', t: 'mcq', q: 'Why must data also be validated in PHP if the HTML form already has required and type="email"?', o: ['browser checks can be bypassed or switched off', 'PHP is faster than HTML', 'HTML cannot show forms', 'there is no reason'], a: 0 } },
          { check: { id: 'h2c3', t: 'tf', q: 'Validation guarantees that the data entered is correct.', a: false, why: 'Validation only checks that the data is reasonable; “15” is a valid age even if the student is really 16.' } },
        ],
        practice: [
          { id: 'h2p1', t: 'fill', q: 'Which PHP function checks the length of a string?', a: ['strlen', 'strlen()'] },
          { id: 'h2p2', t: 'mcq', q: 'Which check stops "abc" from being saved as a quantity?', o: ['presence check', 'type check (is_numeric)', 'length check', 'double entry'], a: 1 },
          { id: 'h2p3', t: 'mcq', q: 'Which condition is a correct range check for a mark from 0 to 100?', o: ['$m < 0 && $m > 100', '$m >= 0 && $m <= 100', '$m == 0 || 100', '$m > 0 || $m < 100'], a: 1 },
          { id: 'h2p4', t: 'fill', q: 'Which PHP function makes user text safe to print in HTML (prevents XSS)?', a: ['htmlspecialchars', 'htmlspecialchars()'] },
          { id: 'h2p5', t: 'multi', q: 'Which are verification methods?', o: ['double entry of a password', 'showing the entered data for the user to confirm', 'range check', 'format check'], a: [0, 1] },
        ],
        trainers: [{ name: 'Validation trainer', url: TR + '/valid', what: 'Practise choosing the right validation check for each field.' }],
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q2(b)', marks: 2, html: '<p>A company stores commercially important information. One of the data protection methods is data verification. Define the term data verification.</p>', ms: 'The computer ensures … (1) … that data input matches the data collected (1); done by double entry / on-screen techniques … (1) … to check if they match (1). Max 2.' },
        ],
        homework: {
          marks: 10, minWords: 60,
          rubric: ['Form with at least five fields (1)', 'Five different checks in PHP (presence, type, range, length/format, lookup) (5)', 'One verification (double entry) (2)', 'All error messages collected and shown; safe output with htmlspecialchars (2)'],
          variants: [
            '<b>Olympiad registration.</b> Fields: name, email, email again, grade (9–12), phone (exactly 11 digits), subject (from a list). Write register.php with five validation checks, one verification and a list of clear error messages.',
            '<b>Library account.</b> Fields: name, school email, password, password again (at least 8 characters), age (10–18), reader type (student/teacher). Write account.php with five validation checks, one verification and a list of clear error messages.',
            '<b>Sports section sign-up.</b> Fields: name, parent’s phone (exactly 11 digits), age (7–17), weight in kg (number 20–120), sport (from a list), parent’s email entered twice. Write signup.php with five validation checks, one verification and a list of clear error messages.',
          ],
        },
      },

      /* ======================= 3. Loops & arrays ======================= */
      {
        id: 'h3', short: 'Loops & arrays', title: 'Loops and arrays in PHP',
        objectives: ['apply an iterative algorithmic structure in a scripting language (11.5.4.4)', 'write program code using one-dimensional (11.5.2.1) and two-dimensional (11.5.2.2) arrays'],
        source: [PLAN, ['W3Schools: PHP loops', W3 + 'php_looping.asp'], ['W3Schools: PHP arrays', W3 + 'php_arrays.asp']],
        theory: [
          `<h3>Three loops</h3>${code(`for ($i = 1; $i <= 5; $i++) {      // counted loop
    echo "$i ";
}

$attempts = 0;                        // condition loop
while ($attempts < 3) {
    $attempts++;
}

$marks = [80, 65, 92];                // loop through an array
foreach ($marks as $m) {
    echo $m . "<br>";
}`)}`,
          { check: { id: 'h3c1', t: 'mcq', q: 'How many times does <code>for ($i = 0; $i &lt; 4; $i++)</code> repeat?', o: ['3', '4', '5', 'forever'], a: 1 } },
          `<h3>One-dimensional arrays</h3>${code(`$names = ["Ali", "Dana", "Timur"];      // indexed array
echo $names[0];                          // Ali (index starts at 0)
$names[] = "Aigerim";                    // add to the end
echo count($names);                      // 4

$total = 0;
foreach ($marks as $m) $total += $m;
$avg = $total / count($marks);
echo "Max: " . max($marks) . ", average: " . round($avg, 1);

$list = explode(",", $_POST['names']);   // "Ali,Dana" -> ["Ali","Dana"]`)}
           <p>An <b>associative</b> array uses names as keys: ${c('$student = ["name" => "Ali", "mark" => 87];')} → ${c('$student["mark"]')}.</p>`,
          meme('Array index', '🧑‍🏫 “Who is first in the list?”', 'PHP: “$names[0]”', 'counting starts from zero'),
          `<h3>Two-dimensional arrays</h3><p>A 2D array is an array of rows – like a table. Rows from a database query are usually stored this way.</p>${code(`$journal = [
    ["Ali",   85, 90],
    ["Dana",  70, 95],
    ["Timur", 60, 75],
];
echo $journal[1][2];          // 95 – row 1, column 2

echo "<table>";
foreach ($journal as $row) {
    echo "<tr>";
    foreach ($row as $cell) echo "<td>$cell</td>";
    echo "</tr>";
}
echo "</table>";`)}`,
          { check: { id: 'h3c2', t: 'fill', q: 'In the $journal array above, what is $journal[2][1]?', a: ['60'] } },
          { check: { id: 'h3c3', t: 'mcq', q: 'The user has 3 attempts to enter the PIN. Which loop fits best?', o: ['while ($attempts < 3 && !$ok)', 'for ($i = 0; $i < 100; $i++)', 'foreach without an array', 'no loop'], a: 0 } },
        ],
        practice: [
          { id: 'h3p1', t: 'fill', q: 'Which PHP function returns the number of elements in an array?', a: ['count', 'count()', 'sizeof'] },
          { id: 'h3p2', t: 'mcq', q: 'What is printed? <code>$a = [5, 3, 8]; echo $a[1];</code>', o: ['5', '3', '8', 'error'], a: 1 },
          { id: 'h3p3', t: 'fill', q: 'Complete: foreach ($marks __ $m) { … }', a: ['as'] },
          { id: 'h3p4', t: 'mcq', q: 'What is printed? <code>$s = 0; for ($i = 1; $i &lt;= 4; $i++) $s += $i; echo $s;</code>', o: ['4', '6', '10', '24'], a: 2 },
          { id: 'h3p5', t: 'fill', q: 'Which function splits the string "a,b,c" into an array?', a: ['explode', 'explode()'] },
          { id: 'h3p6', t: 'tf', q: 'In a 2D array $t[0][3] means row 0, column 3.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 3, 2023, Q6(c)', marks: 6, html: `<p>Use the PIN-code page from the previous topic (PIN ‘1234’):</p>${code(`<script>
  pin = prompt("Input your PIN code:")
  alert("You entered successfully");
</script>`)}<p>The system gives the user 3 attempts to enter the PIN code. Modify the code to implement this function using a loop.</p>`, ms: 'Initialised counter of attempts AND increment counter (1); loop for three iterations (1); input in the loop (1); check correctness of the PIN in the loop (1); exit from the loop if the PIN is correct (1); output a message about the counter of attempts / that attempts are ended (1). Example: attempts = 1; while (attempts <= 3) { pin = prompt(…); if (pin == \'1234\') { alert("You entered successfully"); break; } else alert("Wrong PIN, attempts left: " + (3 - attempts)); attempts++; } Accept any alternative correct solution.' },
        ],
        homework: {
          marks: 10, minWords: 60,
          rubric: ['Form sends a list of values; PHP splits it into a 1D array (2)', 'Loop calculates total, average, max/min (3)', '2D array built and printed as an HTML table with nested loops (3)', 'Good style: indentation, comments, meaningful names (2)'],
          variants: [
            '<b>Class marks.</b> A form has a textarea with student names and marks like “Ali:85, Dana:92, …”. Write marks.php that splits the data, finds the average, the best student and counts marks below 50, and prints a table (name, mark, “pass/fail”).',
            '<b>Shopping list.</b> A form sends items like “bread:250:2, milk:480:1, …” (name:price:quantity). Write shop.php that builds a 2D array, prints a table with the cost of each line, the total, and the most expensive item.',
            '<b>Weather diary.</b> A form sends 7 daily temperatures separated by commas. Write weather.php that prints the average, the warmest and coldest days, counts days below zero, and prints a table day – temperature – “frost/no frost”.',
          ],
        },
      },

      /* ======================= 4. Connect & add ======================= */
      {
        id: 'h4', short: 'PHP + database', title: 'Connecting to a database and adding data',
        objectives: ['use a procedural scripting language to connect a database (11.5.4.5)', 'write program code to add data to a database (11.5.4.7)'],
        source: [PLAN, ['W3Schools: PHP MySQL connect', W3 + 'php_mysql_connect.asp'], ['W3Schools: prepared statements', W3 + 'php_mysql_prepared_statements.asp']],
        theory: [
          `<h3>Connecting with mysqli</h3>${code(`<?php
$servername = "localhost";
$username   = "root";
$password   = "";
$db         = "school";

$conn = mysqli_connect($servername, $username, $password, $db);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
echo "Connected successfully";
?>`)}<p>Four parameters: <b>server, user, password, database name</b>. Always check the connection; ${c('die()')} stops the script with a message. Put the connection in one file (e.g. ${c('db.php')}) and include it in every page with ${c("require 'db.php';")}.</p>`,
          { check: { id: 'h4c1', t: 'order', q: 'Order the steps of saving form data to a database.', o: ['read the values from $_POST', 'validate the values', 'connect to the database', 'run an INSERT query', 'show a message and close the connection'] } },
          `<h3>Adding a record – INSERT</h3><p><b>Unsafe</b> way – gluing user text into SQL:</p>${code(`$sql = "INSERT INTO students (name, cls) VALUES ('$name', '$cls')";   // DON'T`)}<p>If someone types ${c("x'); DROP TABLE students; --")} as the name, the query is changed – this is <b>SQL injection</b>.</p>
           <p><b>Safe</b> way – a <b>prepared statement</b>: the SQL has placeholders ${c('?')}, and the values are sent separately, so they can never become part of the command.</p>${code(`$stmt = $conn->prepare("INSERT INTO students (name, cls, score) VALUES (?, ?, ?)");
$stmt->bind_param("ssi", $name, $cls, $score);   // s = string, i = integer, d = double
if ($stmt->execute()) {
    echo "Student added!";
} else {
    echo "Error: " . $stmt->error;
}
$stmt->close();
$conn->close();`)}`,
          meme('Name: Robert\'); DROP TABLE students;--', '👦💣🗄️', 'Prepared statements: “Nice try.”', 'always use placeholders'),
          { check: { id: 'h4c2', t: 'mcq', q: 'Why use prepared statements?', o: ['they protect against SQL injection', 'they make the page colourful', 'they replace validation completely', 'they work without a database'], a: 0 } },
          { check: { id: 'h4c3', t: 'fill', q: 'In bind_param("ssi", …) what type does the letter i mean?', a: ['integer', 'int'] } },
        ],
        practice: [
          { id: 'h4p1', t: 'fill', q: 'Which PHP function opens a connection to MySQL (procedural style)?', a: ['mysqli_connect', 'mysqli_connect()'] },
          { id: 'h4p2', t: 'mcq', q: 'Which four values does mysqli_connect need?', o: ['server, username, password, database', 'table, column, row, value', 'URL, port, email, PIN', 'name, age, class, mark'], a: 0 },
          { id: 'h4p3', t: 'fill', q: 'Write the SQL command that adds a new record (one word).', a: ['insert', 'insert into'] },
          { id: 'h4p4', t: 'mcq', q: 'What does if (!$conn) check?', o: ['that the connection failed', 'that the table is empty', 'that the form was sent', 'that the user is a teacher'], a: 0 },
          { id: 'h4p5', t: 'tf', q: 'A prepared statement uses ? placeholders for the values.', a: true },
        ],
        trainers: [{ name: 'DML trainer (INSERT)', url: TR + '/dml', what: 'Practise INSERT queries before you put them into PHP.' }],
        exam: [
          { id: 1, src: 'Paper 3, 2025, Q8', marks: 3, html: `<p>Complete the code below to connect the database “Library”.</p>${code(`<?php
$servername = "localhost";
$username = "username";
$password = "password";
$db = "library";
$conn = _________________(
______________________________________________);
if (_________) {
   die("Connection failed: " . mysqli_connect_error());
}
echo "Connected successfully";
?>`)}`, ms: '$conn = mysqli_connect (1) ($servername, $username, $password, $db); (1) if (!$conn) (1). Accept values instead of variables.' },
        ],
        homework: {
          marks: 10, minWords: 60,
          rubric: ['CREATE TABLE statement for the scenario (2)', 'db.php connection with error check (2)', 'Form + PHP: values read and validated (2)', 'INSERT with a prepared statement and bind_param types (3)', 'Success / error message (1)'],
          variants: [
            '<b>Library.</b> Create a table Books (id, title, author, year). Write db.php, a form “Add a book” and add_book.php that validates the data and inserts it with a prepared statement.',
            '<b>Late arrivals.</b> Create a table Lateness (id, student, cls, arrival_time, reason). Write db.php, a form for the secretary and add_late.php that validates the data and inserts it with a prepared statement.',
            '<b>Canteen orders.</b> Create a table Orders (id, student, dish, quantity, order_date). Write db.php, an order form and add_order.php that validates the data and inserts it with a prepared statement.',
          ],
        },
      },

      /* ======================= 5. Select & style ======================= */
      {
        id: 'h5', short: 'Select & style', title: 'Extracting data and good programming style',
        objectives: ['write program code to extract data from a database (11.5.4.8)', 'follow the rules of good programming style (11.5.4.9)'],
        source: [PLAN, ['W3Schools: PHP MySQL select', W3 + 'php_mysql_select.asp']],
        theory: [
          `<h3>SELECT and show the rows</h3>${code(`<?php
require 'db.php';

$result = mysqli_query($conn, "SELECT name, cls, score FROM students ORDER BY score DESC");

if (mysqli_num_rows($result) > 0) {
    echo "<table><tr><th>Name</th><th>Class</th><th>Score</th></tr>";
    while ($row = mysqli_fetch_assoc($result)) {          // one row at a time
        echo "<tr><td>" . htmlspecialchars($row['name']) . "</td>"
           . "<td>{$row['cls']}</td><td>{$row['score']}</td></tr>";
    }
    echo "</table>";
} else {
    echo "No students yet.";
}
mysqli_close($conn);
?>`)}<p>${c('mysqli_fetch_assoc()')} returns the next row as an associative array (keys = column names) and returns <b>null</b> when there are no more rows, so the ${c('while')} loop stops. To keep all rows as a 2D array: ${c('$rows = mysqli_fetch_all($result, MYSQLI_ASSOC);')}</p>`,
          { check: { id: 'h5c1', t: 'mcq', q: 'Why is mysqli_fetch_assoc() used inside a while loop?', o: ['it returns one row each time and null when the rows end', 'it deletes the rows', 'it connects to the server', 'it validates data'], a: 0 } },
          `<h3>Search with user input – prepared SELECT</h3>${code(`$stmt = $conn->prepare("SELECT name, score FROM students WHERE cls = ?");
$stmt->bind_param("s", $cls);
$stmt->execute();
$result = $stmt->get_result();
while ($row = $result->fetch_assoc()) {
    echo $row['name'] . " – " . $row['score'] . "<br>";
}`)}`,
          `<h3>Good programming style</h3><ul><li><b>Meaningful identifiers</b>: ${c('$totalCost')}, not ${c('$x')}.</li><li><b>Indentation</b>: the body of every if/loop is moved right – the structure is visible.</li><li><b>Comments</b> explain <i>why</i> or what a block does.</li><li><b>Constants</b> for fixed values: ${c("define('PRICE', 2000);")}</li><li><b>Functions</b> for repeated code: ${c('function calcCost($n) { … }')}</li><li><b>One task per file</b> (db.php, add.php, list.php); no passwords repeated everywhere.</li><li>Handle errors and give the user clear messages.</li></ul>`,
          meme2('The same code', ['😵 $a=$b*2000;if($a>5){$c=$a*.9;}', 'written on Friday night'], ['😌 $totalCost = $persons * PRICE;', 'with indentation and comments'], 'Good style = easier to read, debug and maintain'),
          { check: { id: 'h5c2', t: 'multi', q: 'Which are rules of good programming style (exam 2025)?', o: ['indentation', 'comments', 'meaningful identifier names', 'writing all code in one line'], a: [0, 1, 2] } },
        ],
        practice: [
          { id: 'h5p1', t: 'fill', q: 'Which PHP function runs an SQL query (procedural style)?', a: ['mysqli_query', 'mysqli_query()'] },
          { id: 'h5p2', t: 'fill', q: 'Which function returns the number of rows in the result?', a: ['mysqli_num_rows', 'mysqli_num_rows()'] },
          { id: 'h5p3', t: 'mcq', q: 'In $row = mysqli_fetch_assoc($result), how do you get the column "name"?', o: ['$row[name()]', '$row[\'name\']', '$row->0', 'name($row)'], a: 1 },
          { id: 'h5p4', t: 'mcq', q: 'Which identifier follows good style?', o: ['$x1', '$averageScore', '$aaa', '$_'], a: 1 },
          { id: 'h5p5', t: 'fill', q: 'Which SQL clause sorts the results?', a: ['order by'] },
        ],
        trainers: [{ name: 'DML trainer (SELECT)', url: TR + '/dml', what: 'Write SELECT queries with WHERE and ORDER BY – then use them in mysqli_query.' }, { name: 'Aggregate trainer', url: TR + '/agg', what: 'COUNT, AVG, MAX for reports on your PHP page.' }],
        exam: [
          { id: 1, src: 'Paper 3, 2025, Q7(d)', marks: 1, html: '<p>State one rule of good programming style that should be followed when writing program code.</p>', ms: 'Indentation / comments / meaningful identifier names [1]. Accept any suitable answer.' },
        ],
        homework: {
          marks: 12, minWords: 80,
          rubric: ['SELECT with ORDER BY shows all records as an HTML table (3)', 'Search form + prepared SELECT with WHERE (3)', 'Report with an aggregate (COUNT/AVG/MAX) (2)', 'Good style: meaningful names, indentation, comments, constants/functions, db.php included (4)'],
          variants: [
            '<b>Library (continue topic 4).</b> Write list.php (all books sorted by year), search.php (books by author from a form, prepared statement) and a line with the number of books. Rewrite one of your earlier scripts in good style and list what you changed.',
            '<b>Late arrivals (continue topic 4).</b> Write list.php (today’s late students sorted by time), search.php (all late arrivals of one class, prepared statement) and a report “late arrivals per class” (COUNT … GROUP BY). Rewrite one earlier script in good style and list what you changed.',
            '<b>Canteen orders (continue topic 4).</b> Write list.php (orders sorted by date), search.php (orders of one student, prepared statement) and the most popular dish (COUNT … GROUP BY … ORDER BY). Rewrite one earlier script in good style and list what you changed.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.3B ======================= */
    test: {
      id: 't3b', title: 'Unit test 11.3B: Web programming', minutes: 40,
      questions: [
        { id: 't3b01', t: 'mcq', q: 'PHP is a…', o: ['client-side scripting language', 'server-side scripting language', 'database', 'markup language'], a: 1 },
        { id: 't3b02', t: 'fill', q: 'Read the POST field "city" into a variable: $city = ______;', a: ["$_post['city']", '$_post["city"]', "re:^\\$_post\\[\\s*['\"]city['\"]\\s*\\]$"] },
        { id: 't3b03', t: 'mcq', q: 'What is printed? <code>$n = 7; if ($n % 2 == 0) echo "even"; else echo "odd";</code>', o: ['even', 'odd', '7', 'error'], a: 1 },
        { id: 't3b04', t: 'mcq', q: 'Which operator compares two values?', o: ['=', '==', '=>', '.'], a: 1 },
        { id: 't3b05', t: 'match', q: 'Match the check.', o: [['empty($name)', 'presence check'], ['is_numeric($age)', 'type check'], ['$age >= 14 && $age <= 18', 'range check'], ['$pass === $pass2', 'verification (double entry)']] },
        { id: 't3b06', t: 'tf', q: 'Validation checks that data is reasonable, not that it is correct.', a: true },
        { id: 't3b07', t: 'fill', q: 'Which function checks the format of an email in PHP? (name only)', a: ['filter_var', 'filter_var()'] },
        { id: 't3b08', t: 'mcq', q: 'What is printed? <code>$a = [4, 9, 2]; echo count($a);</code>', o: ['2', '3', '9', '15'], a: 1 },
        { id: 't3b09', t: 'mcq', q: 'What is printed? <code>$t = [[1,2],[3,4]]; echo $t[1][0];</code>', o: ['1', '2', '3', '4'], a: 2 },
        { id: 't3b10', t: 'mcq', q: 'How many times does <code>while ($i &lt; 5) $i++;</code> run if $i starts at 2?', o: ['2', '3', '5', 'forever'], a: 1 },
        { id: 't3b11', t: 'fill', q: 'Complete: foreach ($names __ $n)', a: ['as'] },
        { id: 't3b12', t: 'mcq', q: 'mysqli_connect needs…', o: ['server, username, password, database', 'only a table name', 'a URL and an email', 'nothing'], a: 0 },
        { id: 't3b13', t: 'mcq', q: 'SQL injection is prevented by…', o: ['prepared statements with ? placeholders', 'using echo', 'longer variable names', 'CSS'], a: 0 },
        { id: 't3b14', t: 'fill', q: 'In bind_param("sd", …) the letter d means a ______ (decimal) number.', a: ['double', 'float', 'decimal'] },
        { id: 't3b15', t: 'mcq', q: 'mysqli_fetch_assoc returns…', o: ['the next row as an array with column names as keys', 'all tables', 'the connection', 'the number of rows'], a: 0 },
        { id: 't3b16', t: 'multi', q: 'Rules of good programming style:', o: ['indentation', 'meaningful names', 'comments', 'one-letter names everywhere'], a: [0, 1, 2] },
        { id: 't3b17', t: 'order', q: 'Order the lines of a SELECT script.', o: ['require \'db.php\';', '$result = mysqli_query($conn, "SELECT * FROM books");', 'while ($row = mysqli_fetch_assoc($result)) {', '    echo $row[\'title\'] . "&lt;br&gt;";', '}', 'mysqli_close($conn);'] },
        { id: 't3b18', t: 'tf', q: 'htmlspecialchars() protects a page from injected HTML/JavaScript.', a: true },
      ],
      written: [
        { html: '<p>A form sends <code>name</code> and <code>age</code> by POST. Write PHP code that checks that the name is not empty and the age is a number from 14 to 18, shows an error message for each problem, and otherwise outputs “Welcome, &lt;name&gt;!”.</p>', marks: 5, min: 25, ms: 'Reads both values with $_POST (1); presence check of name (1); type check of age (1); range check 14–18 (1); correct if/else output with the name (1).' },
        { html: '<p>Write PHP code that connects to the database "school" (server localhost, user root, empty password), checks the connection and adds a student (name, cls) with a prepared statement.</p>', marks: 5, min: 25, ms: 'mysqli_connect("localhost","root","","school") (1); if (!$conn) die(…) (1); prepare("INSERT INTO students (name, cls) VALUES (?, ?)") (1); bind_param("ss", $name, $cls) (1); execute() and a message (1).' },
      ],
    },
  });
})();
