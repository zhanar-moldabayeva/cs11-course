/* Unit 11.4B Information security – content.
   Theory is written for this course following the NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.4B.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const PLAN = ['NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.4B', ''];
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;

  const cia = `<svg viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    <polygon points="260,15 470,200 50,200" fill="#eef1f3" stroke="#111417" stroke-width="2"/>
    <text x="260" y="140" text-anchor="middle" font-weight="700" font-size="16">Information</text><text x="260" y="160" text-anchor="middle" font-weight="700" font-size="16">security</text>
    <rect x="195" y="2" width="130" height="28" rx="14" fill="#e8251a"/><text x="260" y="21" text-anchor="middle" fill="#fff" font-weight="600">Privacy</text>
    <rect x="0" y="190" width="130" height="28" rx="14" fill="#111417"/><text x="65" y="209" text-anchor="middle" fill="#fff" font-weight="600">Integrity</text>
    <rect x="390" y="190" width="130" height="28" rx="14" fill="#18794e"/><text x="455" y="209" text-anchor="middle" fill="#fff" font-weight="600">Availability</text>
    <text x="110" y="95" text-anchor="middle" fill="#5a636b" font-size="11">only authorised</text><text x="110" y="110" text-anchor="middle" fill="#5a636b" font-size="11">people can see it</text>
    <text x="410" y="95" text-anchor="middle" fill="#5a636b" font-size="11">there when</text><text x="410" y="110" text-anchor="middle" fill="#5a636b" font-size="11">it is needed</text>
    <text x="260" y="225" text-anchor="middle" fill="#5a636b" font-size="11">accurate, complete, unchanged</text></svg>`;
  const mirror = `<svg viewBox="0 0 600 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="12">
    <defs><marker id="ar4b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111417"/></marker></defs>
    <text x="140" y="18" text-anchor="middle" font-weight="700">Disk mirroring (RAID 1)</text>
    <rect x="20" y="60" width="70" height="40" rx="6" fill="#eef1f3" stroke="#111417"/><text x="55" y="85" text-anchor="middle">write</text>
    <rect x="160" y="30" width="100" height="40" rx="6" fill="#fff" stroke="#111417"/><text x="210" y="55" text-anchor="middle">Disk 1</text>
    <rect x="160" y="90" width="100" height="40" rx="6" fill="#fff" stroke="#111417"/><text x="210" y="115" text-anchor="middle">Disk 2 (copy)</text>
    <line x1="90" y1="75" x2="158" y2="52" stroke="#111417" marker-end="url(#ar4b)"/><line x1="90" y1="85" x2="158" y2="108" stroke="#111417" marker-end="url(#ar4b)"/>
    <text x="140" y="155" text-anchor="middle" fill="#5a636b">same data written to both disks at the same time</text>
    <text x="450" y="18" text-anchor="middle" font-weight="700">Backup</text>
    <rect x="340" y="60" width="90" height="40" rx="6" fill="#fff" stroke="#111417"/><text x="385" y="85" text-anchor="middle">Data today</text>
    <rect x="490" y="30" width="100" height="30" rx="6" fill="#e6f4ec" stroke="#18794e"/><text x="540" y="50" text-anchor="middle">Mon copy</text>
    <rect x="490" y="70" width="100" height="30" rx="6" fill="#e6f4ec" stroke="#18794e"/><text x="540" y="90" text-anchor="middle">Tue copy</text>
    <rect x="490" y="110" width="100" height="30" rx="6" fill="#e6f4ec" stroke="#18794e"/><text x="540" y="130" text-anchor="middle">cloud / off-site</text>
    <line x1="430" y1="80" x2="488" y2="80" stroke="#111417" marker-end="url(#ar4b)"/>
    <text x="465" y="160" text-anchor="middle" fill="#5a636b">copies made at intervals and stored separately</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 4', units: [] };
  window.COURSE.units.push({
    id: '4b', code: '11.4B', term: 'Term 4', title: 'Information security',
    topics: [
      /* ======================= 1. CIA ======================= */
      {
        id: 'x1', short: 'Privacy & integrity', title: 'Data availability, privacy and integrity; protection measures',
        objectives: ['explain the difference between data availability, data privacy and data integrity (11.1.2.1)'],
        source: [PLAN],
        theory: [
          `<h3>Three goals of information security</h3><ul><li><b>Data privacy (confidentiality)</b> – only authorised people can see the data. A leak of students’ marks or medical records breaks privacy.</li><li><b>Data integrity</b> – data is <b>accurate, complete and unchanged</b> unless changed by an authorised person in the correct way. A typo in a mark, or a hacker changing a price, breaks integrity.</li><li><b>Data availability</b> – data and systems are <b>accessible when needed</b> by authorised users. A crashed server before an exam or a DDoS attack on a bank breaks availability.</li></ul><p><b>Data security</b> is the set of measures that protect data from unauthorised access, change or loss; it supports all three goals. Integrity is about the <i>validity</i> of data, security about its <i>protection</i>.</p>`,
          fig(cia, 'Privacy, integrity, availability'),
          { check: { id: 'x1c1', t: 'match', q: 'Which goal is broken?', o: [['students’ passwords are published online', 'privacy'], ['a mark is accidentally typed as 9 instead of 90', 'integrity'], ['the e-journal is down for the whole exam day', 'availability']] } },
          `<h3>Protection measures</h3>${tbl(['Measure', 'Protects mainly'], [
            ['strong passwords, two-factor authentication, biometrics', 'privacy'],
            ['user accounts with <b>access rights</b> (read / edit / admin), user groups', 'privacy, integrity'],
            ['<b>encryption</b> – data is scrambled and useless without the key; protects data in transit (HTTPS) and stored data', 'privacy'],
            ['validation, verification, logs of who changed what, transactions', 'integrity'],
            ['backups, disk mirroring, UPS, reliable servers', 'availability (and integrity after damage)'],
            ['firewall, antivirus, updates', 'all three'],
            ['blocking access from certain locations; keeping logs of user entries', 'privacy'],
          ])}`,
          meme('Password: 123456', '🔓', 'Hacker: “Thank you for your cooperation.”', 'use long passwords and 2FA'),
          { check: { id: 'x1c2', t: 'mcq', q: 'How does encryption protect private information (exam 2023)?', o: ['data is stored in a scrambled form and cannot be understood without the key', 'it deletes the data', 'it makes copies of the data', 'it checks the data type'], a: 0 } },
          { check: { id: 'x1c3', t: 'multi', q: 'Measures to protect confidential data from being stolen (exam 2024):', o: ['encrypting data', 'granting limited access rights', 'blocking access from certain locations', 'printing all data on paper', 'keeping logs of user entries'], a: [0, 1, 2, 4] } },
        ],
        practice: [
          { id: 'x1p1', t: 'tf', q: 'Data integrity means that only authorised people can read the data.', a: false, why: 'That is privacy; integrity means the data is accurate and unchanged.' },
          { id: 'x1p2', t: 'mcq', q: 'A DDoS attack makes a website unreachable. Which goal is attacked?', o: ['privacy', 'integrity', 'availability', 'validation'], a: 2 },
          { id: 'x1p3', t: 'mcq', q: 'Two-factor authentication mainly protects…', o: ['privacy', 'availability', 'file size', 'sound quality'], a: 0 },
          { id: 'x1p4', t: 'fill', q: 'Scrambling data so it cannot be read without a key is called ________.', a: ['encryption'] },
          { id: 'x1p5', t: 'multi', q: 'Measures to prevent hacking of a bank system (exam 2023):', o: ['biometric access control', 'firewall', 'strong passwords and double authentication', 'larger monitor'], a: [0, 1, 2] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2025, Q2(a), (c)', marks: 4, html: '<p>An owner of a small business has just started an e-commerce website and needs to consider the security of the customer information.</p><p>(a) State two differences between the terms data security and data integrity. [2]<br>(c) Describe how encryption keeps sensitive information secure. [2]</p>', ms: '(a) Data integrity deals with the validity of data, while security deals with protection of data (1); data security avoids unauthorised access of data, while integrity avoids human error when data is entered (1). (c) Encryption is the process of converting data into a special code to ensure its confidentiality (1 for describing); encryption secures data using the chosen algorithm and key while it is in transit – online transactions, email, file transfers (1 for purpose).' },
          { id: 2, src: 'Paper 1, 2024, Q2(a); Paper 1, 2023, Q4', marks: 6, html: '<p>(a) A company stores commercially important information, which should be available to a limited number of management staff only. Give two measures that the company can take to protect confidential data from being stolen. [2]<br>(b) A bank system stores personal data of their clients using encryption. Describe how encryption protects private information. [1]<br>(c) List three other security measures to prevent hacking. [3]</p>', ms: '(a) Encrypting data / granting limited access rights / blocking access from certain locations / keeping logs of user entries to the system (any two). (b) The data is stored in a scrambled form / data is not understandable without the key (1). (c) Biometric / access control / antivirus / firewall / double authentication / strong password / intranet (max 3). Do not accept “backup”, “encryption”.' },
        ],
        homework: {
          marks: 10, minWords: 200,
          rubric: ['Privacy, integrity and availability explained with examples from the scenario (3)', 'For each goal, one realistic threat (3)', 'At least four protection measures linked to the goals (4)'],
          variants: [
            '<b>School e-journal.</b> Explain privacy, integrity and availability for the school e-journal with examples. Give one realistic threat to each, and propose at least four protection measures, saying which goal each protects.',
            '<b>Online shop.</b> Explain privacy, integrity and availability for a small online shop storing customers’ addresses and orders. Give one realistic threat to each, and propose at least four protection measures, saying which goal each protects.',
            '<b>Clinic booking website.</b> Explain privacy, integrity and availability for a clinic storing patients’ data and appointments. Give one realistic threat to each, and propose at least four protection measures, saying which goal each protects.',
          ],
        },
      },

      /* ======================= 2. Physical risks, backup, mirroring ======================= */
      {
        id: 'x2', short: 'Backup & mirroring', title: 'Physical risks, data backup and disk mirroring',
        objectives: ['describe physical risks of data loss (11.1.2.2)', 'compare the use of data backup and disk mirroring for data protection (11.1.2.3)'],
        source: [PLAN],
        theory: [
          `<h3>Physical risks of data loss</h3>${tbl(['Risk', 'Protection'], [
            ['hardware failure (hard disk crash, overheating)', 'disk mirroring, backups, monitoring, cooling'],
            ['power cut or power surge', 'UPS (uninterruptible power supply), surge protectors, saving work often'],
            ['fire, flood, earthquake', 'fire-proof safes, off-site / cloud backups, server room on an upper floor'],
            ['theft or loss of a laptop / USB stick', 'locks, CCTV, access cards, encryption of devices'],
            ['human error (deleting or overwriting files, spilling coffee)', 'backups, training, access rights, recycle bin, version history'],
          ])}`,
          { check: { id: 'x2c1', t: 'mcq', q: 'Which device protects against data loss during a power cut?', o: ['UPS', 'router', 'scanner', 'firewall'], a: 0 } },
          `<h3>Backup and disk mirroring</h3>`,
          fig(mirror, 'Mirroring vs backup'),
          tbl(['', 'Data backup', 'Disk mirroring (RAID 1)'], [
            ['What', 'a <b>copy</b> of files and folders made at intervals (daily, weekly) and kept on another device, off-site or in the cloud', 'every write goes to <b>two disks at the same time</b> – an exact live copy'],
            ['Protects against', 'deletion, viruses, ransomware, fire, theft – you can restore an <b>older version</b>', '<b>disk failure</b> – the system keeps working on the second disk with no downtime'],
            ['Does not protect against', 'loss of work done since the last backup', 'accidental deletion, viruses, corruption – they are copied to the mirror immediately; fire or theft of the whole computer'],
            ['Cost / effort', 'cheap; needs a schedule and testing of restores', 'needs a second disk; storage capacity is halved'],
          ]),
          meme2('You accidentally delete the project folder', ['🪞 Mirroring', '“Deleted on both disks. Instantly.”'], ['💾 Yesterday’s backup', '“Don’t worry, I have it.”'], 'Use both'),
          `<p><b>Physical vs online (cloud) backup:</b> physical media (external disk) gives access without the internet, faster copying and is less exposed to hacking, but it can be lost or damaged and is harder to share. Cloud storage is off-site and easy to share, but depends on the internet and the provider.</p>`,
          { check: { id: 'x2c2', t: 'match', q: 'Backup or mirroring?', o: [['restores last week’s version after a ransomware attack', 'backup'], ['keeps the server running when one disk breaks', 'disk mirroring']] } },
          { check: { id: 'x2c3', t: 'tf', q: 'If a virus corrupts a file on a mirrored disk, the corruption is also copied to the second disk.', a: true } },
        ],
        practice: [
          { id: 'x2p1', t: 'mcq', q: 'Which protects data from a fire in the school server room?', o: ['an off-site or cloud backup', 'disk mirroring in the same server', 'a stronger password', 'a faster CPU'], a: 0 },
          { id: 'x2p2', t: 'fill', q: 'Disk mirroring is also known as RAID ___.', a: ['1'] },
          { id: 'x2p3', t: 'multi', q: 'Disadvantages of disk mirroring (exam 2025):', o: ['storage capacity is reduced – data stored twice', 'accidental deletion on one disk deletes on the other', 'a virus spreads to the mirrored disk', 'no protection against disk failure'], a: [0, 1, 2] },
          { id: 'x2p4', t: 'mcq', q: 'An advantage of a physical (external disk) backup over online storage:', o: ['access without internet', 'easy to share with everyone', 'cannot be lost', 'no cost ever'], a: 0 },
          { id: 'x2p5', t: 'tf', q: 'A backup should be tested by actually restoring files from time to time.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2022, Q2(a)–(b)', marks: 4, html: '<p>(a) Describe the term data backup. [2]<br>(b) Give one advantage and one disadvantage of making a backup using physical storage rather than online storage. [2]</p>', ms: '(a) Making a copy / archiving files and folders… (1) to prevent loss / to be able to restore in case of data loss (1). (b) Advantage: access to files without internet / less subjected to hacking, more secure / faster download and upload time. Disadvantage: harder to share access with other users / possibility of physical damage, loss / more expensive to maintain and upgrade / updates are time-consuming / need to be near to use. Do not accept comparisons without explanation, e.g. “more expensive”, “faster”.' },
          { id: 2, src: 'Paper 1, 2025, Q2(b)', marks: 2, html: '<p>The absence or improper implementation of data protection measures may lead to various negative consequences. Give one consequence to each measure. Do not repeat your answers. (i) Data backup [1]; (ii) Disk mirroring [1].</p>', ms: '(i) Data loss / losing critical data due to hardware failures, human errors or malicious activities (1). (ii) Identity theft, fraud / legal consequences / downtime while data is recovered / operational disruptions / storage capacity is reduced as multiple copies are made / a failed drive cannot be replaced while the computer is running / a virus attack on a file will spread to the mirrored disk / accidental deletion on one disk causes deletion on the other (max 1).' },
        ],
        homework: {
          marks: 10, minWords: 200,
          rubric: ['Four physical risks for the scenario with a protection for each (4)', 'Backup and mirroring compared on at least three points (3)', 'A backup plan: what, how often, where, how it is tested (3)'],
          variants: [
            '<b>School server.</b> The school keeps the e-journal and students’ projects on one server in the basement. Describe four physical risks and a protection for each, compare backup and disk mirroring for this server, and write a backup plan.',
            '<b>Your own data.</b> Think about your phone and laptop (photos, homework, projects). Describe four physical risks and a protection for each, explain whether you need backup, mirroring or both, and write your personal backup plan.',
            '<b>A small accounting firm</b> keeps clients’ files on two PCs and a NAS. Describe four physical risks and a protection for each, compare backup and disk mirroring for the firm, and write a backup plan.',
          ],
        },
      },

      /* ======================= 3. Malware ======================= */
      {
        id: 'x3', short: 'Malware', title: 'Malware and the problems it causes',
        objectives: ['analyse problems caused by malware (11.1.2.4)'],
        source: [PLAN],
        theory: [
          `<h3>Malware = malicious software</h3>${tbl(['Type', 'How it works', 'Problems caused'], [
            ['<b>Virus</b>', 'attaches itself to a file or program; spreads when the infected file is opened and copied', 'corrupts or deletes data, reformats a disk, shuts down the system, copies itself'],
            ['<b>Worm</b>', 'a standalone program that <b>spreads by itself over networks</b> using OS vulnerabilities – no user action needed', 'uses bandwidth, deletes files, creates botnets, delivers ransomware'],
            ['<b>Trojan horse</b>', 'looks like useful software (a free game, a “crack”) but hides malicious code', 'gives attackers remote access, steals data, modifies files, monitors activity'],
            ['<b>Spyware / keylogger</b>', 'secretly monitors the user', 'records keystrokes, browsing, logins and card details'],
            ['<b>Ransomware</b>', 'encrypts the victim’s files', 'blocks access until a ransom is paid – and there is no guarantee files return'],
            ['<b>Adware</b>', 'shows unwanted adverts', 'slows the computer, redirects the browser, may lead to other malware'],
          ])}`,
          { check: { id: 'x3c1', t: 'match', q: 'Match the malware.', o: [['spreads over the network by itself', 'worm'], ['pretends to be a useful program', 'Trojan horse'], ['encrypts files and demands payment', 'ransomware'], ['records your keystrokes', 'spyware / keylogger']] } },
          meme('“FREE_Minecraft_Premium_2027.exe”', '🎁🐴', 'Inside: a Trojan', 'download only from official stores'),
          `<h3>How malware gets in</h3><ul><li>email attachments and links (<b>phishing</b> – fake messages that trick you into opening a file or entering a password);</li><li>infected USB sticks;</li><li>pirated software, “cracks”, fake updates;</li><li>unpatched operating systems and apps (vulnerabilities);</li><li>weak passwords on remote access.</li></ul><p><b>Signs of infection:</b> the computer becomes slow, strange pop-ups, files disappear or are renamed, the browser home page changes, friends receive messages you didn’t send.</p>`,
          { check: { id: 'x3c2', t: 'mcq', q: 'What is the main difference between a virus and a worm?', o: ['a worm spreads by itself over networks; a virus needs an infected file to be run', 'a virus is always harmless', 'a worm only shows adverts', 'there is no difference'], a: 0 } },
        ],
        practice: [
          { id: 'x3p1', t: 'tf', q: 'Paying the ransom always gets your files back.', a: false },
          { id: 'x3p2', t: 'mcq', q: 'An email “Your bank account is blocked, enter your password here” is an example of…', o: ['phishing', 'disk mirroring', 'a firewall', 'validation'], a: 0 },
          { id: 'x3p3', t: 'multi', q: 'Signs that a computer may be infected:', o: ['sudden slowness', 'unexpected pop-ups', 'files renamed or missing', 'the monitor is clean'], a: [0, 1, 2] },
          { id: 'x3p4', t: 'fill', q: 'Malware that encrypts files and demands payment is called ________.', a: ['ransomware'] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2022, Q4(d)', marks: 4, html: '<p>Give two examples of malware and describe one problem caused by each of them.</p>', ms: '2 marks for two examples, 2 marks for a problem for each. Virus: corrupts data, reformats a hard disk, shuts down a system, steals information, copies itself and spreads. Worm: spreads over networks by exploiting OS vulnerabilities, deletes files, encrypts data for a ransomware attack, creates botnets, replicates itself. Trojan horse: tricks users into installing malware that allows the cybercriminal to steal data, modify files, monitor user activity, conduct DoS attacks. Spyware: tracks browsing habits, collects keystrokes, harvests logins and financial data. Ransomware: restricts access to valuable files until a ransom is paid.' },
        ],
        homework: {
          marks: 8, minWords: 200,
          rubric: ['Real case described: what happened, which malware (2)', 'How it got in and how it spread (2)', 'Problems caused for privacy, integrity, availability (2)', 'How it could have been prevented (2)'],
          variants: [
            '<b>Real case study.</b> Research one real malware attack (e.g. WannaCry, ILOVEYOU, NotPetya). Describe what happened, the type of malware, how it got in and spread, the problems it caused (privacy, integrity, availability) and how it could have been prevented. Name your sources.',
            '<b>School scenario.</b> A teacher plugs in a USB stick from a conference and the next day the school computers show a ransom note. Describe the likely malware, how it spread, the problems for the school and how it could have been prevented.',
            '<b>Phone scenario.</b> A student installs a “free premium” game from an unknown website; soon friends get strange messages and her bank card is used. Describe the likely malware, how it got in, the problems caused and how it could have been prevented.',
          ],
        },
      },

      /* ======================= 4. Protection & firewall ======================= */
      {
        id: 'x4', short: 'Firewall', title: 'Protection against malware; how a firewall works',
        objectives: ['describe data protection measures against malware (11.1.2.5)', 'describe how a firewall protects a computer system (11.1.2.6)'],
        source: [PLAN],
        theory: [
          `<h3>Protection against malware</h3><ul><li><b>Antivirus / anti-malware</b> software: scans files and memory, compares them with a database of known <b>signatures</b> and suspicious behaviour (heuristics), quarantines or deletes threats. Keep it <b>updated</b>.</li><li><b>Updates and patches</b> for the OS and apps close vulnerabilities that worms use.</li><li><b>Firewall</b> (below).</li><li><b>Safe behaviour:</b> do not open unknown attachments or links, download only from official sources, scan USB sticks, check the sender and the URL (HTTPS, correct domain).</li><li><b>Access control:</b> work under a normal user account, not the administrator; strong passwords and 2FA.</li><li><b>Backups</b> – the last line of defence against ransomware.</li></ul>`,
          { check: { id: 'x4c1', t: 'mcq', q: 'Why must antivirus software be updated regularly?', o: ['new malware appears every day and needs new signatures', 'to change its colour', 'old versions are faster', 'it is not necessary'], a: 0 } },
          `<h3>How a firewall works</h3><p>A <b>firewall</b> is hardware or software that sits <b>between a computer / network and the outside world</b> (usually the Internet) and <b>monitors all incoming and outgoing traffic</b>. It compares each packet with a set of <b>rules</b> (allowed IP addresses, ports, programs, protocols) and <b>allows or blocks</b> it.</p><ul><li>blocks unauthorised access attempts from the Internet (hackers, worms);</li><li>can stop malware inside the network from “calling home” or sending stolen data;</li><li>can block certain websites or applications (e.g. games at school);</li><li>keeps a <b>log</b> of suspicious traffic and warns the administrator.</li></ul><p>A firewall does <b>not</b> remove viruses that are already on the computer and cannot stop a user from opening an infected attachment – it works together with antivirus.</p>`,
          meme2('Packet at the door', ['🧱 Firewall', '“Port 80, HTTPS, known site? Come in.”'], ['🧱 Firewall', '“Unknown IP knocking on port 3389? Blocked and logged.”'], ''),
          { check: { id: 'x4c2', t: 'multi', q: 'What does a firewall do?', o: ['monitors incoming and outgoing traffic', 'blocks packets that break the rules', 'keeps a log of suspicious traffic', 'removes viruses already on the disk'], a: [0, 1, 2] } },
          { check: { id: 'x4c3', t: 'tf', q: 'A firewall can replace antivirus software completely.', a: false } },
        ],
        practice: [
          { id: 'x4p1', t: 'mcq', q: 'A firewall decides to allow or block traffic using…', o: ['a set of rules (IP addresses, ports, programs)', 'the colour of the website', 'the size of the monitor', 'the user’s age'], a: 0 },
          { id: 'x4p2', t: 'multi', q: 'Ways to protect against cracking of a school database (exam 2023):', o: ['two-factor authentication', 'more complex passwords', 'encryption / hashing of passwords', 'limiting login attempts'], a: [0, 1, 2, 3] },
          { id: 'x4p3', t: 'mcq', q: 'Which measure is the last line of defence against ransomware?', o: ['backups', 'a bigger screen', 'adware', 'a faster router'], a: 0 },
          { id: 'x4p4', t: 'tf', q: 'Installing OS updates helps protect against worms.', a: true },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q5(b)–(c)', marks: 4, html: '<p>An IT school trains information security specialists.<br>(b) Confidential materials of the school are stored in the cloud. Explain the risks of using cloud technologies. [2]<br>(c) The school database is always at risk of system cracking. Write ways to protect against cracking. [2]</p>', ms: '(b) Anyone with illegal access to the cloud can steal / delete / change / corrupt data; absence of internet connection / technical problems with the server cause unavailability of data; cloud service quality may be inadequate; providers cannot guarantee no service disruptions – data may not be available 24/7 (max 2). (c) Two-factor authentication / increasing password complexity / SSL protocol / encrypting / hashing / limiting login attempts (max 2). Do not accept “backup”, “firewall”, “antivirus”.' },
        ],
        homework: {
          marks: 10, minWords: 220,
          rubric: ['Security policy covers technical measures (antivirus, updates, firewall, backups) (4)', 'Firewall role explained with two example rules (2)', 'User rules: at least four, clear and realistic (2)', 'What to do if infected – step-by-step response (2)'],
          variants: [
            '<b>Security policy for the computer lab.</b> Write a one-page policy: technical measures (antivirus, updates, firewall with two example rules, backups), at least four rules for students, and what to do step by step if a computer is infected.',
            '<b>Security policy for your family.</b> Write a one-page policy for home devices: technical measures (antivirus, updates, router firewall with two example rules, backups), at least four rules for family members, and what to do if a device is infected.',
            '<b>Security policy for a small online shop.</b> Write a one-page policy: technical measures (antivirus, updates, firewall with two example rules, backups), at least four rules for staff, and what to do step by step if ransomware appears.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.4B ======================= */
    test: {
      id: 't4b', title: 'Unit test 11.4B: Information security', minutes: 40,
      questions: [
        { id: 't4b01', t: 'match', q: 'Match the goal.', o: [['only authorised people can see data', 'privacy'], ['data is accurate and unchanged', 'integrity'], ['data is accessible when needed', 'availability']] },
        { id: 't4b02', t: 'mcq', q: 'A server crash during the exam breaks…', o: ['privacy', 'integrity', 'availability', 'encryption'], a: 2 },
        { id: 't4b03', t: 'mcq', q: 'Encryption mainly protects…', o: ['privacy', 'availability', 'disk space', 'speed'], a: 0 },
        { id: 't4b04', t: 'multi', q: 'Measures to protect confidential data from theft:', o: ['limited access rights', 'encryption', 'logs of user entries', 'a brighter screen'], a: [0, 1, 2] },
        { id: 't4b05', t: 'match', q: 'Physical risk → protection.', o: [['power cut', 'UPS'], ['fire in the server room', 'off-site backup'], ['stolen laptop', 'device encryption']] },
        { id: 't4b06', t: 'mcq', q: 'Disk mirroring protects best against…', o: ['failure of one disk', 'accidental deletion', 'viruses', 'fire'], a: 0 },
        { id: 't4b07', t: 'mcq', q: 'A backup lets you…', o: ['restore an older version of files after loss', 'run without electricity', 'double the disk speed', 'block hackers'], a: 0 },
        { id: 't4b08', t: 'tf', q: 'With disk mirroring, an accidentally deleted file is still safe on the second disk.', a: false },
        { id: 't4b09', t: 'match', q: 'Match the malware.', o: [['attaches to files, spreads when they are run', 'virus'], ['spreads over networks by itself', 'worm'], ['disguised as useful software', 'Trojan horse'], ['encrypts files for ransom', 'ransomware']] },
        { id: 't4b10', t: 'mcq', q: 'Spyware…', o: ['secretly collects information such as keystrokes', 'speeds up the computer', 'makes backups', 'is a firewall'], a: 0 },
        { id: 't4b11', t: 'mcq', q: 'A fake email asking for your password is…', o: ['phishing', 'mirroring', 'patching', 'compression'], a: 0 },
        { id: 't4b12', t: 'multi', q: 'Protection against malware:', o: ['updated antivirus', 'OS updates', 'not opening unknown attachments', 'turning off the monitor'], a: [0, 1, 2] },
        { id: 't4b13', t: 'mcq', q: 'A firewall…', o: ['monitors traffic and blocks it according to rules', 'removes viruses from files', 'makes backups', 'encrypts the disk'], a: 0 },
        { id: 't4b14', t: 'tf', q: 'A firewall can stop malware inside the network from sending data out.', a: true },
        { id: 't4b15', t: 'fill', q: 'The device that keeps a computer running for a short time during a power cut: ___', a: ['ups', 'uninterruptible power supply'] },
        { id: 't4b16', t: 'fill', q: 'Disk mirroring is RAID ___.', a: ['1'] },
      ],
      written: [
        { html: '<p>Compare data backup and disk mirroring for a school server. Explain which threats each protects against and recommend how the school should use them.</p>', marks: 5, min: 60, ms: 'Backup – copies at intervals stored separately; restores older versions after deletion, viruses, ransomware, fire (1+1). Mirroring – live copy on a second disk; keeps working after disk failure, no downtime (1); but copies deletion / corruption, does not protect against fire or theft (1). Recommendation: use both – mirroring for availability, regular off-site/cloud backups for recovery (1).' },
        { html: '<p>Give two examples of malware and describe one problem caused by each. Then explain how a firewall helps to protect a school network.</p>', marks: 6, min: 60, ms: 'Two malware types (1+1) with a problem each (1+1). Firewall: monitors incoming/outgoing traffic and blocks packets that break the rules (IPs, ports, programs) (1); blocks unauthorised access / stops malware sending data out / logs suspicious traffic (1).' },
      ],
    },
  });
})();
