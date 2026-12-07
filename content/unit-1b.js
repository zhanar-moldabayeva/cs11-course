/* Unit 11.1B Web design – content.
   Theory is written for this course, based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked in each topic.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const BZ = 'https://www.bzfar.org/publ/';
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const code = (s) => `<pre><code>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;
  const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const layout = `<svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono,monospace" font-size="13">
    <rect x="10" y="10" width="500" height="280" fill="#fff" stroke="#111417"/>
    <rect x="20" y="20" width="480" height="40" fill="#111417"/><text x="260" y="45" text-anchor="middle" fill="#fff">&lt;header&gt;</text>
    <rect x="20" y="66" width="480" height="30" fill="#fde8e7" stroke="#e8251a"/><text x="260" y="86" text-anchor="middle" fill="#e8251a">&lt;nav&gt; Home · Projects · Contact</text>
    <rect x="20" y="102" width="340" height="140" fill="#eef1f3" stroke="#5a636b"/><text x="190" y="120" text-anchor="middle">&lt;main&gt;</text>
    <rect x="32" y="130" width="316" height="46" fill="#fff" stroke="#5a636b"/><text x="190" y="158" text-anchor="middle">&lt;section&gt; / &lt;article&gt;</text>
    <rect x="32" y="184" width="316" height="46" fill="#fff" stroke="#5a636b"/><text x="190" y="212" text-anchor="middle">&lt;section id="contact"&gt;</text>
    <rect x="368" y="102" width="132" height="140" fill="#e6f4ec" stroke="#18794e"/><text x="434" y="176" text-anchor="middle" fill="#18794e">&lt;aside&gt;</text>
    <rect x="20" y="248" width="480" height="32" fill="#c3cad0"/><text x="260" y="269" text-anchor="middle">&lt;footer&gt;</text></svg>`;
  const boxModel = `<svg viewBox="0 0 440 250" style="max-width:440px" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <rect x="10" y="10" width="420" height="230" fill="#fff8e6" stroke="#b7791f" stroke-dasharray="5 4"/><text x="20" y="28" fill="#b7791f" font-weight="600">margin (outside the border)</text>
    <rect x="50" y="40" width="340" height="170" fill="#111417"/><text x="60" y="56" fill="#fff" font-weight="600">border</text>
    <rect x="62" y="62" width="316" height="136" fill="#e6f4ec"/><text x="72" y="80" fill="#18794e" font-weight="600">padding (inside the border)</text>
    <rect x="120" y="96" width="200" height="70" fill="#fff" stroke="#5a636b"/><text x="220" y="136" text-anchor="middle" font-weight="600">content</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 2', units: [] };
  window.COURSE.units.push({
    id: '1b', code: '11.1B', term: 'Term 1', title: 'Web design',
    topics: [
      /* ======================= 1. HTML ======================= */
      {
        id: 'w1', short: 'HTML tags', title: 'HTML: structure of a web page and main tags',
        objectives: ['identify HTML tags and their purpose (11.5.3.1)', 'find and correct errors in HTML code'],
        source: [['bzfar: HTML is the standard markup language for web pages', 'http://www.bzfar.org/publ/algorithms_programming/programming_languages/html_is_the_standard_markup_language_for_web_pages/42-1-0-103']],
        theory: [
          `<h3>HTML is a markup language</h3><p><b>HTML</b> (HyperText Markup Language) describes the <b>structure and content</b> of a web page: headings, paragraphs, lists, pictures, links, tables, forms. A browser reads the HTML and displays the page. HTML is not a programming language – it has no loops or calculations; it is a <b>declarative</b> markup language.</p>
           <p>HTML is made of <b>elements</b>. Most elements have an <b>opening tag</b>, content and a <b>closing tag</b> with a slash: <code>${html('<p>Hello</p>')}</code>. Some elements are empty and have no closing tag: <code>${html('<br>')}</code>, <code>${html('<img>')}</code>, <code>${html('<input>')}</code>.</p>
           <p>Tags can have <b>attributes</b> written inside the opening tag as <code>name="value"</code>: <code>${html('<a href="page.html">')}</code>, <code>${html('<img src="cat.png" alt="A cat">')}</code>.</p>`,
          `<h3>The skeleton of every page</h3>${code(`<!DOCTYPE html>
<html>
  <head>
    <title>My page</title>        <!-- text on the browser tab -->
  </head>
  <body>
    <h1>Welcome</h1>              <!-- everything visible goes in body -->
    <p>My first paragraph.</p>
  </body>
</html>`)}<p><code>${html('<head>')}</code> holds information <i>about</i> the page (title, styles, links to CSS); <code>${html('<body>')}</code> holds what the user sees.</p>`,
          { check: { id: 'w1c1', t: 'mcq', q: 'Where is the page title (shown on the browser tab) written?', o: ['inside &lt;body&gt;', 'inside &lt;head&gt; in a &lt;title&gt; tag', 'in &lt;h1&gt;', 'in &lt;footer&gt;'], a: 1 } },
          `<h3>Main tags</h3>${tbl(['Tag', 'Purpose'], [
            [html('<h1> … <h6>'), 'headings; h1 is the largest and most important'],
            [html('<p>'), 'paragraph'],
            [html('<br>'), 'line break (empty element)'],
            [html('<b> <i> <u>'), 'bold, italic, underlined text'],
            [html('<ul> / <ol> + <li>'), 'unordered (bullets) / ordered (numbers) list and its items'],
            [html('<a href="…">'), 'hyperlink to another page or a place on a page'],
            [html('<img src="…" alt="…">'), 'image; alt is the text shown if the image cannot load and read by screen readers'],
            [html('<table> <tr> <th> <td>'), 'table, row, header cell, data cell'],
            [html('<div> / <span>'), 'block / inline container used for layout and styling'],
            [html('<header> <nav> <main> <section> <footer>'), 'semantic layout elements (next topic)'],
          ])}`,
          meme('When you forget one closing tag', '😵‍💫 &lt;b&gt;&lt;i&gt;Hello&lt;/b&gt;', 'and the whole page becomes bold italic', 'tags must be closed in reverse order'),
          `<h3>Nesting rule</h3><p>Tags must be closed in the <b>reverse order</b> to how they were opened, like brackets: <code>${html('<p><u>Values</u></p>')}</code> is correct, <code>${html('<p><u>Values</p></u>')}</code> is wrong. Also use the right list tag: numbers need <code>${html('<ol>')}</code>, bullets need <code>${html('<ul>')}</code>.</p>`,
          { check: { id: 'w1c2', t: 'tf', q: '<code>&lt;p&gt;&lt;u&gt;Values&lt;/p&gt;&lt;/u&gt;</code> is correctly nested.', a: false, why: 'The last opened tag (&lt;u&gt;) must be closed first: &lt;p&gt;&lt;u&gt;Values&lt;/u&gt;&lt;/p&gt;.' } },
          { check: { id: 'w1c3', t: 'match', q: 'Match the tag to its purpose.', o: [['&lt;ol&gt;', 'numbered list'], ['&lt;ul&gt;', 'bulleted list'], ['&lt;a&gt;', 'hyperlink'], ['&lt;td&gt;', 'table data cell']] } },
        ],
        practice: [
          { id: 'w1p1', t: 'fill', q: 'Write the opening tag of the largest heading.', a: ['<h1>'] },
          { id: 'w1p2', t: 'mcq', q: 'Which attribute of &lt;img&gt; gives the path to the picture?', o: ['href', 'src', 'alt', 'title'], a: 1 },
          { id: 'w1p3', t: 'order', q: 'Put the lines of a minimal page in the correct order.', o: ['&lt;!DOCTYPE html&gt;', '&lt;html&gt;&lt;head&gt;&lt;title&gt;Club&lt;/title&gt;&lt;/head&gt;', '&lt;body&gt;&lt;h1&gt;Coding club&lt;/h1&gt;&lt;/body&gt;', '&lt;/html&gt;'] },
          { id: 'w1p4', t: 'multi', q: 'Which are empty elements (no closing tag)?', o: ['&lt;br&gt;', '&lt;img&gt;', '&lt;p&gt;', '&lt;input&gt;', '&lt;li&gt;'], a: [0, 1, 3] },
          { id: 'w1p5', t: 'mcq', q: 'Why is the alt attribute important?', o: ['it makes the picture bigger', 'it is shown if the image does not load and is read by screen readers', 'it links to another page', 'it changes the colour'], a: 1 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2022, Q4(a)', marks: 2, html: `<p>Webpage (Fig. 1) and its HTML code (Fig. 2) are given.</p>${code(`<html>
<head><title>NIS</title></head>
<body>
  <h3 style="text-align: center">Nazarbayev
  Intellectual schools</h3>
  <p><u>Values</p>:</u>
  <ol>
    <li>Academic honesty</li>
    <li>Transparency</li>
    <li>Respect</li>
  </ol>
</body>
</html>`)}<p><b>Fig. 2</b></p><p>Identify two errors in the code in Fig. 2 (compare it with the webpage in Fig. 1, where the values are shown as a bulleted list).</p>`, img: '/img/web-nis-2022.png', ms: 'Tags &lt;p&gt; and &lt;u&gt; are in the wrong order / tags &lt;/p&gt; and &lt;/u&gt; are in the wrong order (1); &lt;ul&gt; should be used instead of &lt;ol&gt; (1). Accept a piece of code with the error.' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Complete page skeleton: doctype, html, head with title, body (2)', 'Uses headings, paragraphs, a list, an image with alt and a link correctly (3)', 'Includes a table with a header row (1)', 'Explains the purpose of five tags you used in your own words (2)'],
          variants: [
            '<b>Page about your favourite book.</b> Write the HTML code of a page with: title, h1, a paragraph about the author, an ordered list of three main characters, a picture of the cover (with alt), a link to a shop and a table “Chapter – Pages”. Below the code explain the purpose of five tags you used.',
            '<b>Page about your city.</b> Write the HTML code of a page with: title, h1, a paragraph of history, an unordered list of four places to visit, a photo (with alt), a link to the city website and a table “Place – Opening hours”. Below the code explain the purpose of five tags you used.',
            '<b>Page of a school club.</b> Write the HTML code of a page with: title, h1, a paragraph about the club, an ordered list of meeting rules, the club logo (with alt), a link to the school site and a table “Day – Time – Room”. Below the code explain the purpose of five tags you used.',
          ],
        },
      },

      /* ======================= 2. Interface & navigation ======================= */
      {
        id: 'w2', short: 'Interface', title: 'Web page interface and navigation',
        objectives: ['create a web page interface using HTML and CSS (11.5.3.2)', 'implement navigation between pages and within a page (11.5.3.3)'],
        source: [['bzfar: Web page interface', BZ + 'algorithms_programming/fundamentals_of_programming/web_page_interface/48-1-0-302']],
        theory: [
          `<h3>What is a web interface?</h3><p>The <b>interface</b> is everything the user sees and uses on a page: text, pictures, menus, links and buttons. A good interface always answers the user’s question <b>“Where am I and where do I go next?”</b></p>
           <p><b>HTML</b> builds the structure and content; <b>CSS</b> controls colour, spacing, layout and appearance.</p>`,
          fig(layout, 'Semantic layout of a typical page'),
          tbl(['Element', 'Meaning'], [[html('<header>'), 'title / banner at the top'], [html('<nav>'), 'block of navigation links (menu)'], [html('<main>'), 'the main content of this page'], [html('<section>'), 'a part of the page about one topic'], [html('<article>'), 'a complete, self-contained item (news post, card)'], [html('<aside>'), 'extra information on the side'], [html('<footer>'), 'information at the bottom: contacts, copyright']]),
          { check: { id: 'w2c1', t: 'match', q: 'Match the element to its role.', o: [['&lt;nav&gt;', 'menu of links'], ['&lt;footer&gt;', 'contacts and copyright at the bottom'], ['&lt;main&gt;', 'main content of the page'], ['&lt;aside&gt;', 'extra side information']] } },
          `<h3>Navigation with links</h3>${tbl(['Link', 'Where it goes'], [
            [html('<a href="projects.html">Projects</a>'), 'to another page in the same folder'],
            [html('<a href="#contact">Contact</a>'), 'jumps to <code>' + html('<section id="contact">') + '</code> on the same page'],
            [html('<a href="index.html#contact">'), 'to the section with id="contact" on another page'],
            [html('<a href="https://nis.edu.kz">'), 'to an external site (full URL)'],
          ])}<p>Rules: the text after <code>#</code> must match the <code>id</code> <b>exactly</b> (<code>#contacts</code> will not find <code>id="contact"</code>); an id must be unique on the page.</p>
           <p><b>Link or button?</b> <code>${html('<a href>')}</code> takes the user to a destination; <code>${html('<button>')}</code> performs an action (submit a form, calculate). Making a link look like a button does not change what it does.</p>`,
          meme('href="#contacts"', '🔗➡️❓ id="contact"', 'One extra letter. Link broken.', 'ids must match exactly'),
          { check: { id: 'w2c2', t: 'mcq', q: 'Which link jumps to <code>&lt;section id="faq"&gt;</code> on the same page?', o: ['&lt;a href="faq.html"&gt;', '&lt;a href="#faq"&gt;', '&lt;a id="faq"&gt;', '&lt;a href=".faq"&gt;'], a: 1 } },
          `<h3>Design principles</h3><ul>
           <li><b>Simplicity</b> – clear headings, readable text, enough space between blocks.</li>
           <li><b>Consistency</b> – the same menu, colours and stylesheet on every page; the user never gets lost.</li>
           <li><b>Contrast and colour</b> – e.g. a dark header with a light background; text must be easy to read.</li>
           <li><b>Show where the user is</b> – highlight the current page in the menu (<code>aria-current="page"</code>).</li>
           <li><b>Responsiveness</b> – the menu wraps on narrow screens (<code>display:flex; flex-wrap:wrap</code>); test by narrowing the window.</li>
           <li><b>Accessibility</b> – alt texts, visible keyboard focus, navigation by Tab and Enter.</li></ul>`,
          { check: { id: 'w2c3', t: 'tf', q: 'Every page of a website should share the same menu and stylesheet.', a: true, why: 'Consistency helps users find their way and makes the site easier to maintain.' } },
        ],
        practice: [
          { id: 'w2p1', t: 'fill', q: 'Complete the link to the page about.html: &lt;a ____="about.html"&gt;About&lt;/a&gt;', a: ['href'] },
          { id: 'w2p2', t: 'mcq', q: 'Which CSS makes a menu vertical?', o: ['flex-direction: column', 'flex-wrap: wrap', 'text-align: center', 'color: navy'], a: 0 },
          { id: 'w2p3', t: 'mcq', q: 'A user should press something to calculate the price. Use…', o: ['&lt;a href&gt;', '&lt;button&gt;', '&lt;nav&gt;', '&lt;footer&gt;'], a: 1 },
          { id: 'w2p4', t: 'multi', q: 'Which features make a website user-friendly?', o: ['effective, consistent navigation', 'readable text with good contrast', 'a different menu on every page', 'shows the current page', 'tiny grey text on a grey background'], a: [0, 1, 3] },
          { id: 'w2p5', t: 'tf', q: 'Two elements on the same page may have the same id.', a: false },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q4(b)', marks: 2, html: '<p>A clinic is creating a website for patients. Describe the essential characteristics of a user-friendly website.</p>', ms: 'Effective navigation / good error handling / be intuitive, easy to use, predictable / be able to communicate with the user / provide the ability to personalise / be tolerant of user errors / speak the user’s language / give soft hints (any two).' },
        ],
        homework: {
          marks: 10, minWords: 120,
          rubric: ['Two pages with header, nav, main and footer (3)', 'Working links between pages and a jump link to a section with a matching id (3)', 'Shared CSS file: colours, spacing, menu with flex (2)', 'Short explanation of three design principles you applied (2)'],
          variants: [
            '<b>Two-page site for a school club</b> (Home and Projects). Write the HTML of both pages and one shared CSS file: a header, a menu that links the pages, a “Contact” jump link to a section on the Home page, and the current page highlighted. Explain three design principles you used.',
            '<b>Two-page site for a café</b> (Home and Menu). Write the HTML of both pages and one shared CSS file: a header, a menu that links the pages, an “Opening hours” jump link to a section on the Home page, and the current page highlighted. Explain three design principles you used.',
            '<b>Two-page portfolio</b> (About me and My works). Write the HTML of both pages and one shared CSS file: a header, a menu that links the pages, a “Contacts” jump link to a section on the About page, and the current page highlighted. Explain three design principles you used.',
          ],
        },
      },

      /* ======================= 3. Forms ======================= */
      {
        id: 'w3', short: 'Forms', title: 'HTML forms for data entry',
        objectives: ['create HTML forms for data entry (11.5.3.4)'],
        source: [['bzfar: HTML forms', BZ + 'algorithms_programming/programming_languages/html_forms/42-1-0-297']],
        theory: [
          `<h3>Why forms?</h3><p>A <b>form</b> collects data from the user – registration, login, search, orders, tests – and sends it to a program on the server for processing (for example a PHP script that saves it to a database). Forms let a web application get input, just like a paper form.</p>
           ${code(`<form action="register.php" method="POST">
  ... controls ...
  <input type="submit" value="Send">
</form>`)}<ul><li><b>action</b> – the file (script) that receives the data.</li>
           <li><b>method</b> – how data is sent: <b>GET</b> adds it to the URL (<code>?name=Ali&amp;age=16</code>) – good for searches, never for passwords; <b>POST</b> sends it inside the request – for logins, registrations, personal data.</li></ul>`,
          { check: { id: 'w3c1', t: 'mcq', q: 'A login form sends a password. Which method should it use?', o: ['GET', 'POST', 'HREF', 'SRC'], a: 1, hints: ['With GET the data is visible in the address bar.'] } },
          `<h3>Input types and other controls</h3>${tbl(['Code', 'Control'], [
            [html('<input type="text">'), 'one line of text (a name)'],
            [html('<input type="password">'), 'hidden characters'],
            [html('<input type="email">'), 'email – the browser checks the format'],
            [html('<input type="number" min="14" max="18">'), 'number with limits'],
            [html('<input type="date">'), 'date picker'],
            [html('<input type="radio" name="grade" value="11">'), '<b>one</b> choice from a group'],
            [html('<input type="checkbox" name="interest" value="AI">'), '<b>several</b> independent choices'],
            [html('<select name="day"><option value="mon">Monday</option></select>'), 'drop-down list'],
            [html('<textarea name="reason" rows="4"></textarea>'), 'multi-line text'],
            [html('<input type="submit" value="Go">') + ' or ' + html('<button>Go</button>'), 'sends the form'],
          ])}`,
          meme2('Choose your fighter', ['🔘 radio', '“Pick ONE.”'], ['☑️ checkbox', '“Pick as many as you like.”'], 'Radios in one group must share the same name'),
          `<h3>Important attributes</h3><ul>
           <li><b>name</b> – identifies the value when the form is sent. Without a name the value is not sent properly. All radio buttons of one group must have the <b>same name</b>, otherwise the user can select all of them.</li>
           <li><b>value</b> – the value sent for a radio, checkbox or option.</li>
           <li><b>id</b> + <code>${html('<label for="…">')}</code> – connect a label to its control; <code>for</code> must equal the <code>id</code>.</li>
           <li><b>placeholder</b> – grey hint inside an empty field (does not replace a label).</li>
           <li><b>required</b> – the form cannot be sent while this field is empty.</li></ul>
           ${code(`<label for="email">School email:</label>
<input type="email" id="email" name="email" required placeholder="name@nis.edu.kz">`)}`,
          { check: { id: 'w3c2', t: 'multi', q: 'A group of radio buttons lets the user select all options at once. What is wrong?', o: ['the radios have different name values', 'they use type="checkbox" instead of type="radio"', 'they have labels', 'the form uses POST'], a: [0, 1] } },
          { check: { id: 'w3c3', t: 'match', q: 'Choose the best control.', o: [['Exactly one year group', 'radio buttons'], ['Several interests', 'checkboxes'], ['A long comment', 'textarea'], ['One day from a list of 7', 'select with options']] } },
        ],
        practice: [
          { id: 'w3p1', t: 'fill', q: 'Complete: &lt;input type="______" name="mail"&gt; for an email address.', a: ['email'] },
          { id: 'w3p2', t: 'mcq', q: 'Which attribute identifies the submitted data on the server?', o: ['id', 'name', 'placeholder', 'class'], a: 1 },
          { id: 'w3p3', t: 'fill', q: 'Write the attribute that makes a field compulsory.', a: ['required'] },
          { id: 'w3p4', t: 'tf', q: 'The for attribute of a label must match the id of its input.', a: true },
          { id: 'w3p5', t: 'mcq', q: 'Give one argument for using HTML forms in web applications (exam 2024).', o: ['to collect user input for processing', 'to make text bold', 'to draw a table', 'to change the font'], a: 0 },
          { id: 'w3p6', t: 'fill', q: 'Complete the tag so data is sent with GET: &lt;form action="calc.php" ______="GET"&gt;', a: ['method'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 3, 2023, Q5(a)', marks: 3, html: `<p>The registration form for a Quest game is shown in the figure. Complete the fragment of the HTML code (lines 10, 13 and 16).</p>${code(`<h2>Quest game</h2>
<h3>Registration form</h3>
<form method='POST'>
<label for="player">Full name:</label>
<input type="text" name="player"><br>
<h4>1. Choose the difficulty level of the game</h4>
<…… type="……" name="……" value="high">     <!-- line 10 -->
<label for="high">High</label><br>
<…… type="……" name="……" value="medium">   <!-- line 13 -->
<label for="medium">Medium</label><br>
<…… type="……" name="……" value="low">      <!-- line 16 -->
<label for="low">Low</label><br>
<h4>2. Choose a number of persons: <select name="person">
<option value="1">1</option> … <option value="4">4</option>
</select></h4>
<input type="submit" value="Submit">
</form>`)}`, img: '/img/form-quest-2023.png', ms: '<code>&lt;input</code> for each element (1); <code>type="radio"</code> for each element (1); <code>name="any_name"</code> – the same name for each element (1).' },
          { id: 2, src: 'Paper 3, 2024, Q5(a)–(d)', marks: 7, html: `<p>A calculator prototype (Fig. 1) has block A – radio buttons for the type of clothes (coats, boots, jackets) – and block B – text fields for price and quantity.</p>${code(`<  (1)  name="clothes"  (2)  >
<label for="coats">coats</label></br>
<  (1)  name="clothes"  (2)  >
<label for="boots">boots</label></br>
<  (1)  name="clothes"  (2)  >
<label for="jackets">jackets</label></br>`)}<p>(a) State what should be written in the gaps (1) and (2). [2]<br>(b) Write the code to create block B (price and quantity fields). [2]<br>(c) Write the attributes for the tag &lt;form&gt; to send data from the form using the GET method. [2]<br>(d) Give one argument for using HTML forms in web applications. [1]</p>`, img: '/img/proto-calculator-2024.png', ms: '(a) (1) input type="radio" (1); (2) value="…" property (1). (b) Use &lt;input type="text"&gt; (1); use properties name and placeholder (1). (c) &lt;form action="file_name" (1) method="GET"&gt; (1). (d) To get data for processing / to collect user input / to mimic database or paper forms (max 1).' },
          { id: 3, src: 'Paper 3, 2025, Q7(a)', marks: 4, html: `<p>The picture illustrates an interface of an encryption and decryption web application. Complete the HTML code for creating the interface.</p>${code(`<h1>Caesar Cipher Encryption and Decryption</h1>
<form method="post">
<label for="message">Enter message:</label><br>
………………………………<br>
<label>Select operation:</label><br>
<input type="……" name="……" value="encrypt">
<label for="encrypt">Encrypt</label><br>
<input type="……" name="……" value="decrypt">
<label for="decrypt">Decrypt</label><br>
………………………………<br>
<label for="result">Result:</label><br>
<input type="text" id="result"><br>
</form>`)}`, img: '/img/form-caesar-2025.png', ms: '&lt;input type="text"&gt; (1); type="radio" for both (1); the same name for both radios, e.g. name="operation" (1); &lt;button&gt;Go&lt;/button&gt; OR &lt;input type="submit" value="Go"&gt; OR &lt;input type="button" value="Go"&gt; (1).' },
        ],
        homework: {
          marks: 10, minWords: 100,
          rubric: ['Form with action and a justified method (GET/POST) (2)', 'At least six different controls, each with name; radios share one name (4)', 'Labels connected with for/id; required and placeholder used sensibly (2)', 'Explains why each control type was chosen (2)'],
          variants: [
            '<b>Olympiad registration.</b> Write an HTML form: full name, school email, grade (radio 9/10/11/12), subjects (checkboxes), date of birth, city (select), a short motivation (textarea) and a submit button. Choose GET or POST and explain why, and explain why each control type was chosen.',
            '<b>Pizza order.</b> Write an HTML form: name, phone, size (radio S/M/L), extra toppings (checkboxes), number of pizzas (number 1–10), delivery time (select), comment (textarea) and a submit button. Choose GET or POST and explain why, and explain why each control type was chosen.',
            '<b>Library card application.</b> Write an HTML form: name, email, password, reader type (radio student/teacher), favourite genres (checkboxes), date, preferred branch (select), notes (textarea) and a submit button. Choose GET or POST and explain why, and explain why each control type was chosen.',
          ],
        },
      },

      /* ======================= 4. CSS ======================= */
      {
        id: 'w4', short: 'CSS', title: 'CSS: inline, internal and external styles',
        objectives: ['compare the types of CSS implementation (11.5.3.5)', 'use CSS when designing a website (11.5.3.6)'],
        source: [['bzfar: CSS in web design', BZ + 'algorithms_programming/programming_languages/css_in_web_design/42-1-0-298']],
        theory: [
          `<h3>What is CSS?</h3><p><b>CSS</b> (Cascading Style Sheets) controls the <b>presentation</b> of a page – colour, fonts, size, spacing, layout. HTML says <i>what</i> is on the page; CSS says <i>how it looks</i>.</p>
           <p>A CSS <b>rule</b> = <b>selector</b> + declarations of <b>property: value;</b></p>${code(`h1 {                    /* selector  */
  color: navy;          /* property: value; */
  font-size: 32px;
  text-align: center;
}`)}`,
          { check: { id: 'w4c1', t: 'match', q: 'In <code>p { color: red; }</code> identify the parts.', o: [['p', 'selector'], ['color', 'property'], ['red', 'value']] } },
          `<h3>Three ways to add CSS</h3>${tbl(['Type', 'Where', 'Example', 'Use'], [
            ['<b>Inline</b>', 'the <code>style</code> attribute of one element', html('<h3 style="text-align: center">'), 'one exceptional element; low reuse, hard to maintain'],
            ['<b>Internal</b>', 'a <code>' + html('<style>') + '</code> element in the <code>' + html('<head>') + '</code>', html('<style> h1 { color: red; } </style>'), 'one page or a prototype'],
            ['<b>External</b>', 'a separate .css file linked in the head', html('<link rel="stylesheet" href="style.css">'), 'many pages – best for a whole website'],
          ])}<p><b>Advantages of external CSS:</b> one file can be applied to many pages; you change the look of the entire site by changing one file; HTML and CSS are kept separate, so errors are less likely and pages load faster (the file is cached).</p>`,
          meme('Changing the colour on 25 pages', '😩 inline × 25', '😎 external: one line in style.css', ''),
          { check: { id: 'w4c2', t: 'mcq', q: 'A school site has 25 pages with the same design. Which CSS type is best?', o: ['inline', 'internal', 'external', 'no CSS'], a: 2 } },
          `<h3>Selectors</h3>${tbl(['Selector', 'Targets'], [['<code>p { }</code>', 'all &lt;p&gt; elements'], ['<code>.card { }</code>', 'all elements with <code>class="card"</code> – reusable'], ['<code>#header { }</code>', 'the one element with <code>id="header"</code> – unique']])}
           <p><b>Cascade:</b> if several rules match, the more <b>specific</b> selector wins (id &gt; class &gt; element); if equal, the rule written <b>later</b> wins.</p>
           <h3>Common properties and the box model</h3><p><code>color</code>, <code>background-color</code>, <code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>text-align</code>, <code>text-decoration</code> (underline), <code>width</code>, <code>max-width</code>, <code>border</code>, <code>border-radius</code>, <code>padding</code>, <code>margin</code>.</p>`,
          fig(boxModel, 'Box model: content → padding → border → margin'),
          { check: { id: 'w4c3', t: 'mcq', q: 'Space INSIDE the border, between the border and the content, is…', o: ['margin', 'padding', 'outline', 'width'], a: 1 } },
        ],
        practice: [
          { id: 'w4p1', t: 'fill', q: 'Which selector targets every element with class="card"?', a: ['.card'] },
          { id: 'w4p2', t: 'fill', q: 'Write the CSS property that underlines text (property name only).', a: ['text-decoration'] },
          { id: 'w4p3', t: 'mcq', q: 'Find the correct rule.', o: ['.warning { colour: red; }', '.warning { color = red; }', '.warning { color: red; }', 'warning: { color red }'], a: 2 },
          { id: 'w4p4', t: 'match', q: 'Match the code to the CSS type.', o: [['&lt;p style="color: blue"&gt;', 'inline'], ['&lt;style&gt; p { color: blue; } &lt;/style&gt;', 'internal'], ['&lt;link rel="stylesheet" href="site.css"&gt;', 'external']] },
          { id: 'w4p5', t: 'tf', q: 'An id selector starts with a dot.', a: false, why: 'An id selector starts with # ; a class selector starts with a dot.' },
          { id: 'w4p6', t: 'fill', q: 'Write a rule that makes every h2 green: h2 { ______ }', a: ['color:green', 'color:green;', 're:^color\\s*:\\s*green\\s*;?$'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2022, Q4(b)', marks: 3, html: `<p>Look at the HTML code from the previous topic (NIS page):</p>${code('<h3 style="text-align: center">Nazarbayev Intellectual schools</h3>')}<p>(i) State two advantages of using external CSS over using internal CSS. [2]<br>(ii) Write down the inline CSS from the HTML code. [1]</p>`, ms: '(i) Can be applied to several webpages / can change the look of an entire website by changing just one file / CSS and HTML are separate, so the possibility of error is minimised (max 2). (ii) style="text-align: center" (1).' },
          { id: 2, src: 'Paper 3, 2025, Q7(b)', marks: 4, html: `<p>For the Caesar Cipher page:</p>${code(`<head>
<style>
   ……………………
</style>
</head>`)}<p>(i) Create a CSS rule for changing the colour of the heading text (h1) to red and underlining it. [3]<br>(ii) Identify the type of CSS in (i). [1]</p>`, ms: '(i) h1 { (1) color: red; (1) text-decoration: underline; (1) } – accept with “{ }”. (ii) Internal CSS (1).' },
          { id: 3, src: 'Paper 2, 2022, Q4(c)', marks: 2, html: '<p>State two reasons for using script languages in website development.</p>', ms: 'Allow to create interactive / visualisation interfaces / allow to create dynamic websites / allow to create new applications in web browsers / allow connection to a database / possible to realise data validation or verification (max 2).' },
        ],
        homework: {
          marks: 10, minWords: 120,
          rubric: ['External stylesheet with element, class and id selectors (3)', 'Box model used: padding, border, margin, width (2)', 'Example of inline and internal CSS and when each is appropriate (2)', 'Compares the three types and justifies external CSS for a website (3)'],
          variants: [
            '<b>Style a news page.</b> Write an external stylesheet for a school news page: body font and background, a .news-card class (padding, border, border-radius, margin), an #top-header id, and a hover colour for links. Add one example of inline and one of internal CSS and explain when each is appropriate. Compare the three types.',
            '<b>Style a product catalogue.</b> Write an external stylesheet: body font and background, a .product class (padding, border, margin, max-width), an #cart id, and .price in bold red. Add one example of inline and one of internal CSS and explain when each is appropriate. Compare the three types.',
            '<b>Style a timetable page.</b> Write an external stylesheet: body font and background, table borders and cell padding, a .today class for the current day, an #page-title id. Add one example of inline and one of internal CSS and explain when each is appropriate. Compare the three types.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.1B ======================= */
    test: {
      id: 't1b', title: 'Unit test 11.1B: Web design', minutes: 40,
      questions: [
        { id: 't1b01', t: 'mcq', q: 'HTML is…', o: ['a programming language with loops', 'a markup language that describes the structure of a page', 'a database', 'a translator'], a: 1 },
        { id: 't1b02', t: 'mcq', q: 'Visible content of a page is placed in…', o: ['&lt;head&gt;', '&lt;body&gt;', '&lt;title&gt;', '&lt;style&gt;'], a: 1 },
        { id: 't1b03', t: 'match', q: 'Match the tag.', o: [['&lt;ul&gt;', 'bulleted list'], ['&lt;ol&gt;', 'numbered list'], ['&lt;img&gt;', 'picture'], ['&lt;a&gt;', 'link']] },
        { id: 't1b04', t: 'tf', q: '<code>&lt;b&gt;&lt;i&gt;Hi&lt;/i&gt;&lt;/b&gt;</code> is correctly nested.', a: true },
        { id: 't1b05', t: 'fill', q: 'Which attribute of &lt;a&gt; holds the destination?', a: ['href'] },
        { id: 't1b06', t: 'mcq', q: 'Which link jumps to &lt;section id="news"&gt; on the same page?', o: ['&lt;a href="#news"&gt;', '&lt;a href="news"&gt;', '&lt;a href=".news"&gt;', '&lt;a name="news"&gt;'], a: 0 },
        { id: 't1b07', t: 'match', q: 'Match the semantic element.', o: [['&lt;nav&gt;', 'navigation links'], ['&lt;header&gt;', 'banner / title'], ['&lt;footer&gt;', 'bottom information']] },
        { id: 't1b08', t: 'mcq', q: 'Which form method shows data in the URL?', o: ['POST', 'GET', 'PUT', 'SEND'], a: 1 },
        { id: 't1b09', t: 'mcq', q: 'Control for choosing exactly one answer:', o: ['checkbox', 'radio', 'textarea', 'password'], a: 1 },
        { id: 't1b10', t: 'tf', q: 'Radio buttons of one group must share the same name.', a: true },
        { id: 't1b11', t: 'fill', q: 'Input type that hides typed characters: type="______"', a: ['password'] },
        { id: 't1b12', t: 'multi', q: 'Which are reasons to use HTML forms?', o: ['to collect user input', 'to get data for processing', 'to mimic paper forms', 'to change the font of headings'], a: [0, 1, 2] },
        { id: 't1b13', t: 'mcq', q: 'The attribute that connects a label to an input is…', o: ['for (matching the input’s id)', 'href', 'src', 'value'], a: 0 },
        { id: 't1b14', t: 'match', q: 'Match the CSS type.', o: [['style attribute', 'inline'], ['&lt;style&gt; in head', 'internal'], ['.css file + &lt;link&gt;', 'external']] },
        { id: 't1b15', t: 'multi', q: 'Advantages of external CSS:', o: ['applied to several pages', 'change the whole site by editing one file', 'HTML and CSS are separate', 'works only for one element'], a: [0, 1, 2] },
        { id: 't1b16', t: 'mcq', q: 'Selector for id="menu":', o: ['.menu', '#menu', 'menu', '*menu'], a: 1 },
        { id: 't1b17', t: 'mcq', q: 'Space OUTSIDE the border is…', o: ['padding', 'margin', 'content', 'font'], a: 1 },
        { id: 't1b18', t: 'fill', q: 'CSS property that changes text colour (name only):', a: ['color'] },
        { id: 't1b19', t: 'order', q: 'Order the box model from the inside out.', o: ['content', 'padding', 'border', 'margin'] },
        { id: 't1b20', t: 'tf', q: 'If an element matches a class rule and an element rule, the class rule wins.', a: true },
      ],
      written: [
        { html: '<p>Write the HTML code of a form “Join the robotics club”: full name (required), grade (radio buttons 9, 10, 11), interests (two checkboxes), and a submit button. Use labels and a suitable method.</p>', marks: 6, min: 25, ms: 'form tag with method POST (or GET justified) and action (1); text input with name and required (1); three radios of type radio (1) with the same name and different values (1); two checkboxes with names/values (1); submit button (1). Labels with for/id accepted as good practice.' },
        { html: '<p>Write an internal CSS rule that makes all h1 headings blue, centred and underlined. Then explain why a website with many pages should use external CSS instead.</p>', marks: 4, min: 30, ms: 'h1 { color: blue; text-align: center; text-decoration: underline; } inside &lt;style&gt; in head (2). External: applied to many pages / change the whole site in one file / HTML and CSS separate, fewer errors (2).' },
      ],
    },
  });
})();
