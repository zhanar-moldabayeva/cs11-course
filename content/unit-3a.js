/* Unit 11.3A Data presentation – content.
   Theory is written for this course following the NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3A.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const PLAN = ['NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3A', ''];
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;
  /* binary answer: spaces between digits are allowed, leading zeros optional when lz = true */
  const bin = (s, lz) => 're:^' + (lz ? '(0\\s*)*' : '') + s.replace(/\s/g, '').replace(lz ? /^0+/ : /$^/, '').split('').join('\\s*') + '$';

  const places = `<svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono,monospace" font-size="15">
    ${[128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => `<rect x="${10 + i * 67}" y="10" width="64" height="34" fill="#eef1f3" stroke="#111417"/><text x="${42 + i * 67}" y="32" text-anchor="middle">${v}</text><rect x="${10 + i * 67}" y="48" width="64" height="34" fill="${[1, 0, 1, 0, 1, 0, 1, 1][i] ? '#fde8e7' : '#fff'}" stroke="#111417"/><text x="${42 + i * 67}" y="71" text-anchor="middle" font-weight="700">${[1, 0, 1, 0, 1, 0, 1, 1][i]}</text>`).join('')}
    <text x="10" y="108" font-family="Inter,sans-serif" font-size="13" fill="#5a636b">128 + 32 + 8 + 2 + 1 = 171   →   1010 1011₂   →   AB₁₆</text></svg>`;
  const pixels = (() => { const g = ['0000000000', '0011001100', '0011001100', '0000000000', '0100000010', '0010000100', '0001111000', '0000000000']; let r = ''; g.forEach((row, y) => row.split('').forEach((c, x) => { r += `<rect x="${10 + x * 22}" y="${10 + y * 22}" width="22" height="22" fill="${c === '1' ? '#111417' : '#fff'}" stroke="#c3cad0"/>`; })); return `<svg viewBox="0 0 520 200" xmlns="http://www.w3.org/2000/svg" font-family="JetBrains Mono,monospace" font-size="13">${r}${g.map((row, y) => `<text x="250" y="${26 + y * 22}">${row}</text>`).join('')}<text x="350" y="60" font-family="Inter,sans-serif" fill="#5a636b">10 × 8 pixels</text><text x="350" y="80" font-family="Inter,sans-serif" fill="#5a636b">1 bit per pixel</text><text x="350" y="100" font-family="Inter,sans-serif" fill="#5a636b">0 = white, 1 = black</text><text x="350" y="130" font-family="Inter,sans-serif" font-weight="600">size = 10·8·1 = 80 bits</text><text x="350" y="150" font-family="Inter,sans-serif" font-weight="600">= 10 bytes</text></svg>`; })();
  const wave = (() => { let path = 'M20 90', pts = ''; for (let i = 0; i <= 480; i += 4) path += ` L${20 + i} ${90 - 60 * Math.sin(i / 38) * Math.cos(i / 140)}`; for (let i = 0; i <= 480; i += 32) { const y = 90 - 60 * Math.sin(i / 38) * Math.cos(i / 140); const q = 90 - Math.round((90 - y) / 15) * 15; pts += `<line x1="${20 + i}" y1="90" x2="${20 + i}" y2="${q}" stroke="#e8251a" stroke-width="2"/><circle cx="${20 + i}" cy="${q}" r="4" fill="#e8251a"/>`; } let grid = ''; for (let k = -4; k <= 4; k++) grid += `<line x1="20" x2="500" y1="${90 + k * 15}" y2="${90 + k * 15}" stroke="#eef1f3"/>`; return `<svg viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="12">${grid}<path d="${path}" fill="none" stroke="#111417" stroke-width="2"/>${pts}<text x="20" y="175" fill="#5a636b">black – analogue wave · red – samples taken at regular intervals (sampling rate) and rounded to the nearest level (resolution)</text></svg>`; })();

  window.COURSE = window.COURSE || { term: 'Term 3', units: [] };
  window.COURSE.units.push({
    id: '3a', code: '11.3A', term: 'Term 3', title: 'Data presentation',
    topics: [
      /* ======================= 1. Number systems ======================= */
      {
        id: 'd1', short: 'Number systems', title: 'Binary, decimal and hexadecimal',
        objectives: ['explain the difference between binary, decimal and hexadecimal number systems (11.1.1.1)', 'convert numbers between binary, decimal and hexadecimal (11.1.1.2)', 'explain the advantages of using hexadecimal numbers in computer systems (11.1.1.3)'],
        source: [PLAN],
        theory: [
          `<h3>Everything is 0 and 1</h3><p>One of von Neumann’s principles: a computer stores <b>all</b> data – numbers, text, pictures, sound – as sequences of <b>bits</b> (0 or 1). 8 bits = 1 <b>byte</b>. One byte can hold 2⁸ = 256 different values (0–255); two bytes – 65 536 values.</p>
           <p>A number system is a way of writing a number. The <b>value</b> of the number does not change – only how it looks.</p>${tbl(['System', 'Base', 'Digits', 'Place values', 'Example'], [
            ['Decimal (denary)', '10', '0–9', '…1000, 100, 10, 1', '171₁₀'],
            ['Binary', '2', '0, 1', '…128, 64, 32, 16, 8, 4, 2, 1', '10101011₂'],
            ['Hexadecimal', '16', '0–9, A=10, B=11, C=12, D=13, E=14, F=15', '…4096, 256, 16, 1', 'AB₁₆'],
          ])}`,
          fig(places, 'Place values of one byte'),
          { check: { id: 'd1c1', t: 'mcq', q: 'How many different values can one byte store?', o: ['8', '128', '255', '256'], a: 3, hints: ['2 to the power of 8.'], why: '2⁸ = 256 values, from 0 to 255.' } },
          `<h3>Decimal → binary</h3><p><b>Method 1 – divide by 2.</b> Divide repeatedly by 2 and write the remainders; read them <b>from the bottom up</b> (the first remainder is the least significant bit).<br>45 ÷ 2 = 22 r <b>1</b>, 22 ÷ 2 = 11 r <b>0</b>, 11 ÷ 2 = 5 r <b>1</b>, 5 ÷ 2 = 2 r <b>1</b>, 2 ÷ 2 = 1 r <b>0</b>, 1 ÷ 2 = 0 r <b>1</b> → <b>101101</b> = 0010 1101 in one byte.</p>
           <p><b>Method 2 – subtract place values.</b> Take the biggest place value that fits, put 1 there, subtract, continue: 171 − 128 = 43 − 32 = 11 − 8 = 3 − 2 = 1 − 1 = 0 → 1 under 128, 32, 8, 2, 1 → <b>1010 1011</b>.</p>
           <h3>Binary → decimal</h3><p>Add the place values where there is a 1: 1110 0110 = 128 + 64 + 32 + 4 + 2 = <b>230</b>.</p>`,
          { check: { id: 'd1c2', t: 'fill', q: 'Convert the binary integer 01011011 to denary (exam 2023).', a: ['91'], hints: ['64 + 16 + 8 + 2 + 1'] } },
          `<h3>Hexadecimal</h3><p>One hex digit is exactly <b>4 bits</b> (a nibble), so one byte = <b>2 hex digits</b>.</p>${tbl(['Bin', 'Hex', 'Bin', 'Hex'], [['0000', '0', '1000', '8'], ['0001', '1', '1001', '9'], ['0010', '2', '1010', 'A'], ['0011', '3', '1011', 'B'], ['0100', '4', '1100', 'C'], ['0101', '5', '1101', 'D'], ['0110', '6', '1110', 'E'], ['0111', '7', '1111', 'F']])}
           <p><b>Binary ↔ hex:</b> split the binary number into groups of 4 from the right: 0101 1011 → 5 B → <b>5B₁₆</b>. 1C9₁₆ → 0001 1100 1001.</p>
           <p><b>Decimal → hex:</b> divide by 16: 183 ÷ 16 = 11 r 7 → B and 7 → <b>B7</b>. Or convert to binary first and group: 183 = 1011 0111 = B7.<br><b>Hex → decimal:</b> 1C9 = 1·256 + 12·16 + 9 = <b>457</b>.</p>`,
          meme('Programmer counting on fingers', '🖐️🖐️ = 10?', 'No. 0x0A.', 'hexadecimal humour'),
          `<h3>Why hexadecimal?</h3><ul><li>It is <b>shorter</b> and easier for people to read, write and remember than long binary strings (one byte = 2 hex digits instead of 8 bits; octal would need 3 digits).</li><li>Fewer mistakes when writing and debugging code.</li><li>It converts to binary very easily (4 bits per digit).</li><li>Used for <b>colour codes</b> (#FF0000 = red), <b>memory addresses</b>, <b>MAC addresses</b> (00:1A:2B:…), error codes and machine code dumps.</li></ul>`,
          { check: { id: 'd1c3', t: 'multi', q: 'Which are advantages of hexadecimal (exam 2022)?', o: ['every byte can be shown with just 2 hex digits', 'shorter code – easier to write and debug', 'it takes less memory inside the computer', 'used for colours, memory addresses and error codes'], a: [0, 1, 3], why: 'The number takes the same memory in any system – hexadecimal only makes it easier for humans.' } },
        ],
        practice: [
          { id: 'd1p1', t: 'fill', q: 'Convert 171₁₀ to binary (8 bits).', a: [bin('10101011')] },
          { id: 'd1p2', t: 'fill', q: 'Convert 1110 0110₂ to denary.', a: ['230'] },
          { id: 'd1p3', t: 'fill', q: 'Convert 183₁₀ to hexadecimal (exam 2025).', a: ['b7', 'b716', 're:^0x\\s*b7$'] },
          { id: 'd1p4', t: 'fill', q: 'Convert 92₁₀ to hexadecimal (exam 2024).', a: ['5c', '5c16'] },
          { id: 'd1p5', t: 'fill', q: 'Convert 1C9₁₆ to denary.', a: ['457'] },
          { id: 'd1p6', t: 'fill', q: 'Convert 3F₁₆ to binary (8 bits).', a: [bin('00111111', true)] },
          { id: 'd1p7', t: 'match', q: 'Match the equal values.', o: [['255₁₀', 'FF₁₆'], ['1010₂', 'A₁₆'], ['16₁₀', '10₁₆'], ['1111 0000₂', 'F0₁₆']] },
          { id: 'd1p8', t: 'tf', q: 'A number written in hexadecimal takes less memory in the computer than the same number in binary.', a: false },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q1(a)–(b)', marks: 2, html: '<p>Data is represented using binary in computer systems. A computer register has the following binary number stored in it: <code>01011011</code></p><p>(a) Convert the binary integer to denary. [1]<br>(b) Convert the binary integer to hexadecimal. [1]</p>', ms: '(a) Denary: 64+16+8+2+1 = 91 [1]. (b) Hexadecimal: 5B [1]. 1 mark for correct answer only.' },
          { id: 2, src: 'Paper 1, 2024, Q1(a); Paper 1, 2025, Q1(a)', marks: 3, html: '<p>(a) Convert the number 92₁₀ into: (i) octal [1]; (ii) hexadecimal [1].<br>(b) Convert the denary number 183 to a hexadecimal number. [1]</p>', ms: '(a)(i) 134₈ (1); (ii) 5C₁₆ (1). (b) B7₁₆ (1).' },
          { id: 3, src: 'Paper 1, 2022, Q1(a)', marks: 1, html: '<p>Give one advantage of using hexadecimal numbers in a computer system over using octal numbers.</p>', ms: 'A hexadecimal digit is more suitable as every byte can be represented by 2 hex digits, but 3 octal digits for each byte / simpler, faster to write code and debug in hexadecimal as the same code contains a shorter set of digits / hexadecimal is used in coding of colours, errors, memory addressing (1).' },
        ],
        homework: {
          marks: 10, minWords: 80,
          rubric: ['Four conversions correct with full working shown (4)', 'Both methods of decimal → binary shown and compared (2)', 'Hex colour code decoded into three decimal values (2)', 'Two advantages of hexadecimal explained (2)'],
          variants: [
            '<b>Variant A.</b> (1) Convert 200 to binary using both methods and say which you prefer and why. (2) Convert 1011 1101₂ to denary and to hex. (3) Convert 2F₁₆ to binary and denary. (4) Convert 875 to binary (2 bytes) and hex. (5) The colour #1E90FF – write the red, green and blue values in denary. (6) Explain two advantages of hexadecimal.',
            '<b>Variant B.</b> (1) Convert 157 to binary using both methods and say which you prefer and why. (2) Convert 0110 1110₂ to denary and to hex. (3) Convert C4₁₆ to binary and denary. (4) Convert 600 to binary (2 bytes) and hex. (5) The colour #FFA07A – write the red, green and blue values in denary. (6) Explain two advantages of hexadecimal.',
            '<b>Variant C.</b> (1) Convert 99 to binary using both methods and say which you prefer and why. (2) Convert 1100 1001₂ to denary and to hex. (3) Convert 7B₁₆ to binary and denary. (4) Convert 1000 to binary (2 bytes) and hex. (5) The colour #32CD32 – write the red, green and blue values in denary. (6) Explain two advantages of hexadecimal.',
          ],
        },
      },

      /* ======================= 2. Binary arithmetic ======================= */
      {
        id: 'd2', short: 'Binary arithmetic', title: 'Binary addition, multiplication and negative numbers',
        objectives: ['perform arithmetic operations of addition and multiplication with binary numbers (11.1.1.4)', 'represent negative numbers in two’s complement (extension, used in exam papers)'],
        source: [PLAN],
        theory: [
          `<h3>Binary addition rules</h3>${tbl(['Sum', 'Result', 'Write', 'Carry'], [['0 + 0', '0', '0', '0'], ['0 + 1', '1', '1', '0'], ['1 + 1', '2 = 10₂', '0', '1'], ['1 + 1 + 1 (with carry)', '3 = 11₂', '1', '1']])}
           <p>Add from right to left, exactly like column addition in decimal:</p><pre><code>   carry  1 1 1   1
          1 0 1 0 1 0 1 0   (170)
        + 1 0 1 1 1 0 0 1   (185)
        -----------------
        1 0 1 1 0 0 0 1 1   (355)</code></pre>
           <p>The answer needs <b>9 bits</b>, but a byte has only 8. The extra bit is lost: this is called <b>overflow</b>. In an 8-bit register the result is <b>0110 0011</b> (= 99), which is wrong – the true answer 355 is bigger than 255.</p>`,
          { check: { id: 'd2c1', t: 'fill', q: 'Add 0110 + 0011 in binary.', a: [bin('1001', true)], hints: ['6 + 3 = 9'] } },
          { check: { id: 'd2c2', t: 'mcq', q: 'When does overflow happen in an 8-bit register?', o: ['when the result is greater than 255', 'when the result is 0', 'when you add two even numbers', 'when you use hexadecimal'], a: 0 } },
          `<h3>Binary multiplication</h3><p>Multiply by each digit of the bottom number (×1 = copy, ×0 = zeros), shifting one place left each time, then add:</p><pre><code>        1 1 1 1     (15)
      ×   1 1 1     (7)
      ---------
        1 1 1 1
      1 1 1 1 .
  + 1 1 1 1 . .
  -------------
  1 1 0 1 0 0 1     (105)</code></pre><p>Shortcut: multiplying by 2 (10₂) shifts all bits one place left: 101 × 10 = 1010.</p>`,
          meme('Binary multiplication', '✖️ 0 → 0000', '✖️ 1 → copy it. That’s the whole table.', 'easier than the decimal times table'),
          `<h3>Negative numbers – two’s complement</h3><p>The <b>most significant bit</b> (leftmost) shows the sign: 0 = positive, 1 = negative. One signed byte stores −128 … 127.</p>
           <p><b>To write −15:</b> 1) write +15: 0000 1111; 2) <b>invert</b> every bit (one’s complement, “reverse code”): 1111 0000; 3) <b>add 1</b>: <b>1111 0001</b>.</p>
           <p><b>Subtraction = adding a negative:</b> 23 − 14 = 0001 0111 + 1111 0010 = (1) 0000 1001 = 9 (the carry out of the 8th bit is ignored).</p>
           <p><b>Reading a negative byte:</b> 1011 0001 → as unsigned it is 177; as two’s complement it is 177 − 256 = <b>−79</b> (or: invert + 1 → 0100 1111 = 79, so −79).</p>`,
          { check: { id: 'd2c3', t: 'fill', q: 'Write −15 as an 8-bit two’s complement integer (exam 2024).', a: [bin('11110001')], hints: ['+15 = 0000 1111 → invert → add 1'] } },
        ],
        practice: [
          { id: 'd2p1', t: 'fill', q: 'Add 1011 + 0110 in binary.', a: [bin('10001')] },
          { id: 'd2p2', t: 'fill', q: 'Multiply 101 × 11 in binary.', a: [bin('1111')] },
          { id: 'd2p3', t: 'fill', q: 'Multiply 1111 × 111 in binary (exam 2025).', a: [bin('1101001')] },
          { id: 'd2p4', t: 'fill', q: 'Add 1010 1010 + 1011 1001 in an 8-bit format (ignore overflow) (exam 2025).', a: [bin('01100011', true)] },
          { id: 'd2p5', t: 'fill', q: 'Write −120 as an 8-bit two’s complement integer.', a: [bin('10001000')] },
          { id: 'd2p6', t: 'mcq', q: 'The byte 1011 0001 is a two’s complement integer. Its value is…', o: ['177', '−79', '−49', '79'], a: 1 },
          { id: 'd2p7', t: 'tf', q: 'Shifting a binary number one place to the left multiplies it by 2.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2025, Q1(b)–(d)', marks: 6, html: '<p>(b) Perform the addition using an 8-bit binary integer format: <code>10101010 + 10111001</code> [2]<br>(c) Perform the binary multiplication: <code>1111 * 111</code>. Show all your working. [2]<br>(d) The byte value <code>1 0 1 1 0 0 0 1</code> is stored as an unsigned binary integer. (i) Show the decimal value of the number. [1] (ii) Identify what the decimal value will be if it is represented as a two’s complement binary integer. [1]</p>', ms: '(b) (1)01100011 – 1 mark for answer, 1 mark for 8-bit format (omission of overflow). (c) 1111 × 111: 1111 + 11110 + 111100 = 1101001 – 1 mark for solution, 1 mark for result. (d)(i) 177₁₀ (1); (ii) −79₁₀ (1).' },
          { id: 2, src: 'Paper 1, 2024, Q1(b)–(c)', marks: 6, html: '<p>(b) Represent the denary number –15 as an 8-bit two’s complement binary integer. Show your working. [3]<br>(c) Subtract 14₁₀ from 23₁₀ using binary code. [3]</p>', ms: '(b) Step 1: binary of 15 is 0000 1111 (1); Step 2: one’s complement 1111 0000 (1); Step 3: two’s complement (add 1) 1111 0001 (1). (c) 23 = 0001 0111 (1); −14 = 1111 0010 (1); 0001 0111 + 1111 0010 = 1 0000 1001 (1). Alternative: 23 = 10111, 14 = 1110, 10111 – 1110 = 1001.' },
          { id: 3, src: 'Paper 1, 2023, Q1(c)', marks: 3, html: '<p>Perform subtraction of 8-bit binary number <code>00100111</code> from <code>01001001</code> using two’s complement. Show your working.</p>', ms: 'Negative equivalent of 00100111 in two’s complement: 11011001 (1); 01001001 + 11011001 = 1 00100010 (1); result 00100010 without the overflow bit (1). Accept 0100010.' },
        ],
        homework: {
          marks: 10, minWords: 60,
          rubric: ['Two additions with carries shown, overflow identified where it happens (3)', 'Two multiplications with partial products (3)', 'Negative number in two’s complement with all three steps (2)', 'Each answer checked in the Programmer calculator and the check described (2)'],
          variants: [
            '<b>Variant A.</b> (1) 0110 1101 + 0011 0110; (2) 1100 1000 + 0101 0101 (8-bit – is there overflow?); (3) 1011 × 101; (4) 1110 × 11; (5) write −37 in two’s complement; (6) check all answers in the Windows calculator in Programmer mode and describe how you checked.',
            '<b>Variant B.</b> (1) 0101 0111 + 0010 1011; (2) 1001 1001 + 1110 0001 (8-bit – is there overflow?); (3) 1101 × 110; (4) 1001 × 111; (5) write −52 in two’s complement; (6) check all answers in the Windows calculator in Programmer mode and describe how you checked.',
            '<b>Variant C.</b> (1) 0011 1100 + 0101 1010; (2) 1111 0000 + 0001 0001 (8-bit – is there overflow?); (3) 1110 × 101; (4) 1011 × 11; (5) write −100 in two’s complement; (6) check all answers in the Windows calculator in Programmer mode and describe how you checked.',
          ],
        },
      },

      /* ======================= 3. Images ======================= */
      {
        id: 'd3', short: 'Images', title: 'Bitmap images: pixels, resolution, colour depth',
        objectives: ['explain how bitmaps are represented in terms of number of pixels, resolution and colour depth (11.1.1.5)', 'calculate the size of a bitmap image file (11.1.1.6)'],
        source: [PLAN],
        theory: [
          `<h3>Raster and vector graphics</h3>${tbl(['', 'Raster (bitmap)', 'Vector'], [['Made of', 'a grid of coloured <b>pixels</b>', 'shapes described by formulas: lines, curves, fills'], ['Formats', 'BMP, PNG, JPEG, GIF', 'SVG, AI, EPS, CDR'], ['Scaling', 'becomes blocky (pixelated) when enlarged', 'scales to any size without losing quality'], ['Best for', 'photos, realistic images', 'logos, icons, diagrams, fonts'], ['Editors', 'Paint, Photoshop, GIMP', 'Illustrator, Inkscape, CorelDRAW']])}`,
          `<h3>How a bitmap is stored</h3><ul><li><b>Pixel</b> – the smallest element of the image; each pixel has one colour stored as a binary number.</li><li><b>Resolution</b> – the number of pixels: width × height (e.g. 1920 × 1080). More pixels → more detail → bigger file.</li><li><b>Colour depth</b> (bit depth) – the number of bits used for the colour of one pixel. With <i>n</i> bits you get <b>2ⁿ colours</b>: 1 bit → 2 colours, 4 bits → 16, 8 bits → 256, 24 bits (“true colour”, 8 bits each for R, G, B) → 16 777 216.</li></ul>`,
          fig(pixels, 'A 1-bit bitmap: every pixel is one bit'),
          { check: { id: 'd3c1', t: 'match', q: 'Match the colour depth to the number of colours.', o: [['1 bit', '2 colours'], ['4 bits', '16 colours'], ['8 bits', '256 colours'], ['24 bits', 'about 16.7 million colours']] } },
          `<h3>File size</h3><p><b>Size (bits) = width × height × colour depth</b>. Then divide by 8 for bytes, by 1024 for KB, again by 1024 for MB.</p>
           <p><b>Example:</b> 1024 × 768 pixels, 256 colours. 256 = 2⁸ → 8 bits. 1024 · 768 · 8 = 6 291 456 bits ÷ 8 = 786 432 bytes ÷ 1024 = <b>768 KB</b>.</p>
           <p><b>Reverse task:</b> an image 100 × 100 takes 5000 bytes. 5000 · 8 = 40 000 bits ÷ 10 000 pixels = 4 bits → 2⁴ = <b>16 colours</b>.</p>
           <p>The <i>content</i> does not matter: a house or a flower with the same size and colour depth gives the same uncompressed file size. Real files are also slightly bigger because of the <b>header</b> (metadata: width, height, colour depth, date).</p>`,
          meme2('Doubling the colour depth from 8 to 16 bits', ['📷 the photo', 'looks a bit smoother'], ['💾 the file', 'becomes TWICE as big'], ''),
          `<h3>Compression</h3><ul><li><b>Lossless</b> (PNG, GIF, ZIP) – the file is made smaller but the original can be restored exactly. Good for text, diagrams, screenshots.</li><li><b>Lossy</b> (JPEG) – removes detail the eye hardly notices; much smaller files, but quality is lost permanently. Good for photos on websites.</li></ul>`,
          { check: { id: 'd3c2', t: 'fill', q: 'An image is 640 × 480 pixels with a colour depth of 16 bits. What is its size in KB?', a: ['600', '600kb', '600 kb'], hints: ['640 · 480 · 16 bits ÷ 8 ÷ 1024'] } },
        ],
        practice: [
          { id: 'd3p1', t: 'fill', q: 'How many bits of colour depth are needed for 64 colours?', a: ['6'] },
          { id: 'd3p2', t: 'fill', q: 'A 10 × 8 image uses 1 bit per pixel. Size in bytes?', a: ['10'] },
          { id: 'd3p3', t: 'fill', q: 'A 512 × 512 image with 256 colours. Size in KB?', a: ['256', '256kb', '256 kb'] },
          { id: 'd3p4', t: 'fill', q: 'A 100 × 100 image takes 5000 bytes. How many colours can it have?', a: ['16'] },
          { id: 'd3p5', t: 'mcq', q: 'Which change makes a bitmap file bigger?', o: ['reducing colour depth', 'increasing resolution', 'converting to black and white', 'using JPEG compression'], a: 1 },
          { id: 'd3p6', t: 'match', q: 'Raster or vector?', o: [['A company logo that must print on a huge banner', 'vector'], ['A holiday photo', 'raster (bitmap)']] },
          { id: 'd3p7', t: 'tf', q: 'Lossy compression lets you restore the original image exactly.', a: false },
        ],
        trainers: null,
        exam: [],
        homework: {
          marks: 10, minWords: 120,
          rubric: ['Three file-size calculations with units converted correctly (3)', 'Reverse task (colours from size) solved (2)', 'Experiment in Paint: real file size compared with the calculation and the difference explained (3)', 'Raster vs vector choice justified for the given use (2)'],
          variants: [
            '<b>Variant A.</b> Calculate the size in KB of: (1) 800 × 600, 24-bit; (2) 1024 × 1024, 16 colours; (3) 200 × 150, 1-bit. (4) An image 256 × 128 takes 16 KB – how many colours? (5) Draw a 100 × 100 picture in Paint, save it as 24-bit BMP, compare the real file size with your calculation and explain the difference. (6) Raster or vector for a school logo on T-shirts? Justify.',
            '<b>Variant B.</b> Calculate the size in KB of: (1) 1280 × 720, 24-bit; (2) 640 × 640, 256 colours; (3) 320 × 240, 2 colours. (4) An image 512 × 256 takes 64 KB – how many colours? (5) Draw a 200 × 100 picture in Paint, save it as 256-colour BMP, compare the real file size with your calculation and explain the difference. (6) Raster or vector for a photo gallery website? Justify.',
            '<b>Variant C.</b> Calculate the size in KB of: (1) 1920 × 1080, 24-bit (in MB too); (2) 400 × 300, 16 bits; (3) 128 × 128, 16 colours. (4) An image 1024 × 512 takes 256 KB – how many colours? (5) Draw a 150 × 150 picture in Paint, save it as 16-colour BMP, compare the real file size with your calculation and explain the difference. (6) Raster or vector for icons in a mobile app? Justify.',
          ],
        },
      },

      /* ======================= 4. Text ======================= */
      {
        id: 'd4', short: 'Text', title: 'Text: ASCII and Unicode',
        objectives: ['compare Unicode and ASCII (11.1.1.7)', 'calculate the number of bytes required to store a text fragment (11.1.1.8)'],
        source: [PLAN],
        theory: [
          `<h3>Character sets</h3><p>A <b>character set</b> is a table that gives every character a number (<b>code</b>); the computer stores the code in binary.</p>${tbl(['', 'ASCII', 'Unicode'], [
            ['Bits per character', '7 bits (extended ASCII – 8 bits = 1 byte)', '8–32 bits: UTF-8 uses 1–4 bytes, UTF-16 uses 2 or 4 bytes, UTF-32 uses 4 bytes'],
            ['Number of characters', '128 (extended – 256)', 'more than 1 million possible code points (about 150 000 used)'],
            ['Languages', 'English letters, digits, punctuation, control codes', 'almost all world languages: Kazakh, Russian, Chinese, Arabic… plus maths symbols and emoji'],
            ['File size', 'smaller', 'can be larger for the same text'],
            ['Compatibility', '—', 'the first 128 Unicode codes are the same as ASCII'],
          ])}<p>Useful codes: space = 32, ‘0’ = 48, ‘A’ = 65, ‘a’ = 97. Letters are in order, so ‘C’ = 67 and ‘c’ = 99; upper and lower case differ by 32.</p>`,
          { check: { id: 'd4c1', t: 'mcq', q: 'Why can’t ASCII store the Kazakh word “Әсем”?', o: ['ASCII has only 128 (or 256) codes – not enough for Kazakh letters', 'ASCII is only for numbers', 'Kazakh letters are images', 'ASCII uses 32 bits'], a: 0 } },
          meme('Sending an emoji in ASCII', '😀 → ?', '“�”', 'that is why Unicode exists'),
          `<h3>How much memory does a text take?</h3><p><b>Size = number of characters × bytes per character</b>. Count <b>every</b> character: letters, digits, spaces, punctuation.</p>
           <p><b>Example 1:</b> an English e-book has 256 pages, 80 lines per page, 60 characters per line, UTF-8 (English letters = 1 byte). 256 · 80 · 60 = 1 228 800 bytes ÷ 1024 = <b>1200 KB</b>. In UTF-16 (2 bytes per character) – 2400 KB.</p>
           <p><b>Example 2:</b> a text in ASCII was re-encoded to UTF-16 and grew by 345 bytes. Each character grew from 1 to 2 bytes, so there are <b>345 characters</b>.</p>
           <p><b>Example 3:</b> “Hello, World!” has 13 characters → 13 bytes in ASCII, 26 bytes in UTF-16. In UTF-8 Cyrillic and Kazakh letters take 2 bytes each: “Сәлем” = 5 characters = 10 bytes.</p>`,
          { check: { id: 'd4c2', t: 'fill', q: 'How many bytes does the string "Hi, Ali!" take in ASCII (1 byte per character)?', a: ['8'], hints: ['Count the comma, the space and the exclamation mark.'] } },
          { check: { id: 'd4c3', t: 'tf', q: 'The first 128 Unicode characters have the same codes as ASCII.', a: true } },
        ],
        practice: [
          { id: 'd4p1', t: 'fill', q: 'The ASCII code of ‘A’ is 65. What is the code of ‘E’?', a: ['69'] },
          { id: 'd4p2', t: 'fill', q: 'The ASCII code of ‘a’ is 97. What is the code of ‘A’?', a: ['65'] },
          { id: 'd4p3', t: 'fill', q: '200 pages × 32 lines × 48 characters, 1 byte per character. Size in KB?', a: ['300', '300kb', '300 kb'] },
          { id: 'd4p4', t: 'fill', q: 'The word "Computer" in UTF-16. How many bytes?', a: ['16'] },
          { id: 'd4p5', t: 'mcq', q: 'A text grew by 120 bytes after re-encoding from ASCII to UTF-16. Number of characters?', o: ['60', '120', '240', '960'], a: 1 },
          { id: 'd4p6', t: 'multi', q: 'Which are TRUE about Unicode?', o: ['supports many languages and emoji', 'UTF-8 uses a variable number of bytes', 'it always uses 7 bits', 'it includes all ASCII characters'], a: [0, 1, 3] },
        ],
        trainers: null,
        exam: [],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Comparison of ASCII and Unicode on three criteria (3)', 'Two text-size calculations with correct units (2)', 'Experiment: the same text saved in two encodings, sizes compared and explained (3)'],
          variants: [
            '<b>Variant A.</b> Compare ASCII and Unicode on three criteria. Calculate: (1) a 50-page English report, 40 lines × 70 characters, ASCII – size in KB; (2) the same report in UTF-16. Experiment: type the same sentence in English and in Kazakh in Notepad, save each in UTF-8, compare the file sizes and explain.',
            '<b>Variant B.</b> Compare ASCII and Unicode on three criteria. Calculate: (1) a 128-page book, 64 lines × 32 characters, 1 byte per character – size in KB; (2) a file that grew by 512 bytes after conversion from ASCII to UTF-16 – how many characters? Experiment: save the same English text in Notepad as ANSI and as UTF-16, compare the sizes and explain.',
            '<b>Variant C.</b> Compare ASCII and Unicode on three criteria. Calculate: (1) an SMS archive of 2048 messages × 160 characters in ASCII – size in KB; (2) the same archive in UTF-16. Experiment: save the text “Сәлем, Әлем!” in Notepad as UTF-8 and as UTF-16, compare the sizes and explain.',
          ],
        },
      },

      /* ======================= 5. Sound ======================= */
      {
        id: 'd5', short: 'Sound', title: 'Sound: sampling rate and resolution',
        objectives: ['describe the digital representation of sound in terms of sampling rate and resolution (11.1.1.9)', 'explain why analogue sound data needs to be converted to binary (11.1.1.10)', 'calculate the size of an audio data file (11.1.1.11)'],
        source: [PLAN],
        theory: [
          `<h3>Analogue and digital</h3><p>Sound in the real world is an <b>analogue</b> wave – it changes <b>continuously</b>. A computer can only store and process <b>discrete binary</b> values, so the sound must be converted to digital by an <b>analogue-to-digital converter (ADC)</b>, e.g. in a microphone input or sound card. To play it, a <b>DAC</b> converts the numbers back into an analogue signal for the speakers.</p>
           <p>Digital sound can be copied without loss, edited, compressed and sent over networks.</p>`,
          fig(wave, 'Sampling an analogue wave'),
          `<h3>Sampling</h3><ul><li><b>Sampling rate</b> (frequency) – how many times per second the amplitude of the wave is measured, in hertz (Hz). CD quality – <b>44 100 Hz</b>; telephone – 8 000 Hz. Higher rate → closer to the original wave → better quality, bigger file.</li><li><b>Sampling resolution</b> (bit depth) – the number of bits used to store each sample. 8 bits → 256 levels; 16 bits → 65 536 levels. More bits → more accurate amplitude → better quality, bigger file.</li><li><b>Channels</b> – mono = 1, stereo = 2.</li></ul>`,
          { check: { id: 'd5c1', t: 'match', q: 'Match the term.', o: [['number of samples per second', 'sampling rate'], ['number of bits per sample', 'sampling resolution'], ['converts analogue to digital', 'ADC'], ['continuous wave', 'analogue signal']] } },
          `<h3>File size</h3><p><b>Size (bits) = sampling rate × resolution × time (s) × channels</b></p>
           <p><b>Example 1:</b> 8 000 Hz, 8 bits, mono, 10 s: 8000 · 8 · 10 · 1 = 640 000 bits = 80 000 bytes ≈ 78 KB.</p>
           <p><b>Example 2:</b> CD quality – 44 100 Hz, 16 bits, stereo, 1 minute: 44 100 · 16 · 60 · 2 = 84 672 000 bits = 10 584 000 bytes ≈ <b>10.1 MB</b> per minute.</p>
           <p>Uncompressed audio (<b>WAV</b>) is large; <b>MP3</b> uses lossy compression (removes sounds people hardly hear) and is about 10 times smaller – good for streaming and phones. WAV is used for recording and editing in studios.</p>`,
          meme('Recording your song at 8 000 Hz, 8 bits', '🎤📞', 'Sounds like a phone call from 1995', 'low sampling rate and resolution'),
          { check: { id: 'd5c2', t: 'fill', q: '16 000 Hz, 16 bits, mono, 60 s. Size in KB?', a: ['1875', '1875kb', '1875 kb'], hints: ['16000 · 16 · 60 bits ÷ 8 ÷ 1024'] } },
        ],
        practice: [
          { id: 'd5p1', t: 'tf', q: 'Increasing the sampling rate makes the audio file smaller.', a: false },
          { id: 'd5p2', t: 'fill', q: '8 000 Hz, 8 bits, mono, 10 s. Size in bytes?', a: ['80000', '80 000'] },
          { id: 'd5p3', t: 'fill', q: 'How many levels can be stored with a sampling resolution of 8 bits?', a: ['256'] },
          { id: 'd5p4', t: 'mcq', q: 'Why must analogue sound be converted to binary?', o: ['computers can only store and process discrete binary data', 'analogue sound is too quiet', 'speakers cannot play analogue sound', 'to make it stereo'], a: 0 },
          { id: 'd5p5', t: 'mcq', q: 'A stereo recording is converted to mono with the same settings. The file size…', o: ['doubles', 'halves', 'stays the same', 'becomes 0'], a: 1 },
          { id: 'd5p6', t: 'match', q: 'Which format?', o: [['Studio recording for editing', 'WAV (uncompressed)'], ['Music on a phone for streaming', 'MP3 (lossy)']] },
        ],
        trainers: null,
        exam: [],
        homework: {
          marks: 8, minWords: 120,
          rubric: ['Explains why sound is converted to binary, naming ADC/DAC (2)', 'Two size calculations with all four factors and correct units (3)', 'Explains how sampling rate and resolution affect quality and size, using an experiment in Audacity or an online recorder (3)'],
          variants: [
            '<b>Podcast.</b> Explain why the podcast must be converted to binary. Calculate the size of a 30-minute podcast at 22 050 Hz, 16 bits, mono, and at 44 100 Hz, 16 bits, stereo (in MB). Record 10 seconds of your voice at two different sampling rates (Audacity or online), compare the file sizes and the quality.',
            '<b>Voice messages.</b> Explain why voice must be converted to binary. Calculate the size of a 2-minute voice message at 8 000 Hz, 8 bits, mono, and at 48 000 Hz, 24 bits, stereo (in KB and MB). Record 10 seconds at two different resolutions, compare the file sizes and the quality.',
            '<b>School radio.</b> Explain why music must be converted to binary. Calculate the size of a 4-minute song at 44 100 Hz, 16 bits, stereo, and at 11 025 Hz, 8 bits, mono. Record or export 10 seconds of audio as WAV and as MP3, compare the file sizes and the quality.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.3A ======================= */
    test: {
      id: 't3a', title: 'Unit test 11.3A: Data presentation', minutes: 40,
      questions: [
        { id: 't3a01', t: 'fill', q: 'Convert 1001 0110₂ to denary.', a: ['150'] },
        { id: 't3a02', t: 'fill', q: 'Convert 77₁₀ to binary (8 bits).', a: [bin('01001101', true)] },
        { id: 't3a03', t: 'fill', q: 'Convert 200₁₀ to hexadecimal.', a: ['c8', 'c816'] },
        { id: 't3a04', t: 'fill', q: 'Convert A7₁₆ to denary.', a: ['167'] },
        { id: 't3a05', t: 'fill', q: 'Convert 2D₁₆ to binary (8 bits).', a: [bin('00101101', true)] },
        { id: 't3a06', t: 'mcq', q: 'One hexadecimal digit represents…', o: ['2 bits', '4 bits', '8 bits', '16 bits'], a: 1 },
        { id: 't3a07', t: 'multi', q: 'Where is hexadecimal used?', o: ['colour codes in HTML/CSS', 'MAC addresses', 'memory addresses', 'counting money'], a: [0, 1, 2] },
        { id: 't3a08', t: 'fill', q: 'Add 0101 1010 + 0011 0111 in binary (8 bits).', a: [bin('10010001')] },
        { id: 't3a09', t: 'fill', q: 'Multiply 110 × 101 in binary.', a: [bin('11110')] },
        { id: 't3a10', t: 'fill', q: 'Write −1 as an 8-bit two’s complement integer.', a: [bin('11111111')] },
        { id: 't3a11', t: 'mcq', q: 'Overflow in an 8-bit addition means…', o: ['the result needs more than 8 bits', 'the result is negative', 'the numbers are hexadecimal', 'the result is zero'], a: 0 },
        { id: 't3a12', t: 'fill', q: 'How many colours can be shown with a colour depth of 5 bits?', a: ['32'] },
        { id: 't3a13', t: 'fill', q: 'A 256 × 256 image with 16 colours. Size in KB?', a: ['32', '32kb', '32 kb'] },
        { id: 't3a14', t: 'mcq', q: 'Which statement about vector graphics is TRUE?', o: ['they become pixelated when enlarged', 'they are stored as shapes and formulas', 'JPEG is a vector format', 'they are best for photos'], a: 1 },
        { id: 't3a15', t: 'tf', q: 'Lossless compression lets you restore the original file exactly.', a: true },
        { id: 't3a16', t: 'match', q: 'ASCII or Unicode?', o: [['7-bit code, 128 characters', 'ASCII'], ['over a million code points, Kazakh, Chinese and emoji', 'Unicode'], ['variable length: 1–4 bytes per character', 'UTF-8']] },
        { id: 't3a17', t: 'fill', q: 'A text of 1000 characters in UTF-16 (2 bytes each). Size in bytes?', a: ['2000'] },
        { id: 't3a18', t: 'fill', q: 'The ASCII code of ‘a’ is 97. What is the code of ‘d’?', a: ['100'] },
        { id: 't3a19', t: 'mcq', q: 'Sampling resolution is…', o: ['the number of samples per second', 'the number of bits per sample', 'the number of channels', 'the length of the recording'], a: 1 },
        { id: 't3a20', t: 'fill', q: '8 000 Hz, 16 bits, mono, 4 s. Size in bytes?', a: ['64000', '64 000'] },
        { id: 't3a21', t: 'tf', q: 'A stereo recording takes twice as much space as the same recording in mono.', a: true },
      ],
      written: [
        { html: '<p>A photo is 1200 × 800 pixels with 24-bit colour depth. (a) Calculate its size in KB, showing your working. (b) Explain two ways to make the file smaller and what happens to the quality in each case.</p>', marks: 5, min: 50, ms: '(a) 1200 · 800 · 24 = 23 040 000 bits (1); ÷ 8 = 2 880 000 bytes (1); ÷ 1024 = 2812.5 KB (1). (b) Two of: reduce resolution – less detail (1); reduce colour depth – fewer colours (1); lossy compression (JPEG) – some detail lost permanently / lossless (PNG) – no loss but smaller saving (1). Max 2.' },
        { html: '<p>Explain why analogue sound must be converted to binary, and how the sampling rate and the sampling resolution affect the quality and the size of an audio file.</p>', marks: 5, min: 60, ms: 'Computers store and process only discrete binary data / analogue is continuous (1); ADC samples the wave (1). Sampling rate – samples per second; higher → closer to the original, better quality, bigger file (1+1 for effect on quality and size). Resolution – bits per sample; more bits → more accurate amplitude, better quality, bigger file (1). Max 5.' },
      ],
    },
  });
})();
