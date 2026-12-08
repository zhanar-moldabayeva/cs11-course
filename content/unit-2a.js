/* Unit 11.2A Information systems – content.
   Theory is written for this course, based on the bzfar.org Grade 11 (NIS Programme 2.0) lessons linked in each topic.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const BZ = 'https://www.bzfar.org/publ/';
  const TR = 'https://sql-trainer-omega.vercel.app';
  const tbl = (head, rows, pk = []) => `<table><tr>${head.map((h, i) => `<th class="${pk.includes(i) ? 'pk' : ''}">${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${pk.includes(i) ? 'pk' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  const img = (src, cap) => `<figure class="fig"><img src="${src}" alt="${cap}"><figcaption>${cap}</figcaption></figure>`;

  // ---------- shared exam tables ----------
  const publishers = tbl(['pub_ID', 'pub_name', 'address', 'city'], [['101', 'Mektep', 'Abai street, 143', 'Almaty'], ['102', 'Almatykitap', 'Zhambyl street, 111', 'Almaty'], ['103', 'Astana-kitap', 'Kravtsov street, 6/1', 'Nur-Sultan'], ['105', 'NIS', 'Ben Talal street, 21/1', 'Nur-Sultan'], ['107', 'Ernur-Press', 'Alimkulova street, 22', 'Shymkent']]);
  const titles = tbl(['title_ID', 'title', 'category', 'pub_ID', 'price'], [['2001', 'Algebra 10', 'School subject', '101', '2800,00 ₸'], ['2004', 'Informatika 11', 'School subject', '102', '1938,00 ₸'], ['2005', 'Informatika 11', 'School subject', '103', '2021,00 ₸'], ['…', '…', '…', '…', '…'], ['2009', 'English-Kazakh dictionary', 'Dictionaries', '101', '1008,00 ₸']]);
  const booksDB = `<p>Database <b>Books</b> stores two tables.</p><p><b>Publishers</b></p>${publishers}<p><b>Titles</b></p>${titles}`;
  const studentDB = `<p>An information system of a school has a relational database STUDENT_DB with three tables:</p><p><code>student_tbl(<u>StudentID</u>, FirstName, SecondName, Grade, DateofBirth)</code><br><code>course_tbl(<u>StudentID</u>, <u>CourseID</u>, Classroom)</code><br><code>courseteacher_tbl(<u>CourseID</u>, CourseName, TeacherName)</code></p>${tbl(['StudentID', 'FirstName', 'SecondName', 'Grade', 'DateofBirth'], [['001', 'Sarsen', 'Dostayev', '10', '23/10/2007'], ['002', 'Aiman', 'Armanova', '9', '10/05/2008'], ['003', 'Polina', 'Sergeyeva', '10', '04/03/2007']])}`;
  const supplyDB = `<p>The product supply management system uses 3 tables.</p><p><b>Products</b></p>${tbl(['Product_code', 'Title', 'Amount', 'Price_tg', 'Domestic_producer'], [['AS123', 'Pencil', '925', '58', '☐'], ['AW018', 'School ruler', '630', '990', '☑'], ['DR785', 'Eraser', '760', '194', '☐']])}<p><b>Stores</b></p>${tbl(['Store_code', 'Title', 'Address', 'Phone_number'], [['88', 'Schoolchild', '75 Independence Street', '+77774568975'], ['112', 'White collar', '45B Kerey Khan Street', '+77054569871'], ['152', 'World Atlas', '63 Bokeikhan Street', '+77786321248']])}<p><b>Deliveries</b></p>${tbl(['Store_code', 'Product_code', 'Delivery_date', 'Product_count'], [['88', 'AS123', '22.06.2025', '55'], ['112', 'AW018', '10.05.2025', '50'], ['152', 'DR785', '7.07.2025', '45'], ['88', 'DR785', '23.05.2025', '15'], ['88', 'AW018', '22.06.2025', '20']])}`;
  const moviesTbl = tbl(['MovieID', 'Title', 'Year', 'Genre', 'Duration', 'Country'], [['1', 'The Green Mile', '1999', 'crime', '189', 'USA, Louisiana'], ['2', 'The nomad', '2005', 'drama', '112', 'Kazakhstan, Kapshagay'], ['3', 'Interstellar', '2014', 'fantasy', '169', 'USA, Los-Angeles'], ['4', '1+1', '2011', 'comedy', '112', 'France, Paris'], ['5', 'The lord of the rings', '2003', 'fantasy', '178', 'New Zealand, Waikato']]);
  const cafe = `<p>A database for a small café contains 4 tables:</p><p><code>Dishes (DishID, DishName, Price)</code><br><code>Bills (BillID, TableNumber, Date, Time)</code><br><code>Orders (BillID, DishID, Quantity)</code><br><code>Tables (TableNumber, PeopleNumber)</code></p>`;

  const anatomy = `<svg viewBox="0 0 620 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13"><rect x="20" y="40" width="460" height="150" fill="#fff" stroke="#111417"/><rect x="20" y="40" width="460" height="30" fill="#eef1f3" stroke="#111417"/>
  ${['StudentID', 'Name', 'Grade', 'City'].map((h, i) => `<text x="${35 + i * 115}" y="60" font-weight="600" ${i === 0 ? 'text-decoration="underline"' : ''}>${h}</text>`).join('')}
  ${[['7', 'Aruzhan', '11', 'Astana'], ['8', 'Dias', '11', 'Almaty'], ['9', 'Mira', '10', 'Astana']].map((r, j) => r.map((c, i) => `<text x="${35 + i * 115}" y="${95 + j * 32}">${c}</text>`).join('') + `<line x1="20" x2="480" y1="${70 + (j + 1) * 32}" y2="${70 + (j + 1) * 32}" stroke="#c3cad0"/>`).join('')}
  ${[1, 2, 3].map((i) => `<line x1="${20 + i * 115}" x2="${20 + i * 115}" y1="40" y2="190" stroke="#c3cad0"/>`).join('')}
  <rect x="20" y="106" width="460" height="32" fill="none" stroke="#e8251a" stroke-width="3"/><text x="492" y="127" fill="#e8251a" font-weight="600">record (row)</text>
  <rect x="250" y="40" width="115" height="150" fill="none" stroke="#18794e" stroke-width="3"/><text x="255" y="210" fill="#18794e" font-weight="600">field (column)</text>
  <text x="20" y="28" font-weight="600">Table: Students</text><text x="135" y="28" fill="#5a636b">← one entity type</text>
  <path d="M60 210 L45 192" stroke="#111417"/><text x="20" y="225">primary key (underlined)</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 2', units: [] };
  window.COURSE.units.push({
    id: '2a', code: '11.2A', term: 'Term 2', title: 'Information systems',
    topics: [
      /* ======================= 1. Relational databases & keys ======================= */
      {
        id: 'a1', short: 'DB & keys', title: 'Relational databases and keys',
        objectives: ['explain the terms relational database, table, entity, attribute, record, primary key, index', 'explain the difference between primary, composite and foreign keys (11.4.1.3)'],
        source: [['bzfar: Relational databases', BZ + 'database/relational_databases/relational_databases/45-1-0-63'], ['bzfar: Primary key, composite key', BZ + 'database/relational_databases/primary_key_composite_key/45-1-0-78']],
        theory: [
          `<h3>What is a relational database?</h3><p>A <b>database</b> is an organised collection of data that a computer can search and update quickly. A <b>relational database</b> keeps the data in <b>tables</b>, and the tables are <b>linked</b> to each other through matching values. Because of these links you can ask questions that combine data from several tables – for example, “which students borrowed books by this author?” – without storing the same facts again and again.</p>
           <p>The program that creates, stores and protects the database is a <b>DBMS</b> (database management system), for example MySQL. At school we use <b>phpMyAdmin</b> (part of XAMPP) to manage MySQL databases through a browser.</p>
           <p>Everyday examples: the school e-journal, a library catalogue, an online shop, an airline booking system, a bank’s customer accounts.</p>`,
          fig(anatomy, 'The parts of a table'),
          `<h3>The parts of a table</h3><ul>
           <li><b>Entity</b> – a thing or person we store data about (a student, a book, an order). One table holds one type of entity.</li>
           <li><b>Table</b> – all records about one entity type, arranged in rows and columns.</li>
           <li><b>Field (attribute)</b> – one column; one piece of data about the entity, e.g. <i>Name</i> or <i>DateOfBirth</i>. Every field has a data type.</li>
           <li><b>Record (tuple)</b> – one row; all the data about one entity, e.g. one student.</li>
           <li><b>Index</b> – a sorted list of key values that the DBMS uses to find and sort records fast, like the index at the back of a book.</li></ul>`,
          { check: { id: 'a1c1', t: 'match', q: 'Match each term to its meaning.', o: [['Record', 'one row – all data about one entity'], ['Field', 'one column – one attribute'], ['Table', 'all records about one entity type'], ['Index', 'helps the DBMS find and sort records quickly']], hints: ['A row goes across, a column goes down.'] } },
          `<h3>Primary key</h3><p>A <b>primary key</b> is a field whose value is <b>unique for every record</b>, so it identifies exactly one row. Rules:</p><ul><li>it must be unique – no two records can share it;</li><li>it can never be empty (NULL) – a new record must get a value;</li><li>it should almost never change.</li></ul>
           <p>Names, dates of birth and towns are bad keys – two students can both be called Dias Bekov, and twins share a birthday. That is why systems add an artificial key such as <i>StudentID</i>.</p>
           <p>Notation: <code>Student(<u>StudentID</u>, Name, Grade, City)</code> – the key is written first and underlined.</p>`,
          meme('When two students are both called “Dias Bekov”', '😱🧑‍🎓🧑‍🎓', 'That is why we use StudentID', 'Name is NOT a primary key'),
          { check: { id: 'a1c2', t: 'mcq', q: 'Which field is the best primary key for a <b>Book</b> table?', o: ['Title', 'Author', 'ISBN', 'Year'], a: 2, hints: ['Which value can never repeat for two different books?'], why: 'Every published book has its own ISBN; titles and authors can repeat.' } },
          `<h3>Composite key</h3><p>Sometimes no single field is unique, but a <b>combination of two or more fields</b> is. Such a key is a <b>composite key</b>.</p>
           <p>Example: house numbers repeat (many streets have house 5) and postcodes repeat (many houses share one postcode), but <i>Number + Postcode</i> together point to exactly one house: <code>House(<u>Number</u>, Road, Colour, <u>Postcode</u>)</code>.</p>
           <p>Composite keys are typical for <b>link tables</b>, e.g. <code>Results(<u>StudentID</u>, <u>ExamID</u>, Mark)</code> – one student takes many exams, one exam is taken by many students, but each student has one mark per exam.</p>`,
          `<h3>Foreign key</h3><p>A <b>foreign key</b> is a field in one table that refers to the <b>primary key of another table</b>. It creates the link (relationship) between the tables.</p>
           ${tbl(['ClassID', 'ClassName', 'Teacher'], [['1', '11C', 'Moldabayeva'], ['2', '11H', 'Smagulova']], [0])}
           ${tbl(['StudentID', 'Name', 'ClassID'], [['7', 'Aruzhan', '1'], ['8', 'Dias', '2'], ['9', 'Mira', '1']], [0])}
           <p><i>ClassID</i> is the primary key of <b>Class</b> and a foreign key in <b>Student</b>. The DBMS can check <b>referential integrity</b>: a student cannot be put in class 5 if class 5 does not exist.</p>`,
          `<div class="key"><b>Remember.</b> Primary key = identifies a record in <i>its own</i> table. Composite key = a primary key made of several fields. Foreign key = a copy of <i>another</i> table’s primary key that links the two tables.</div>`,
          { check: { id: 'a1c3', t: 'mcq', q: 'In <code>Results(<u>StudentID</u>, <u>ExamID</u>, Mark)</code> the key is…', o: ['a simple primary key', 'a composite primary key', 'a foreign key only', 'an index only'], a: 1, why: 'Two fields together form the primary key, so it is composite (and each part is also a foreign key).' } },
        ],
        practice: [
          { id: 'a1p1', t: 'tf', q: 'A primary key value may be left empty if the user does not know it yet.', a: false, hints: ['Think about the rule NOT NULL.'], why: 'A primary key must always have a value.' },
          { id: 'a1p2', t: 'mcq', q: 'A table <code>Lesson(<u>Class</u>, <u>Day</u>, <u>Period</u>, Subject, Room)</code>. Why is the key made of three fields?', o: ['Because Subject repeats', 'Because only Class + Day + Period together identify one lesson', 'Because Room is a foreign key', 'Because a table must always have three keys'], a: 1, hints: ['Can one class have two lessons on the same day and period?'] },
          { id: 'a1p3', t: 'fill', q: 'The field <i>AuthorID</i> appears in the table <b>Book</b> and links to the table <b>Author</b>. In the table Book, AuthorID is a ________ key.', a: ['foreign', 'foreign key'], hints: ['It refers to the primary key of another table.'] },
          { id: 'a1p4', t: 'multi', q: 'Which fields are <b>not</b> suitable as a primary key in a <b>Citizen</b> table?', o: ['Surname', 'Date of birth', 'IIN (individual identification number)', 'Home town'], a: [0, 1, 3], hints: ['Only one of them is guaranteed to be different for every citizen.'], why: 'Only the IIN is unique; the others can repeat.' },
          { id: 'a1p5', t: 'match', q: 'Match the table to the most suitable key.', o: [['Car(…)', 'Registration number'], ['Phone(…)', 'IMEI'], ['Booking(…)', 'FlightNo + SeatNo + Date'], ['Pupil(…)', 'PupilID']], hints: ['One of them needs a composite key.'] },
          { id: 'a1p6', t: 'tf', q: 'Referential integrity means that every foreign key value must exist as a primary key value in the related table.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2024, Q3(a)', marks: 2, html: `${studentDB}<p>Define the terms: (i) <b>record</b>; (ii) <b>table</b>.</p>`, ms: 'A record is a collection of related fields (1). A table is a collection of related records (1).' },
          { id: 2, src: 'Paper 2, 2024, Q3(c)', marks: 2, html: '<p>For the database STUDENT_DB above, state the difference between simple and composite primary keys.</p>', ms: 'Simple primary keys use a single field… (1) …composite primary keys use multiple fields (1).' },
          { id: 3, src: 'Paper 2, 2023, Q3(b)(ii)', marks: 2, html: `${booksDB}<p>Explain the differences of using primary and foreign keys in the given database.</p>`, ms: 'A primary key pub_ID is used to ensure data in all tuples of the table Publishers is unique / pub_ID uniquely identifies a record in the Publishers table (1) … while in the table Titles the foreign key pub_ID provides a link between data in two tables (1).' },
          { id: 4, src: 'Paper 2, 2025, Q6(a)–(b)', marks: 2, html: '<p>Databases are designed to store data. (a) State one advantage of using a relational database. (b) Define the term <b>tuple</b>.</p>', ms: '(a) Reduced data redundancy / less repeated data; maintains data consistency / improves data integrity; changes in one table automatically update in another; complex queries are easier to create (1). (b) A tuple is one row / record in a database (1).' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Names the entities (tables) and their fields for your scenario (2)', 'Chooses a primary key for every table and explains why it is unique (2)', 'Uses a composite key where it is needed and explains it (2)', 'Explains which foreign keys link the tables and why links are better than one big table (2)'],
          variants: [
            '<b>School library.</b> The library stores data about books, readers (students) and loans (which student took which book on which date). Describe the tables you would create. For each table write the fields, choose and justify the primary key, show where a composite key or foreign key is needed, and explain how the tables are linked.',
            '<b>Sports club.</b> The club stores data about members, trainers and training sessions (which member attended which session). Describe the tables you would create. For each table write the fields, choose and justify the primary key, show where a composite key or foreign key is needed, and explain how the tables are linked.',
            '<b>Online cinema.</b> The service stores data about users, films and views (which user watched which film, when and the rating given). Describe the tables you would create. For each table write the fields, choose and justify the primary key, show where a composite key or foreign key is needed, and explain how the tables are linked.',
          ],
        },
      },

      /* ======================= 2. Data types ======================= */
      {
        id: 'a2', short: 'Data types', title: 'Data types in MySQL',
        objectives: ['choose suitable data types for the fields of a table', 'explain why the correct data type matters for storage, validation and calculations'],
        source: [['bzfar: Data types of MySQL database', 'http://www.bzfar.org/publ/database/relational_databases/data_types_of_mysql_database/45-1-0-70']],
        theory: [
          `<h3>Why data types?</h3><p>Every field has a <b>data type</b>. It tells the DBMS what values the field may contain, how much space to reserve and which operations make sense. With a correct type the DBMS rejects nonsense (letters in a price), sorts correctly (dates by time, numbers by value) and can calculate (SUM, AVG).</p>`,
          `<h3>The main MySQL types</h3>${tbl(['Group', 'Type', 'What it stores', 'Example field'], [
            ['Whole numbers', '<code>INT</code> (also TINYINT, SMALLINT, BIGINT)', 'integers without a fractional part', 'Quantity, Age, StudentID'],
            ['Numbers with decimals', '<code>DECIMAL(p,s)</code>, <code>FLOAT</code>, <code>DOUBLE</code>', 'DECIMAL is exact (money); FLOAT/DOUBLE are approximate', 'Price DECIMAL(8,2), Temperature FLOAT'],
            ['Fixed-length text', '<code>CHAR(n)</code>', 'always n characters', 'Gender CHAR(1), CountryCode CHAR(2)'],
            ['Variable-length text', '<code>VARCHAR(n)</code>', 'up to n characters – the most common type for text', 'Surname VARCHAR(30), Email VARCHAR(50)'],
            ['Long text', '<code>TEXT</code>', 'long descriptions, comments', 'Review TEXT'],
            ['Date and time', '<code>DATE</code>, <code>TIME</code>, <code>DATETIME</code>, <code>YEAR</code>', 'DATE = YYYY-MM-DD, DATETIME = date + time', 'DateOfBirth DATE, OrderTime DATETIME'],
            ['Yes / no', '<code>BOOLEAN</code> (BOOL = TINYINT(1))', 'true/false (1/0)', 'Paid, DomesticProducer'],
          ])}`,
          `<div class="key"><b>Trap!</b> Phone numbers, postcodes, IIN and product codes look like numbers but are <b>text</b> (VARCHAR/CHAR): we never calculate with them, they can start with 0 or “+”, and they can contain letters (AS123).</div>`,
          meme2('Choosing a data type for a phone number', ['🔢', 'INT: +77011234567 → 77011234567 (the + is lost)'], ['🔤', 'VARCHAR(12): +77011234567 ✓'], 'Be like the right panel'),
          { check: { id: 'a2c1', t: 'mcq', q: 'Which data type is best for a field <i>Price_tg</i> that stores prices like 1999.90?', o: ['VARCHAR(10)', 'INT', 'DECIMAL(8,2)', 'DATE'], a: 2, why: 'DECIMAL stores exact values with a fixed number of digits after the point – ideal for money.' } },
          `<h3>Size matters</h3><p>For text fields we write the maximum length: <code>VARCHAR(25)</code>. Too small and real data does not fit (a long surname is cut); too big wastes space and makes validation weaker. Choose the size from real data – e.g. an IIN always has 12 digits, so <code>CHAR(12)</code>.</p>`,
          { check: { id: 'a2c2', t: 'match', q: 'Match each field to the best data type.', o: [['IIN', 'CHAR(12)'], ['DateOfBirth', 'DATE'], ['NumberOfPupils', 'INT'], ['IsGraduated', 'BOOLEAN']] } },
        ],
        practice: [
          { id: 'a2p1', t: 'mcq', q: 'A field <i>Product_code</i> stores values like AS123, AW018. Its data type is…', o: ['INT', 'VARCHAR', 'FLOAT', 'BOOLEAN'], a: 1, hints: ['Does it contain letters?'] },
          { id: 'a2p2', t: 'tf', q: 'A postcode such as 010000 should be stored as INT.', a: false, why: 'INT would drop the leading zero, and we never do arithmetic with postcodes.' },
          { id: 'a2p3', t: 'fill', q: 'Write the MySQL data type that stores a date in the format YYYY-MM-DD.', a: ['date'], hints: ['Four letters.'] },
          { id: 'a2p4', t: 'match', q: 'Match the field of an online shop to its data type.', o: [['Email', 'VARCHAR(50)'], ['OrderDateTime', 'DATETIME'], ['Quantity', 'INT'], ['Delivered', 'BOOLEAN'], ['Description', 'TEXT']] },
          { id: 'a2p5', t: 'multi', q: 'Why is it important to choose the correct data type? Choose all correct reasons.', o: ['The DBMS can reject wrong values', 'Values sort correctly', 'Calculations such as SUM work', 'The table gets more colourful'], a: [0, 1, 2] },
        ],
        trainers: [{ name: 'Validation & Verification trainer – data dictionary', url: TR + '/valid', what: 'Start with the first steps: choose the data type and size for every field of a real table.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2025, Q7(b)', marks: 2, html: `${supplyDB}<p>Identify data types for the following fields in the table <b>Products</b>: Product_code, Title, Domestic_producer. (Amount and Price_tg are Integer.)</p>`, ms: 'Product_code – varchar / text / string; Title – varchar / text / string (1 mark for text data type). Domestic_producer – Boolean / bool (1 mark).' },
          { id: 2, src: 'Paper 2, 2023, Q2(b) – part', marks: 2, html: `<p>A cinema stores the purchased films in a database <b>CinemaStar</b>.</p>${moviesTbl}<p>Suggest a suitable data type (with size where needed) for the fields <b>Title</b>, <b>Year</b>, <b>Duration</b> and <b>Country</b>. Explain one choice.</p>`, ms: 'Title varchar(255); Year date / int / year; Duration int; Country varchar(255) (from the official CREATE TABLE answer). 1 mark for correct types, 1 mark for a justified choice.' },
        ],
        homework: {
          marks: 6, minWords: 130,
          rubric: ['Lists at least 6 fields of your table with a suitable data type and size (3)', 'Explains at least two choices, including one “number-looking text” field (2)', 'Uses correct terms (VARCHAR, INT, DECIMAL, DATE, BOOLEAN) (1)'],
          variants: [
            '<b>Hospital patients.</b> Design the fields of a table <i>Patient</i> (at least 6 fields: e.g. IIN, name, date of birth, phone, blood group, insured or not…). For each field give the data type and size, and explain your choices in full sentences.',
            '<b>Bus tickets.</b> Design the fields of a table <i>Ticket</i> (at least 6 fields: e.g. ticket number, route, departure date and time, seat, price, paid or not…). For each field give the data type and size, and explain your choices in full sentences.',
            '<b>School olympiad results.</b> Design the fields of a table <i>Participant</i> (at least 6 fields: e.g. participant ID, name, class, subject, score with decimals, date, winner or not…). For each field give the data type and size, and explain your choices in full sentences.',
          ],
        },
      },

      /* ======================= 3. Data dictionary ======================= */
      {
        id: 'a3', short: 'Data dict.', title: 'Data dictionary',
        objectives: ['explain the purpose of a data dictionary (11.4.2.1)', 'create a data dictionary for a table'],
        source: [['bzfar: Data dictionary', BZ + 'database/relational_databases/data_dictionary/45-1-0-85']],
        theory: [
          `<h3>What is a data dictionary?</h3><p>A <b>data dictionary</b> is “data about data” (metadata). It describes every table of a database: which fields it has, their types and sizes, the keys, the validation rules and how the tables are related. It is mainly used by developers and database administrators, not by ordinary users.</p>
           <p>Why it is useful: everybody in the team uses the same field names and rules; it guides the <b>design</b> stage of a project; it helps keep the data consistent and accurate; a new developer can understand the database quickly.</p>`,
          `<h3>What it contains</h3><ul><li>table name (entity) and field name (attribute)</li><li>data type and field size</li><li>primary key / foreign key</li><li>validation rule</li><li>description of the field</li><li>an example value</li></ul>`,
          `<h3>Example: table Students_of_NIS</h3>${tbl(['Field', 'Key', 'Data type', 'Size', 'Validation', 'Description', 'Example'], [
            ['studentID', 'PK', 'INT', '10', 'type check, unique', 'unique number of a student', '4'],
            ['student_firstname', '', 'VARCHAR', '25', 'length check ≤ 25', 'first name', 'Ranida'],
            ['student_surname', '', 'VARCHAR', '25', 'length check ≤ 25', 'surname', 'Imasheva'],
            ['student_age', '', 'INT', '2', 'range check 12–19', 'age in years', '16'],
            ['resident_of_city', '', 'BOOLEAN', '1', 'true / false', 'lives in the city', 'True'],
          ])}`,
          meme('Data dictionary', '📖🤓', 'The instruction manual of your database', 'nobody reads it… until something breaks'),
          { check: { id: 'a3c1', t: 'multi', q: 'Which items are normally included in a data dictionary?', o: ['Field name', 'Data type and size', 'Validation rule', 'The password of every user', 'Example value'], a: [0, 1, 2, 4] } },
          { check: { id: 'a3c2', t: 'mcq', q: 'Who mainly uses a data dictionary?', o: ['Customers of the shop', 'Developers and database administrators', 'Only the school director', 'The internet provider'], a: 1 } },
        ],
        practice: [
          { id: 'a3p1', t: 'tf', q: 'A data dictionary stores the actual records of the table (e.g. all students’ names).', a: false, why: 'It stores metadata – the description of the data, not the data itself.' },
          { id: 'a3p2', t: 'mcq', q: 'A field <i>Mark</i> may contain only whole numbers from 0 to 10. What is written in the validation column?', o: ['Presence check', 'Range check 0–10', 'Format check', 'Lookup check'], a: 1 },
          { id: 'a3p3', t: 'fill', q: 'A data dictionary is often called “data about ________”.', a: ['data'] },
          { id: 'a3p4', t: 'order', q: 'Put the columns of a data dictionary row in the usual order used on bzfar.org.', o: ['Field name', 'Data type', 'Field size', 'Validation rule', 'Description', 'Example'] },
          { id: 'a3p5', t: 'mcq', q: 'At which stage of a project is the data dictionary created?', o: ['Analysis', 'Design', 'Testing', 'Evaluation'], a: 1, why: 'It is part of the design of the database (with the ERD).' },
        ],
        trainers: [{ name: 'Validation & Verification trainer', url: TR + '/valid', what: 'Steps 1–2: build the data dictionary of a real table (data type, size, description, primary key).' }],
        exam: [
          { id: 1, src: 'Paper 2, 2022, Q2(d)', marks: 2, html: `${cafe}<p>A data dictionary describes tables. Name two items that are included in the data dictionary.</p>`, ms: 'Primary / foreign keys; indexing; validation rules for all attributes; field length; data type; field name / column name / attribute; table name / entity; examples of data (max 2).' },
          { id: 2, src: 'Paper 2, 2024, Q2(b)', marks: 2, html: '<p>A student develops a mobile app for schoolteachers to keep records of learning achievements and homework. During the design phase of system development, a data dictionary is created. Name two elements that should be described in a data dictionary.</p>', ms: 'The names of the variables; their data types or formats; text / data descriptions; validations; size of field; key field (max 2).' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['A data dictionary for at least 5 fields with name, type, size, validation, description, example (4)', 'Correct primary key (1)', 'Sensible validation rules of different kinds (2)', 'One paragraph explaining why a developer needs this data dictionary (1)'],
          variants: [
            '<b>Sports Day results.</b> Table <i>Results(EventID, Year, EventName, Winner, TimeOfDistance)</i>, sample event codes GA100, BJ100. Write the data dictionary as text (one line per field: name – type – size – validation – description – example), then explain in a paragraph why the developer needs it.',
            '<b>Library loans.</b> Table <i>Loan(LoanID, BookISBN, ReaderID, DateTaken, DateReturned, Fine)</i>. Write the data dictionary as text (one line per field: name – type – size – validation – description – example), then explain in a paragraph why the developer needs it.',
            '<b>Café orders.</b> Table <i>Order(OrderID, TableNumber, DishName, Quantity, OrderTime, Paid)</i>. Write the data dictionary as text (one line per field: name – type – size – validation – description – example), then explain in a paragraph why the developer needs it.',
          ],
        },
      },

      /* ======================= 4. Validation & verification ======================= */
      {
        id: 'a4', short: 'Validation', title: 'Data validation and verification',
        objectives: ['explain the difference between verification and validation (11.1.2.5)', 'choose suitable validation checks for fields'],
        source: [['bzfar: Validation & verification', BZ + 'algorithms_programming/programming_languages/validation_verification/42-1-0-133']],
        theory: [
          `<h3>Validation</h3><p><b>Validation</b> is an <b>automatic check by the computer</b>, at the moment of input, that the data is <b>sensible / follows the rules</b>. It cannot prove that the data is true – “Kanat” typed instead of “Kairat” is still a valid name.</p>
           ${tbl(['Check', 'What it checks', 'Example'], [
            ['Presence', 'the field is not empty', 'a key field, an email at registration'],
            ['Range', 'the value is between limits', 'age 12–19, hours worked 0–50'],
            ['Length', 'number of characters', 'password at least 8 characters, IIN exactly 12'],
            ['Type', 'the value has the right data type', 'Quantity must be an integer'],
            ['Format', 'the value matches a pattern', 'car plate 123 ABC 01, date DD/MM/YYYY'],
            ['Character', 'contains (or does not contain) certain characters', 'email contains “@”'],
            ['Lookup', 'the value is in a list of allowed values', 'day of the week, class 11C/11H, username already exists?'],
            ['Check digit', 'an extra digit calculated from the others', 'barcode (EAN-13), ISBN, bank card (Luhn)'],
           ])}`,
          { check: { id: 'a4c1', t: 'match', q: 'Match the rule to the validation check.', o: [['Email must contain @', 'Character check'], ['Mark from 0 to 10', 'Range check'], ['Password at least 8 characters', 'Length check'], ['Class must be 11C or 11H', 'Lookup check']] } },
          `<h3>Verification</h3><p><b>Verification</b> checks that the data entered is <b>exactly the same as the original (source)</b> – that nothing was mistyped while copying. It does not check whether the data is reasonable.</p><ul>
           <li><b>Double entry</b> – type the data twice and the computer compares (new password twice). Catches typos, but is slow and misses the same mistake made twice.</li>
           <li><b>Visual check (proofreading)</b> – compare the screen with the paper original. Cheap, but tiring and errors are easily missed.</li>
           <li><b>Comparing a printout</b> with the original side by side.</li>
           <li>Online: confirmation email / SMS code, CAPTCHA, two-factor authentication.</li></ul>`,
          meme2('Validation vs verification', ['✅', 'Validation: “Is it reasonable?” Age 150 → rejected'], ['🔁', 'Verification: “Is it a correct copy?” type the password again'], 'You need both'),
          `<h3>How a check digit works</h3><p>The last digit of a barcode is calculated from the other digits. When the code is scanned or typed, the computer repeats the calculation. If the result is different from the check digit, there was an error (e.g. two digits swapped) and the code is rejected.</p>`,
          { check: { id: 'a4c2', t: 'mcq', q: 'A user types a new password twice. This is…', o: ['a range check', 'validation by format', 'verification by double entry', 'a check digit'], a: 2 } },
          { check: { id: 'a4c3', t: 'tf', q: 'Validation can prove that the data entered is correct (true).', a: false, why: 'Validation only proves that data is reasonable / follows the rules.' } },
        ],
        practice: [
          { id: 'a4p1', t: 'mcq', q: 'The date of birth 31/02/2010 is rejected. Which check caught it?', o: ['Presence check', 'Format / range check of a date', 'Double entry', 'Visual check'], a: 1 },
          { id: 'a4p2', t: 'fill', q: 'Name the extra digit at the end of a barcode that is calculated from the other digits.', a: ['check digit', 'a check digit'] },
          { id: 'a4p3', t: 'multi', q: 'Which of these are <b>verification</b> methods?', o: ['Double entry', 'Proofreading against the paper form', 'Range check', 'Confirmation code sent by SMS', 'Length check'], a: [0, 1, 3] },
          { id: 'a4p4', t: 'match', q: 'Choose the most suitable validation for each field of a registration form.', o: [['Phone +7XXXXXXXXXX', 'Format check'], ['Surname', 'Presence check'], ['Age 14–18', 'Range check'], ['Region', 'Lookup check']] },
          { id: 'a4p5', t: 'tf', q: 'Double entry cannot detect the same mistake made in both entries.', a: true },
          { id: 'a4p6', t: 'mcq', q: 'Which statement describes the difference correctly?', o: ['Validation compares with the source document; verification checks the rules', 'Validation checks the data follows the rules; verification checks it matches the source', 'Both mean the same', 'Verification is done only by a computer'], a: 1 },
        ],
        trainers: [{ name: 'Validation & Verification trainer', url: TR + '/valid', what: 'Data dictionary → validation vs verification → name the check → create validation rules → predict accept/reject → check digit → visual check → exam questions. Do at least one task fully.' }],
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q2', marks: 2, html: '<p>Explain the difference between data verification and validation.</p>', ms: 'Data validation deals with making sure the data is clean, sensible / reasonable and useful, while data verification is the process of checking a copy of data to make sure that it is exactly equal to the original copy / validation is checking the inputs to the system, whereas verification is carried out on the copies (or backups) of data. 1 mark for validation, 1 mark for verification. Do not accept only examples without discussion.' },
          { id: 2, src: 'Paper 1, 2022, Q2(d)', marks: 3, html: '<p>A company creates an application for coffee house cashiers. (i) Describe one difference between data validation and data verification. (ii) Give one example of data validation and one example of data verification for an authorisation process.</p>', ms: '(i) Verification is checking that the data input is the same as the source data and validation is checking if it meets requirements / format (1). (ii) Validation: at least 8 symbols for password / password contains upper case, lower case letters, digits, symbols / email contains @ and (.) (1). Verification: double entry of email / captcha / verification sent to email / double authentication by phone (1). Do not accept validation types without a specific example.' },
          { id: 3, src: 'Paper 2, 2024, Q4(b)(ii)', marks: 1, html: '<p>A food store uses a Product Price Calculator app that records the product code (letters and numbers), the product name, the price paid and the date of the order. Give one example of a validation rule that can be implemented for a component of the app.</p>', ms: 'Type check (number, text, date) / presence check / length check / format check / range check – related to a field of the app.' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Chooses a validation check for at least 5 fields and names it correctly (3)', 'Gives a concrete rule/example for each check, not only the name (2)', 'Describes one verification method suitable for the scenario with an advantage and a disadvantage (2)', 'Explains the difference between validation and verification in own words (1)'],
          variants: [
            '<b>Olympiad registration form:</b> surname, IIN, class, email, phone, date of birth, subject. Describe the validation for each field and one verification method. Explain why validation alone is not enough.',
            '<b>Online shop delivery form:</b> name, phone, city, address, postcode, quantity, card number. Describe the validation for each field and one verification method. Explain why validation alone is not enough.',
            '<b>Clinic appointment form:</b> patient IIN, name, phone, doctor, date of the visit, time, complaint. Describe the validation for each field and one verification method. Explain why validation alone is not enough.',
          ],
        },
      },

      /* ======================= 5. ERD ======================= */
      {
        id: 'a5', short: 'ERD', title: 'Entity-relationship diagrams (ERD)',
        objectives: ['create entity-relationship diagrams (11.2.2.2)', 'identify one-to-one, one-to-many and many-to-many relationships', 'link tables with primary and foreign keys'],
        source: [['bzfar: Entity-relationship diagrams', BZ + 'database/relational_databases/entity_relationship_diagrams/45-1-0-76'], ['bzfar: Primary and foreign keys', BZ + 'database/relational_databases/primary_key_composite_key/45-1-0-78']],
        theory: [
          `<h3>What an ERD shows</h3><p>An <b>entity-relationship diagram</b> shows the <b>entities</b> of a system (drawn as named rectangles) and the <b>relationships</b> between them (drawn as lines). A relationship can often be read as a verb: <i>Students attend Workshops</i>, <i>a Mentor leads Workshops</i>.</p>`,
          fig(`<svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="14">
            ${[[30, 'Student', 'Club card', '1 : 1'], [110, 'Mentor', 'Workshop', '1 : M'], [190, 'Student', 'Workshop', 'M : N']].map(([y, a, b, l], i) => `
            <rect x="20" y="${y}" width="130" height="40" fill="#fff" stroke="#111417" stroke-width="2"/><text x="85" y="${y + 25}" text-anchor="middle" font-weight="600">${a}</text>
            <rect x="420" y="${y}" width="140" height="40" fill="#fff" stroke="#111417" stroke-width="2"/><text x="490" y="${y + 25}" text-anchor="middle" font-weight="600">${b}</text>
            <line x1="150" y1="${y + 20}" x2="420" y2="${y + 20}" stroke="#111417" stroke-width="2"/>
            ${i === 2 ? `<path d="M150 ${y + 8} L170 ${y + 20} L150 ${y + 32}" fill="none" stroke="#111417" stroke-width="2"/>` : `<line x1="165" y1="${y + 8}" x2="165" y2="${y + 32}" stroke="#111417" stroke-width="2"/>`}
            ${i >= 1 ? `<path d="M420 ${y + 8} L400 ${y + 20} L420 ${y + 32}" fill="none" stroke="#111417" stroke-width="2"/>` : `<line x1="405" y1="${y + 8}" x2="405" y2="${y + 32}" stroke="#111417" stroke-width="2"/>`}
            <text x="285" y="${y + 12}" text-anchor="middle" fill="#e8251a" font-weight="700">${l}</text>`).join('')}</svg>`, 'Crow’s foot notation: a bar = one, a “foot” = many'),
          `<h3>Types of relationship</h3><p>Ask two questions: <i>How many B can one A have?</i> and <i>How many A can one B have?</i></p><ul>
           <li><b>One-to-one (1:1)</b> – each student has one current club card, each card belongs to one student.</li>
           <li><b>One-to-many (1:M)</b> – one mentor leads many workshops, each workshop has one mentor. One publisher prints many titles, each title has one publisher. <b>This is the most common type.</b></li>
           <li><b>Many-to-many (M:N)</b> – a student attends many workshops and a workshop has many students.</li></ul>
           <p>The business rules decide the type. If a workshop could have several mentors, Mentor–Workshop would become M:N. The time frame matters too: a library book is lent to one reader <i>now</i> (1:M), but over its whole history to many readers (M:N).</p>`,
          { check: { id: 'a5c1', t: 'mcq', q: 'One teacher is the class teacher of one class, and each class has one class teacher. The relationship is…', o: ['1 : 1', '1 : M', 'M : N'], a: 0 } },
          `<h3>Keys make the relationship</h3><p>In a 1:M relationship the <b>primary key of the “one” side</b> is copied into the <b>“many” side as a foreign key</b>:</p><p><code>Publishers(<u>pub_ID</u>, pub_name, address, city)</code><br><code>Titles(<u>title_ID</u>, title, category, <i>pub_ID</i>, price)</code> – <i>pub_ID</i> is the foreign key.</p>
           <h3>Resolving many-to-many</h3><p>A relational database cannot store an M:N relationship directly. We add a <b>link (junction) table</b> between the two entities. Its primary key is usually <b>composite</b> – made of the two foreign keys:</p>
           <p><code>Student(<u>StudentID</u>, Name)</code> 1 — M <code>Attendance(<u>StudentID</u>, <u>WorkshopID</u>, Date)</code> M — 1 <code>Workshop(<u>WorkshopID</u>, Title)</code></p>
           <p>So one M:N becomes two 1:M relationships. In the project (11.2B) your final ERD should contain only 1:1 and 1:M – an M:N shows that the data is not yet normalised.</p>`,
          meme('Many-to-many relationship', '🤝🤯', 'Add a link table and it becomes two 1:M', ''),
          { check: { id: 'a5c2', t: 'mcq', q: 'How do we implement a many-to-many relationship between Student and Course?', o: ['Put CourseID into Student', 'Put StudentID into Course', 'Create a link table Enrolment(StudentID, CourseID)', 'It is impossible'], a: 2 } },
        ],
        practice: [
          { id: 'a5p1', t: 'match', q: 'Choose the relationship type.', o: [['Country – Capital city', '1 : 1'], ['Mother – Children', '1 : M'], ['Actors – Films', 'M : N']] },
          { id: 'a5p2', t: 'mcq', q: 'In Publishers 1 — M Titles, where is the foreign key?', o: ['pub_ID in Titles', 'title_ID in Publishers', 'in both tables', 'there is no foreign key'], a: 0, hints: ['The key of the “one” side goes to the “many” side.'] },
          { id: 'a5p3', t: 'fill', q: 'A table that resolves a many-to-many relationship is called a ______ table.', a: ['link', 'junction', 'linking', 'associative', 'bridge'] },
          { id: 'a5p4', t: 'tf', q: 'A “crow’s foot” at the end of a line means “many”.', a: true },
          { id: 'a5p5', t: 'mcq', q: 'Café: <code>Bills(BillID, TableNumber, Date, Time)</code> and <code>Tables(TableNumber, PeopleNumber)</code>. The relationship Tables — Bills is…', o: ['1 : 1', '1 : M (one table has many bills)', 'M : N', 'none'], a: 1 },
          { id: 'a5p6', t: 'multi', q: 'Café: <code>Orders(BillID, DishID, Quantity)</code>. Which statements are true?', o: ['Orders is a link table between Bills and Dishes', 'Its primary key is composite: BillID + DishID', 'Bills — Dishes is many-to-many', 'DishID is the only primary key of Orders'], a: [0, 1, 2] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q3(a)', marks: 3, html: `${booksDB}<p>(i) Describe the entity-relationship (ER) diagram for the given Books database: name the entities and the type of relationship (you may draw it on paper and describe it here). (ii) Explain the type of connection between the entities.</p>`, ms: '(i) 1 mark for entities (Publishers, Titles); 1 mark for relation type (one-to-many). (ii) One item from the Publishers table may have many related items from the Titles table (1).<br><img class="examimg" src="/img/ms-erd-2023.png" alt="mark scheme ERD">' },
          { id: 2, src: 'Paper 2, 2024, Q3(f)–(g)', marks: 4, html: `${studentDB}<p>(f) Describe the type of relationship between tables student_tbl and course_tbl. (g) Describe the E–R diagram that shows the relationships between the three tables.</p>`, ms: '(f) student_tbl (has primary key StudentID) will link to foreign key StudentID in the course_tbl table (1); relation will be one-to-many (1). (g) Between student_tbl and course_tbl (1–M) (1); between course_tbl and courseteacher_tbl (M–1) (1).<br><img class="examimg" src="/img/ms-erd-2024.png" alt="mark scheme ERD">' },
          { id: 3, src: 'Paper 2, 2022, Q2(a)', marks: 5, html: `${cafe}<p>(i) Write the primary key of each table. (ii) Describe an ERD of the database: list every relationship (which tables and which type).</p>`, ms: '(i) Dishes – DishID; Bills – BillID; Tables – TableNumber (1); composite key in Orders: BillID + DishID (1). (ii) 1 mark for each connection: Orders – Bills, Orders – Dishes, Bills – Tables (3).<br><img class="examimg" src="/img/ms-erd-2022.png" alt="mark scheme ERD">' },
        ],
        homework: {
          marks: 8, minWords: 160,
          rubric: ['Identifies at least 3 entities with their key fields (2)', 'States every relationship with its type and explains it in both directions (3)', 'Resolves a many-to-many relationship with a link table and a composite key (2)', 'Describes the final ERD clearly (or attaches a photo to the teacher) (1)'],
          variants: [
            '<b>School olympiads.</b> Students take part in olympiads in different subjects; each olympiad has one organiser teacher; a student can take part in many olympiads. Identify the entities and keys, describe each relationship in both directions, resolve any many-to-many relationship, and describe the final ERD.',
            '<b>Taxi service.</b> Drivers drive cars (each car has one driver per shift, a driver may drive different cars on different days); passengers make trips with drivers. Identify the entities and keys, describe each relationship in both directions, resolve any many-to-many relationship, and describe the final ERD.',
            '<b>Music app.</b> Artists record songs (a song can have several artists), users create playlists that contain many songs. Identify the entities and keys, describe each relationship in both directions, resolve any many-to-many relationship, and describe the final ERD.',
          ],
        },
      },

      /* ======================= 6. Normalisation ======================= */
      {
        id: 'a6', short: 'Normalisation', title: 'Normalisation (1NF, 2NF, 3NF)',
        objectives: ['explain the purpose of database normalisation (11.4.1.5)', 'normalise a table to 1NF, 2NF and 3NF (11.4.1.6–11.4.1.7)', 'explain insert, update and delete anomalies'],
        source: [['bzfar: Database normalisation', BZ + 'database/relational_databases/normalisation_database/45-1-0-77']],
        theory: [
          `<h3>Why normalise?</h3><p>A flat file (one big table) repeats the same facts many times. This wastes space and causes <b>anomalies</b>:</p><ul>
           <li><b>Update anomaly</b> – a teacher’s phone is stored in 30 rows; you change it in 29 and now the data contradicts itself.</li>
           <li><b>Insert anomaly</b> – you cannot add a new course until some student enrols on it.</li>
           <li><b>Delete anomaly</b> – the last student leaves the course and the information about the course disappears too.</li></ul>
           <p><b>Normalisation</b> splits the data into well-structured linked tables to <b>reduce redundancy</b> and <b>improve integrity</b>.</p>`,
          `<h3>Unnormalised data (UNF / 0NF)</h3><p>A table is unnormalised if a field contains <b>non-atomic</b> values (several values in one cell) or there are <b>repeating groups</b> (Subject1, Subject2, Subject3).</p>
           ${tbl(['StudentID', 'Name', 'Courses', 'Teachers'], [['5', 'Aidana', 'Python, Java', 'Karimov, Karimov'], ['8', 'Timur', 'English', 'Askarova']])}`,
          `<h3>First normal form (1NF)</h3><ul><li>every value is <b>atomic</b> (one value per cell);</li><li>no repeating groups of columns;</li><li>every row is unique and the table has a <b>primary key</b>.</li></ul>
           ${tbl(['StudentID', 'CourseName', 'StudentName', 'TeacherName', 'TeacherPhone'], [['5', 'Python', 'Aidana', 'Karimov', '701…'], ['5', 'Java', 'Aidana', 'Karimov', '701…'], ['8', 'English', 'Timur', 'Askarova', '705…']], [0, 1])}<p>Key: StudentID + CourseName.</p>`,
          { check: { id: 'a6c1', t: 'mcq', q: 'In the CinemaStar table the field <i>Country</i> contains “USA, Louisiana”. Why is the table not in 1NF?', o: ['It has no primary key', 'Country is not atomic – it holds two values', 'Country is a foreign key', 'The table is too long'], a: 1 } },
          `<h3>Second normal form (2NF)</h3><p>The table is in 1NF and there are <b>no partial dependencies</b>: every non-key field depends on the <b>whole</b> composite key, not just part of it. (A table with a simple one-field key in 1NF is automatically in 2NF.)</p>
           <p>Above, <i>StudentName</i> depends only on StudentID – part of the key. Move it out:</p>
           <p><code>Student(<u>StudentID</u>, StudentName)</code><br><code>Enrolment(<u>StudentID</u>, <u>CourseName</u>)</code><br><code>Course(<u>CourseName</u>, TeacherName, TeacherPhone)</code></p>`,
          `<h3>Third normal form (3NF)</h3><p>The table is in 2NF and there are <b>no transitive dependencies</b>: no non-key field depends on another non-key field. In <i>Course</i>, TeacherPhone depends on TeacherName, not on the course. Move teachers out:</p>
           <p><code>Course(<u>CourseID</u>, CourseName, <i>TeacherID</i>)</code><br><code>Teacher(<u>TeacherID</u>, TeacherName, TeacherPhone)</code></p>
           <div class="key"><b>Memory trick:</b> every non-key field must depend on “the key (1NF), the whole key (2NF) and nothing but the key (3NF)”.</div>`,
          meme2('Partial vs transitive dependency', ['🧩', 'Partial: depends on PART of a composite key → fix in 2NF'], ['🔗', 'Transitive: depends on another NON-KEY field → fix in 3NF'], ''),
          { check: { id: 'a6c2', t: 'match', q: 'Match each problem to the normal form that removes it.', o: [['Several values in one cell', '1NF'], ['A field depends on part of a composite key', '2NF'], ['A non-key field depends on another non-key field', '3NF']] } },
          `<h3>Benefits</h3><p>Less redundant data → less storage; a change is made once; fewer contradictions (better integrity); clearer structure. Foreign keys and <b>referential integrity</b> keep the linked tables consistent.</p>`,
        ],
        practice: [
          { id: 'a6p1', t: 'match', q: 'Match the anomaly to the example.', o: [['Update anomaly', 'a teacher’s phone is changed in some rows but not in others'], ['Insert anomaly', 'a new course cannot be added until a student enrols'], ['Delete anomaly', 'deleting the last student also deletes the course data']] },
          { id: 'a6p2', t: 'mcq', q: '<code>Result(<u>StudentID</u>, <u>ExamID</u>, StudentName, Mark)</code>. Which normal form rule is broken?', o: ['1NF', '2NF – StudentName depends only on StudentID', '3NF', 'none'], a: 1 },
          { id: 'a6p3', t: 'mcq', q: '<code>Employee(<u>EmpID</u>, Name, DeptID, DeptName)</code>. Which dependency is a problem?', o: ['EmpID → Name', 'DeptID → DeptName (transitive)', 'Name → EmpID', 'none, the table is in 3NF'], a: 1 },
          { id: 'a6p4', t: 'order', q: 'Put the normalisation steps in order.', o: ['Make all values atomic and choose a primary key (1NF)', 'Remove partial dependencies (2NF)', 'Remove transitive dependencies (3NF)', 'Link the tables with foreign keys and check referential integrity'] },
          { id: 'a6p5', t: 'tf', q: 'A table in 1NF whose primary key is a single field is automatically in 2NF.', a: true, why: 'A partial dependency is only possible on part of a composite key.' },
          { id: 'a6p6', t: 'fill', q: 'A value that cannot be split into smaller meaningful parts is called ________.', a: ['atomic'] },
        ],
        trainers: [{ name: 'Normalisation trainer', url: TR + '/norm', what: 'UNF → 1NF → primary key → dependencies (full / partial / transitive) → 2NF → 3NF → foreign keys → anomalies quiz. Three tasks: Coding club, School library, Online shop.' }, { name: 'Database trainer (steps 0NF → 3NF)', url: TR + '/db', what: 'The first part of the Database trainer takes one table from 0NF to 3NF.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q2(d)–(e)', marks: 2, html: `<p>A cinema stores its films in the database <b>CinemaStar</b>.</p>${moviesTbl}<p>(d) Explain why the Movies table is not in first normal form. (e) Bring the Movies table to the first normal form.</p>`, ms: '(d) Data in column Country is not atomic / Country field has multiple values (1). Accept answers only with the field name specified. (e) Add column City: Movies (MovieID, Title, Year, Genre, Duration, Country, City) (1). Accept “Town”.' },
          { id: 2, src: 'Paper 2, 2025, Q6(c)', marks: 3, html: `<p>The following table is given. Bring it to third normal form (3NF).</p>${tbl(['CourseName', 'TeacherName', 'DateOfBirth'], [['Java', 'Karimov Arman', '23/12/1980'], ['Python', 'Karimov Arman', '23/12/1980'], ['English', 'Askarova Assel', '05/05/1992'], ['French', 'Askarova Assel', '05/05/1992'], ['Java', 'Omarov Ayan', '24/06/1987']])}<p>Write the resulting tables in the form <code>Table(Key, Field, …)</code>.</p>`, ms: 'Define “Course” table with primary key (1); define “Teacher” table with primary key (1); define the relationship with indicating foreign key (1). Example: Course(CourseID, CourseName), Teacher(TeacherID, TeacherName, DateOfBirth, CourseID) / Teacher(TeacherID, TeacherName, DateOfBirth), Course(CourseID, CourseName, TeacherID).' },
        ],
        homework: {
          marks: 8, minWords: 170,
          rubric: ['Explains why the given table is not normalised and names one anomaly with an example from the table (2)', 'Correct 1NF with primary key (2)', 'Correct 2NF and 3NF tables with keys, naming the partial/transitive dependency removed (3)', 'Shows the foreign keys that link the final tables (1)'],
          variants: [
            `<b>Hostel.</b> Normalise: ${tbl(['StudentID', 'StudentName', 'Room', 'Floor', 'Items borrowed'], [['21', 'Bekzat', '305', '3', 'kettle, lamp'], ['22', 'Dana', '305', '3', 'iron'], ['23', 'Erlan', '412', '4', 'lamp']])} Explain each step (UNF → 1NF → 2NF → 3NF) in full sentences.`,
            `<b>Tutoring centre.</b> Normalise: ${tbl(['PupilID', 'PupilName', 'Subjects', 'Tutor', 'TutorPhone'], [['1', 'Alina', 'Maths, Physics', 'Serikov, Serikov', '7701…'], ['2', 'Nurlan', 'English', 'Ivanova', '7705…']])} Explain each step (UNF → 1NF → 2NF → 3NF) in full sentences.`,
            `<b>Pharmacy orders.</b> Normalise: ${tbl(['OrderID', 'Date', 'CustomerName', 'CustomerPhone', 'Medicines'], [['501', '02.12', 'Saule', '7707…', 'Aspirin ×2, Vitamin C ×1'], ['502', '02.12', 'Arman', '7702…', 'Aspirin ×1']])} Explain each step (UNF → 1NF → 2NF → 3NF) in full sentences.`,
          ],
        },
      },

      /* ======================= 7. SQL DDL ======================= */
      {
        id: 'a7', short: 'SQL DDL', title: 'SQL: data definition (DDL)',
        objectives: ['compare DDL and DML (11.4.2.2)', 'write SQL queries to create, alter and drop tables (11.4.2.3)'],
        source: [['bzfar: SQL queries DDL and DML', BZ + 'database/relational_databases/sql_queries_ddl_and_dml/45-1-0-84']],
        theory: [
          `<h3>SQL, DDL and DML</h3><p><b>SQL</b> (Structured Query Language) is the standard language for working with relational databases. Its commands are divided into groups:</p><ul>
           <li><b>DDL – Data Definition Language</b>: defines the <b>structure</b> – databases, tables, fields, keys: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>.</li>
           <li><b>DML – Data Manipulation Language</b>: works with the <b>data</b> inside tables: <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li></ul>
           <p>You can tell the group by the first keyword of the command.</p>`,
          `<h3>Creating</h3><pre><code>CREATE DATABASE CinemaStar;

CREATE TABLE Movies (
  MovieID  INT AUTO_INCREMENT,
  Title    VARCHAR(255) NOT NULL,
  Year     INT,
  Genre    VARCHAR(255),
  Duration INT,
  Country  VARCHAR(255),
  PRIMARY KEY (MovieID)
);</code></pre><ul>
           <li><code>PRIMARY KEY (MovieID)</code> – the primary key (unique, not NULL; one per table, may consist of several columns: <code>PRIMARY KEY (StudentID, CourseID)</code>).</li>
           <li><code>NOT NULL</code> – the field must have a value (presence check).</li>
           <li><code>AUTO_INCREMENT</code> – the DBMS gives the next number automatically.</li>
           <li><code>FOREIGN KEY (pub_ID) REFERENCES Publishers(pub_ID)</code> – a foreign key linked to another table.</li></ul>`,
          { check: { id: 'a7c1', t: 'mcq', q: 'Which command belongs to DDL?', o: ['SELECT', 'UPDATE', 'ALTER TABLE', 'INSERT'], a: 2 } },
          `<h3>Changing and deleting the structure</h3><pre><code>ALTER TABLE Movies ADD Budget FLOAT;          -- add a column
ALTER TABLE Movies DROP COLUMN Country;       -- delete a column
ALTER TABLE Movies MODIFY Title VARCHAR(100); -- change a column (MySQL)
ALTER TABLE Orders ADD FOREIGN KEY (PersonID) REFERENCES Persons(PersonID);
DROP TABLE Movies;                            -- delete the whole table
DROP DATABASE CinemaStar;                     -- delete the database</code></pre>`,
          meme('DROP TABLE Students;', '🫠💥', 'There is no “Undo” button in SQL', 'always think before DROP'),
          `<div class="key"><b>Exam tip.</b> In CREATE TABLE every field needs a data type, and <code>VARCHAR</code> needs a length – <code>varchar</code> without a length is not accepted by the mark scheme. Do not use spaces in names: <code>CinemaStar</code>, not <code>Cinema Star</code>.</div>`,
          { check: { id: 'a7c2', t: 'order', q: 'Arrange the parts of the command that adds a column Gender to student_tbl.', o: ['ALTER TABLE', 'student_tbl', 'ADD', 'Gender VARCHAR(6);'] } },
        ],
        practice: [
          { id: 'a7p1', t: 'fill', q: 'Complete: <code>________ DATABASE School;</code> (create a database)', a: ['create'] },
          { id: 'a7p2', t: 'fill', q: 'Write the command that deletes the column <i>Country</i> from the table Movies.', a: ['ALTER TABLE Movies DROP COLUMN Country', 're:^alter\\s+table\\s+movies\\s+drop\\s+(column\\s+)?country\\s*;?$'], hints: ['ALTER TABLE … DROP COLUMN …'] },
          { id: 'a7p3', t: 'mcq', q: 'What does <code>AUTO_INCREMENT</code> do?', o: ['Checks the value is positive', 'Automatically gives the next number to a new record', 'Sorts the table', 'Creates a foreign key'], a: 1 },
          { id: 'a7p4', t: 'multi', q: 'Which are DML commands?', o: ['SELECT', 'CREATE', 'DELETE', 'DROP', 'UPDATE', 'INSERT'], a: [0, 2, 4, 5] },
          { id: 'a7p5', t: 'fill', q: 'Complete the foreign key: <code>FOREIGN KEY (pub_ID) ________ Publishers(pub_ID)</code>', a: ['references'] },
          { id: 'a7p6', t: 'mcq', q: 'Which CREATE TABLE line is <b>not</b> accepted by the exam mark scheme?', o: ['Title VARCHAR(20),', 'Phone_number VARCHAR,', 'Store_code INT,', 'PRIMARY KEY (Store_code)'], a: 1, why: 'VARCHAR without a length is not awarded.' },
        ],
        trainers: [{ name: 'SQL DDL trainer', url: TR + '/', what: 'Write CREATE TABLE, ALTER TABLE and DROP TABLE commands and check them.' }, { name: 'Database trainer (DDL part)', url: TR + '/db', what: 'After 3NF: CREATE TABLE with primary, composite and foreign keys, ALTER TABLE … ADD COLUMN, DROP TABLE.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2023, Q2(a)–(c)', marks: 9, html: `<p>A cinema is going to store the data of the purchased films in the database <b>CinemaStar</b>.</p>${moviesTbl}<p>(a) Write the SQL statement to create the database. [1]<br>(b) Write the SQL statement to create the table Movies. [5]<br>(c) Write the SQL query to add a <b>Budget</b> column to the Movies table to store the cost of each movie in dollars. [3]</p>`, ms: '(a) CREATE DATABASE CinemaStar – no spaces in the name (1). (b) CREATE TABLE Movies ( (1) MovieID int AUTO_INCREMENT, (1) Title varchar(255), (1) Year date, Genre varchar(255), Duration int, (1) Country varchar(255), PRIMARY KEY (MovieID) (1) ); (c) ALTER TABLE Movies (1) ADD (1) Budget float; (1). Do not award the last mark if Budget is written without a data type; accept double.' },
          { id: 2, src: 'Paper 2, 2023, Q2(f)', marks: 2, html: '<p>Describe the SQL statement:</p><pre><code>ALTER TABLE Movies\nDROP COLUMN Country;</code></pre>', ms: 'Change the table Movies (1); delete field Country / remove column Country / delete the Country characteristic for each record (1).' },
          { id: 3, src: 'Paper 2, 2025, Q7(e)', marks: 3, html: `${supplyDB}<p>Write an SQL statement to create the structure of the table <b>Stores</b>.</p>`, ms: 'CREATE TABLE STORES (1) (Store_code int, Title varchar(20), Address varchar(20), Phone_number varchar(12), (1) PRIMARY KEY (Store_code)); (1) – or Store_code int PRIMARY KEY. Do not award “varchar” without length.' },
          { id: 4, src: 'Paper 2, 2024, Q3(e); 2022, Q2(c)', marks: 3, html: `${studentDB}<p>(a) Write an SQL statement to add the Gender field to the student_tbl table. [2] (b) Name one action that can be done to a table using the ALTER TABLE statement. [1]</p>`, ms: '(a) ALTER TABLE student_tbl (1) ADD Gender varchar(6); (1) – accept Boolean or string type. (b) Add / delete (drop) / modify columns in an existing table, change the name of the table (1).' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Correct CREATE TABLE for two linked tables with data types and sizes (3)', 'Primary key and foreign key declared correctly (2)', 'One ALTER TABLE command with an explanation of what it changes (1)', 'Explains the difference between DDL and DML with your own examples (2)'],
          variants: [
            '<b>Library.</b> Write SQL to create the tables <i>Reader(ReaderID, Name, Class)</i> and <i>Loan(LoanID, ReaderID, BookTitle, DateTaken)</i> with keys and a foreign key. Then add a column <i>DateReturned</i>. Explain every line and the difference between DDL and DML.',
            '<b>Gym.</b> Write SQL to create the tables <i>Trainer(TrainerID, Name, Phone)</i> and <i>Session(SessionID, TrainerID, Day, StartTime)</i> with keys and a foreign key. Then delete the column <i>Phone</i>. Explain every line and the difference between DDL and DML.',
            '<b>Pizzeria.</b> Write SQL to create the tables <i>Pizza(PizzaID, Name, Price)</i> and <i>OrderLine(OrderID, PizzaID, Quantity)</i> with a composite key and a foreign key. Then add a column <i>Spicy</i> (yes/no). Explain every line and the difference between DDL and DML.',
          ],
        },
      },

      /* ======================= 8. SQL DML ======================= */
      {
        id: 'a8', short: 'SQL DML', title: 'SQL: data manipulation (DML)',
        objectives: ['write SQL queries to select, insert, update and delete data (11.4.2.3)', 'use WHERE, ORDER BY, LIKE, BETWEEN and aggregate functions'],
        source: [['bzfar: SQL queries DML', 'http://www.bzfar.org/publ/database/relational_databases/sql_queries_dml/45-1-0-86']],
        theory: [
          `<h3>SELECT – reading data</h3><pre><code>SELECT FirstName, SecondName      -- which columns (* = all)
FROM student_tbl                  -- which table
WHERE Grade = 10                  -- which rows
ORDER BY SecondName ASC;          -- sort (ASC – A→Z, DESC – Z→A)</code></pre>
           <p>Conditions in WHERE: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>AND</code>, <code>OR</code>, <code>NOT</code>,<br><code>Price BETWEEN 100 AND 500</code>, <code>City IN ('Astana','Almaty')</code>, <code>Name LIKE 'A%'</code> (starts with A; <code>%</code> = any characters, <code>_</code> = one character).</p>`,
          { check: { id: 'a8c1', t: 'order', q: 'Put the clauses of a SELECT query in the correct order.', o: ['SELECT', 'FROM', 'WHERE', 'ORDER BY'] } },
          `<h3>INSERT, UPDATE, DELETE – changing data</h3><pre><code>INSERT INTO student_tbl (StudentID, FirstName, SecondName, Grade)
VALUES ('004', 'Daniyar', 'Nurlanov', 11);

UPDATE student_tbl
SET SecondName = 'Armankyzy'
WHERE StudentID = '002';

UPDATE Products SET Price_tg = Price_tg * 1.1;   -- all prices +10%

DELETE FROM student_tbl WHERE Grade = 12;</code></pre>`,
          meme('UPDATE … SET … without WHERE', '😇➡️😱', 'Every row is changed', 'WHERE decides WHICH rows'),
          `<h3>Aggregate functions</h3><p><code>COUNT(*)</code> – number of rows, <code>SUM(x)</code>, <code>AVG(x)</code>, <code>MIN(x)</code>, <code>MAX(x)</code>. With <code>GROUP BY</code> they are calculated for each group; <code>HAVING</code> filters groups:</p>
           <pre><code>SELECT Store_code, SUM(Product_count) AS Total
FROM Deliveries
GROUP BY Store_code
HAVING SUM(Product_count) &gt; 50;</code></pre>`,
          { check: { id: 'a8c2', t: 'mcq', q: 'Which query shows all students of grade 10?', o: ['SELECT student_tbl WHERE Grade=10', 'SELECT * FROM student_tbl WHERE Grade=10', 'GET * FROM student_tbl IF Grade=10', 'SELECT * WHERE Grade=10 FROM student_tbl'], a: 1 } },
          { check: { id: 'a8c3', t: 'tf', q: '<code>Name LIKE \'%ov\'</code> finds names that end with “ov”.', a: true } },
        ],
        practice: [
          { id: 'a8p1', t: 'fill', q: 'Complete: <code>SELECT * FROM Deliveries WHERE Store_code = 88 ________ Delivery_date;</code> (sort by date)', a: ['order by'] },
          { id: 'a8p2', t: 'mcq', q: 'Which query increases all prices by 10%?', o: ['UPDATE Products SET Price_tg = Price_tg + 10;', 'UPDATE Products SET Price_tg = 1.1 * Price_tg;', 'ALTER TABLE Products Price_tg * 1.1;', 'SELECT Price_tg * 1.1 FROM Products;'], a: 1, hints: ['10% more = multiply by 1.1', 'Only UPDATE changes the stored data.'] },
          { id: 'a8p3', t: 'order', q: 'Arrange the UPDATE query that changes the title “Informatika 11” to “Computer Science 11”.', o: ['UPDATE Titles', "SET title = 'Computer Science 11'", "WHERE title = 'Informatika 11';"] },
          { id: 'a8p4', t: 'mcq', q: 'What does <code>SELECT COUNT(*) FROM Titles WHERE price &lt; 2000;</code> return?', o: ['all cheap books', 'the number of books that cost less than 2000', 'the total price', 'the cheapest book'], a: 1 },
          { id: 'a8p5', t: 'match', q: 'Match the task to the command.', o: [['add a new record', 'INSERT INTO'], ['change existing records', 'UPDATE'], ['remove records', 'DELETE FROM'], ['show records', 'SELECT']] },
          { id: 'a8p6', t: 'fill', q: 'Write the condition that selects prices from 100 to 500 inclusive: <code>WHERE Price ________</code>', a: ['between 100 and 500', 're:^\\s*between\\s+100\\s+and\\s+500\\s*$', '>= 100 and price <= 500', 're:^\\s*>=\\s*100\\s+and\\s+price\\s*<=\\s*500\\s*$'] },
        ],
        trainers: [{ name: 'SQL DML trainer', url: TR + '/dml', what: 'SELECT with conditions and sorting, INSERT, UPDATE, DELETE.' }, { name: 'Aggregate functions trainer', url: TR + '/agg', what: 'MIN, MAX, COUNT, SUM, AVG, GROUP BY, HAVING – 17 steps.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2024, Q3(b), (d)', marks: 5, html: `${studentDB}<p>(b) Write an SQL statement to select all students in grade 10. [3]<br>(d) Write an SQL statement to change the second name of student Aiman to Armankyzy. [2]</p>`, ms: '(b) SELECT * (1) FROM student_tbl (1) WHERE Grade=10 (1). (d) UPDATE student_tbl (1) SET SecondName = “Armankyzy” WHERE StudentID = 003 (1) [official MS; the correct ID of Aiman in the table is 002].' },
          { id: 2, src: 'Paper 2, 2023, Q3(c)–(d)', marks: 5, html: `${booksDB}<p>(c) Explain the term “DML” in a MySQL database. [2]<br>(d) Write an SQL statement to change all titles “Informatika 11” to “Computer Science 11”. [3]</p>`, ms: '(c) Data Manipulation Language (1); responsible for all types of data modification in a database (1); examples: SELECT, UPDATE, INSERT, DELETE (1) – max 2. (d) UPDATE Titles (1) SET title = “Computer Science 11” (1) WHERE title = “Informatika 11”; (1).' },
          { id: 3, src: 'Paper 2, 2025, Q7(d), (f)', marks: 6, html: `${supplyDB}<p>(d) Prices of all products went up by 10%. Create an SQL query that will change this data. [2]<br>(f) Create an SQL query to display all deliveries to Store_code 88, sorted by date. [4]</p>`, ms: '(d) UPDATE Products (1) SET Price_tg = 1.1 * Price_tg; (1). (f) SELECT * (1) FROM Deliveries (1) WHERE Store_code = ‘88’ (1) ORDER BY Delivery_date ASC; (1).' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Four correct queries: SELECT with WHERE and ORDER BY, INSERT, UPDATE, DELETE (4)', 'One query with an aggregate function (and GROUP BY) (2)', 'Each query is explained in a sentence: what it does and which rows it affects (2)'],
          variants: [
            `<b>Products table.</b> ${tbl(['ProductID', 'Name', 'Category', 'Price', 'Stock'], [['1', 'Pen', 'Stationery', '150', '300'], ['2', 'Notebook', 'Stationery', '450', '120'], ['3', 'Backpack', 'Bags', '9900', '15']])} Write and explain: products cheaper than 500 sorted by price; add a new product; increase the price of Bags by 5%; delete products with Stock = 0; the average price per category.`,
            `<b>Students table.</b> ${tbl(['ID', 'Name', 'Class', 'Points', 'City'], [['1', 'Asel', '11C', '87', 'Astana'], ['2', 'Bauyrzhan', '11H', '74', 'Kosshy'], ['3', 'Kamila', '11C', '92', 'Astana']])} Write and explain: students of 11C sorted by points (highest first); add a new student; add 5 points to everyone from Kosshy; delete students with fewer than 40 points; the number of students in each class.`,
            `<b>Flights table.</b> ${tbl(['FlightNo', 'From', 'To', 'Date', 'Price', 'Seats'], [['KC851', 'Astana', 'Almaty', '2026-12-20', '32000', '12'], ['DV707', 'Astana', 'Shymkent', '2026-12-21', '28000', '0']])} Write and explain: flights from Astana sorted by date; add a new flight; reduce the price of flights to Almaty by 10%; delete flights with no seats; the cheapest price for each destination.`,
          ],
        },
      },

      /* ======================= 9. SELECT from several tables ======================= */
      {
        id: 'a9', short: 'JOIN', title: 'SQL: SELECT from several tables',
        objectives: ['use SELECT to retrieve data from multiple tables (11.4.2.4)', 'write join conditions that match foreign keys to primary keys'],
        source: [['bzfar: SQL. SELECT from several tables', 'https://www.bzfar.org/11-12/sql/sql-select-multiple-tables.html']],
        theory: [
          `<h3>Why join tables?</h3><p>After normalisation the data is spread over several tables. A <b>results</b> table stores only <i>student_id</i>, <i>workshop_id</i> and <i>score</i> – the names and titles are in other tables. To show “name – workshop – score” we <b>join</b> the tables on matching key columns.</p>
           ${tbl(['student_id', 'student_name', 'grade_level'], [['5', 'Aidana', '11'], ['8', 'Timur', '11'], ['13', 'Mira', '10']], [0])}
           ${tbl(['student_id', 'workshop_id', 'score'], [['5', '3', '18'], ['8', '3', '15'], ['5', '7', '20']], [0, 1])}
           ${tbl(['workshop_id', 'title'], [['3', 'Robotics'], ['7', 'Web design']], [0])}`,
          `<h3>Join with WHERE</h3><p>List the tables in FROM and write the <b>join condition</b> in WHERE: the foreign key = the primary key it refers to. Write columns as <code>table.column</code>:</p>
           <pre><code>SELECT students.student_name, workshops.title, results.score
FROM students, results, workshops
WHERE results.student_id  = students.student_id
  AND results.workshop_id = workshops.workshop_id;</code></pre>
           <p><b>Three tables need two conditions</b> (one for each link). If you forget one, every row is combined with every row of the other table (a <b>cross join</b>) – 3 results × 2 workshops = 6 rows with wrong titles.</p>`,
          meme('Forgot the join condition', '🌀📈', 'The result has 16 rows instead of 4', 'every row met every row'),
          `<h3>INNER JOIN</h3><p>The same query with the <code>JOIN … ON</code> syntax (used in the Database trainer). Short <b>aliases</b> make it shorter:</p>
           <pre><code>SELECT s.student_name, w.title, r.score
FROM results r
INNER JOIN students  s ON r.student_id  = s.student_id
INNER JOIN workshops w ON r.workshop_id = w.workshop_id
WHERE r.score &gt;= 15
ORDER BY r.score DESC;</code></pre>
           <p>An inner join shows only rows that have a match in both tables – a student without results does not appear.</p>`,
          { check: { id: 'a9c1', t: 'mcq', q: 'How many join conditions are needed to join 3 tables in a chain?', o: ['1', '2', '3', 'none'], a: 1 } },
          { check: { id: 'a9c2', t: 'fill', q: 'Complete the join condition for Publishers and Titles: <code>WHERE Titles.pub_ID = ________</code>', a: ['Publishers.pub_ID'] } },
        ],
        practice: [
          { id: 'a9p1', t: 'mcq', q: 'Books database: which query shows the title of each book and the name of its publisher?', o: ['SELECT title, pub_name FROM Titles, Publishers;', 'SELECT title, pub_name FROM Titles, Publishers WHERE Titles.pub_ID = Publishers.pub_ID;', 'SELECT title, pub_name FROM Titles WHERE pub_ID = pub_name;', 'SELECT * FROM Titles JOIN pub_name;'], a: 1, hints: ['Without a join condition you get a cross join.'] },
          { id: 'a9p2', t: 'tf', q: 'An INNER JOIN also shows students who have no rows in the results table.', a: false },
          { id: 'a9p3', t: 'order', q: 'Café: arrange the query that shows the names of dishes in bill 15.', o: ['SELECT Dishes.DishName', 'FROM Dishes, Orders', 'WHERE Orders.DishID = Dishes.DishID', 'AND Orders.BillID = 15;'] },
          { id: 'a9p4', t: 'fill', q: 'Complete: <code>FROM results r INNER JOIN students s ____ r.student_id = s.student_id</code>', a: ['on'] },
          { id: 'a9p5', t: 'mcq', q: 'Why do we write <code>results.student_id</code> instead of just <code>student_id</code>?', o: ['It is faster', 'The column exists in two tables, so we must say which table it comes from', 'It creates a foreign key', 'It sorts the result'], a: 1 },
        ],
        trainers: [{ name: 'Database trainer – INNER JOIN', url: TR + '/db?start=join', what: 'Opens straight at Task 4: the tables are already created and filled, you write INNER JOIN queries with 2 and 3 tables and GROUP BY. Want the whole trainer (normalisation → DDL → DML → JOIN)? Press “Start from the beginning” there – you get the other database example.' }],
        exam: [
          { id: 1, src: 'Paper 2, 2022, Q2(b)', marks: 5, html: `${cafe}<p>Write an SQL statement that shows all the dishes that were ordered on May 15, 2022.</p>`, ms: 'SELECT Dishes.DishName FROM Dishes, Bills, Orders WHERE Bills.Date = #5/15/2022# AND Orders.BillID = Bills.BillID AND Dishes.DishID = Orders.DishID; or the same with JOIN … ON. 1 mark if at least the structure SELECT FROM WHERE is present; accept correct inner/left/right/full joins; 1 mark for two correct relationship conditions.<br><img class="examimg" src="/img/ms-erd-2022.png" alt="ERD">' },
          { id: 2, src: 'Paper 2, 2023, Q3(e)', marks: 5, html: `${booksDB}<p>Write an SQL statement to select all books’ titles and prices of publisher “Mektep” which cost less than 2000 tenge.</p>`, ms: 'SELECT title, price (1) FROM Titles (1) WHERE price &lt; 2000 (1) AND (1) pub_ID = 101; (1). Accept other syntactically correct queries (e.g. a join with Publishers and pub_name = “Mektep”).' },
        ],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Describes the tables and which key links them (2)', 'Writes two correct multi-table queries (one with 2 tables, one with 3 tables) (4)', 'Explains each join condition and what happens without it (2)'],
          variants: [
            '<b>School library:</b> <code>Reader(ReaderID, Name, Class)</code>, <code>Book(BookID, Title, Author)</code>, <code>Loan(LoanID, ReaderID, BookID, DateTaken)</code>. Write queries: (1) titles of the books taken by readers of 11C; (2) name of the reader, title and date of every loan after 1 December. Explain the join conditions.',
            '<b>Online shop:</b> <code>Customer(CustomerID, Name, City)</code>, <code>Product(ProductID, Name, Price)</code>, <code>OrderLine(OrderID, CustomerID, ProductID, Quantity)</code>. Write queries: (1) names of customers from Astana with their order IDs; (2) customer name, product name and quantity for orders with quantity &gt; 2. Explain the join conditions.',
            '<b>School olympiad:</b> <code>Student(StudentID, Name, Class)</code>, <code>Olympiad(OlympiadID, Subject, Date)</code>, <code>Result(StudentID, OlympiadID, Score)</code>. Write queries: (1) subjects of the olympiads in which Class 11H took part; (2) student name, subject and score for scores above 80 sorted by score. Explain the join conditions.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.2A ======================= */
    test: {
      id: 't2a', title: 'Unit test 11.2A: Information systems', minutes: 40,
      questions: [
        { id: 't2a01', t: 'mcq', q: 'One row of a table that contains all the data about one entity is a…', o: ['field', 'record', 'key', 'index'], a: 1 },
        { id: 't2a02', t: 'mcq', q: 'Which field is the best primary key for a table of citizens of Kazakhstan?', o: ['Surname', 'Date of birth', 'IIN', 'City'], a: 2 },
        { id: 't2a03', t: 'tf', q: 'A composite key consists of two or more fields that together identify a record.', a: true },
        { id: 't2a04', t: 'mcq', q: 'In <code>Titles(title_ID, title, category, pub_ID, price)</code>, pub_ID is…', o: ['the primary key', 'a foreign key', 'a composite key', 'an attribute without any role'], a: 1 },
        { id: 't2a05', t: 'match', q: 'Match the field to the data type.', o: [['Product_code AS123', 'VARCHAR'], ['Domestic_producer', 'BOOLEAN'], ['Delivery_date', 'DATE'], ['Product_count', 'INT']] },
        { id: 't2a06', t: 'mcq', q: 'Why is a phone number stored as text?', o: ['Text uses less memory', 'We do not calculate with it and it may start with + or 0', 'INT cannot be sorted', 'Text is faster'], a: 1 },
        { id: 't2a07', t: 'multi', q: 'Which items are included in a data dictionary?', o: ['field name', 'data type', 'validation rule', 'the values of all records', 'field size'], a: [0, 1, 2, 4] },
        { id: 't2a08', t: 'match', q: 'Match the rule to the check.', o: [['Age 12–19', 'Range check'], ['Email contains @', 'Character check'], ['IIN has 12 digits', 'Length check'], ['Field cannot be empty', 'Presence check']] },
        { id: 't2a09', t: 'mcq', q: 'Typing a new password twice is an example of…', o: ['validation', 'verification', 'normalisation', 'a lookup check'], a: 1 },
        { id: 't2a10', t: 'mcq', q: 'One mentor leads many workshops; each workshop has one mentor. The relationship is…', o: ['1:1', '1:M', 'M:N'], a: 1 },
        { id: 't2a11', t: 'mcq', q: 'How is a many-to-many relationship implemented in a relational database?', o: ['with a link table that has a composite key', 'by writing several values in one cell', 'with two primary keys in one table', 'it cannot be stored'], a: 0 },
        { id: 't2a12', t: 'match', q: 'Match the anomaly to its description.', o: [['Update anomaly', 'the same fact must be changed in many rows'], ['Insert anomaly', 'data cannot be added without unrelated data'], ['Delete anomaly', 'deleting a row loses other information']] },
        { id: 't2a13', t: 'mcq', q: 'A non-key field depends on another non-key field. This is a…', o: ['partial dependency – fix in 2NF', 'transitive dependency – fix in 3NF', 'repeating group – fix in 1NF', 'composite key'], a: 1 },
        { id: 't2a14', t: 'mcq', q: 'The field Country contains “USA, Louisiana”. The table breaks…', o: ['1NF', '2NF', '3NF', 'no rule'], a: 0 },
        { id: 't2a15', t: 'multi', q: 'Which commands are DDL?', o: ['CREATE TABLE', 'ALTER TABLE', 'DROP TABLE', 'UPDATE', 'SELECT'], a: [0, 1, 2] },
        { id: 't2a16', t: 'fill', q: 'Write the command that adds a column <i>Budget</i> of type FLOAT to the table Movies.', a: ['ALTER TABLE Movies ADD Budget FLOAT', 're:^alter\\s+table\\s+movies\\s+add\\s+(column\\s+)?budget\\s+(float|double)\\s*;?$'] },
        { id: 't2a17', t: 'order', q: 'Arrange the query: all deliveries to store 88 sorted by date.', o: ['SELECT *', 'FROM Deliveries', 'WHERE Store_code = 88', 'ORDER BY Delivery_date;'] },
        { id: 't2a18', t: 'mcq', q: 'Which query increases all prices by 10%?', o: ['UPDATE Products SET Price_tg = 1.1 * Price_tg;', 'SELECT Price_tg * 1.1 FROM Products;', 'ALTER TABLE Products ADD 10%;', 'INSERT INTO Products Price_tg * 1.1;'], a: 0 },
        { id: 't2a19', t: 'tf', q: 'DELETE FROM student_tbl; without WHERE deletes all records of the table.', a: true },
        { id: 't2a20', t: 'mcq', q: 'How many join conditions are needed in <code>FROM Dishes, Bills, Orders</code> (Orders links Bills and Dishes)?', o: ['0', '1', '2', '3'], a: 2 },
        { id: 't2a21', t: 'fill', q: 'Complete: <code>SELECT title, pub_name FROM Titles, Publishers WHERE Titles.pub_ID = ________;</code>', a: ['Publishers.pub_ID'] },
        { id: 't2a22', t: 'mcq', q: 'What does <code>SELECT COUNT(*) FROM Deliveries WHERE Store_code = 88;</code> show?', o: ['all deliveries of store 88', 'the number of deliveries to store 88', 'the total number of products delivered', 'the latest delivery'], a: 1 },
      ],
      written: [
        { html: `<p>(Paper 2, 2025, Q6(c)) Bring the table to third normal form (3NF). Write the resulting tables with their keys and show the foreign key.</p>${tbl(['CourseName', 'TeacherName', 'DateOfBirth'], [['Java', 'Karimov Arman', '23/12/1980'], ['Python', 'Karimov Arman', '23/12/1980'], ['English', 'Askarova Assel', '05/05/1992']])}`, marks: 3, min: 20, ms: 'Course table with primary key (1); Teacher table with primary key (1); relationship with foreign key (1). Example: Course(CourseID, CourseName, TeacherID), Teacher(TeacherID, TeacherName, DateOfBirth).' },
        { html: `<p>(Paper 2, 2023, Q3(e)) ${booksDB} Write an SQL statement to select all books’ titles and prices of publisher “Mektep” which cost less than 2000 tenge.</p>`, marks: 5, min: 10, ms: 'SELECT title, price (1) FROM Titles (1) WHERE price &lt; 2000 (1) AND (1) pub_ID = 101; (1). Accept other syntactically correct queries.' },
      ],
    },
  });
})();
