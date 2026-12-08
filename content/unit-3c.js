/* Unit 11.3C Network technologies – content.
   Theory is written for this course following the NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3C.
   Exam tasks: NIS Grade 12 Computer Science exam papers 2022–2025 (Center for Pedagogical Measurements) and their mark schemes. */
(function () {
  const PLAN = ['NIS Computer Science Grade 11 course plan (Issue 2.0), unit 11.3C', ''];
  const tbl = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const meme = (top, pic, bottom, sub) => `<div class="meme"><div class="t">${top}</div><div class="pic">${pic}${sub ? `<small>${sub}</small>` : ''}</div><div class="b">${bottom}</div></div>`;
  const meme2 = (top, a, b, bottom) => `<div class="meme two"><div class="t">${top}</div><div class="pic"><div><span>${a[0]}</span>${a[1]}</div><div><span>${b[0]}</span>${b[1]}</div></div>${bottom ? `<div class="b">${bottom}</div>` : ''}</div>`;
  const fig = (svg, cap) => `<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>`;

  const pc = (x, y, f = '#fff') => `<rect x="${x - 11}" y="${y - 9}" width="22" height="18" rx="3" fill="${f}" stroke="#111417"/>`;
  const L = (a, b, c2, d) => `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d}" stroke="#5a636b" stroke-width="2"/>`;
  const topo = `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="13">
    ${L(15, 70, 155, 70)}${[30, 70, 110, 150].map((x, i) => L(x, 70, x, i % 2 ? 100 : 40) + pc(x, i % 2 ? 108 : 32)).join('')}<text x="85" y="160" text-anchor="middle" font-weight="600">Bus</text><text x="85" y="176" text-anchor="middle" fill="#5a636b" font-size="11">one backbone cable</text>
    <circle cx="255" cy="80" r="45" fill="none" stroke="#5a636b" stroke-width="2"/>${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return pc(255 + 45 * Math.cos(a), 80 + 45 * Math.sin(a)); }).join('')}<text x="255" y="160" text-anchor="middle" font-weight="600">Ring</text><text x="255" y="176" text-anchor="middle" fill="#5a636b" font-size="11">data travels round the loop</text>
    ${[0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return L(425, 80, 425 + 55 * Math.cos(a), 80 + 50 * Math.sin(a)) + pc(425 + 55 * Math.cos(a), 80 + 50 * Math.sin(a)); }).join('')}<rect x="410" y="72" width="30" height="16" rx="3" fill="#e8251a"/><text x="425" y="160" text-anchor="middle" font-weight="600">Star</text><text x="425" y="176" text-anchor="middle" fill="#5a636b" font-size="11">all nodes to a central switch</text>
    ${(() => { const p = [[560, 40], [640, 40], [660, 105], [600, 135], [540, 105]]; let s = ''; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) s += L(p[i][0], p[i][1], p[j][0], p[j][1]); return s + p.map(([x, y]) => pc(x, y)).join(''); })()}<text x="600" y="160" text-anchor="middle" font-weight="600">Mesh</text><text x="600" y="176" text-anchor="middle" fill="#5a636b" font-size="11">many alternative paths</text></svg>`;
  const dns = `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif" font-size="12">
    <defs><marker id="ar3c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#111417"/></marker></defs>
    <rect x="10" y="80" width="120" height="50" rx="8" fill="#eef1f3" stroke="#111417"/><text x="70" y="102" text-anchor="middle" font-weight="600">Browser</text><text x="70" y="118" text-anchor="middle">nis.edu.kz ?</text>
    <rect x="230" y="80" width="140" height="50" rx="8" fill="#fde8e7" stroke="#e8251a"/><text x="300" y="102" text-anchor="middle" font-weight="600">Local DNS resolver</text><text x="300" y="118" text-anchor="middle">(provider / school)</text>
    <rect x="480" y="10" width="190" height="34" rx="6" fill="#fff" stroke="#111417"/><text x="575" y="31" text-anchor="middle">Root server “.”</text>
    <rect x="480" y="60" width="190" height="34" rx="6" fill="#fff" stroke="#111417"/><text x="575" y="81" text-anchor="middle">TLD server “.kz”</text>
    <rect x="480" y="110" width="190" height="34" rx="6" fill="#fff" stroke="#111417"/><text x="575" y="131" text-anchor="middle">Authoritative “edu.kz”</text>
    <rect x="230" y="165" width="140" height="36" rx="8" fill="#e6f4ec" stroke="#18794e"/><text x="300" y="188" text-anchor="middle">Web server 93.184.x.x</text>
    <line x1="130" y1="98" x2="228" y2="98" stroke="#111417" marker-end="url(#ar3c)"/><text x="180" y="92" text-anchor="middle">1 query</text>
    <line x1="370" y1="95" x2="478" y2="30" stroke="#111417" marker-end="url(#ar3c)"/><line x1="370" y1="102" x2="478" y2="78" stroke="#111417" marker-end="url(#ar3c)"/><line x1="370" y1="110" x2="478" y2="126" stroke="#111417" marker-end="url(#ar3c)"/><text x="425" y="150" text-anchor="middle">2 asks up the hierarchy</text>
    <line x1="228" y1="118" x2="132" y2="118" stroke="#111417" marker-end="url(#ar3c)"/><text x="180" y="134" text-anchor="middle">3 IP address</text>
    <line x1="70" y1="130" x2="228" y2="180" stroke="#111417" marker-end="url(#ar3c)"/><text x="120" y="172" text-anchor="middle">4 connect to IP</text></svg>`;

  window.COURSE = window.COURSE || { term: 'Term 3', units: [] };
  window.COURSE.units.push({
    id: '3c', code: '11.3C', term: 'Term 3', title: 'Network technologies',
    topics: [
      /* ======================= 1. Networks ======================= */
      {
        id: 'n1', short: 'Networks', title: 'LAN and WAN, Internet and Intranet, client-server and P2P',
        objectives: ['compare LAN and WAN capabilities (11.6.1.1)', 'distinguish between the features of Intranet and Internet (11.6.1.2)', 'distinguish between client-server and peer-to-peer models (11.6.1.3)'],
        source: [PLAN],
        theory: [
          `<h3>LAN and WAN</h3><p>A <b>computer network</b> is two or more devices connected to share data and resources (files, printers, internet access).</p>${tbl(['', 'LAN – local area network', 'WAN – wide area network'], [
            ['Area', 'one building or site (school, office, home)', 'cities, countries, the whole world'],
            ['Ownership', 'owned and managed by one organisation', 'uses leased lines, telecom providers, satellites'],
            ['Speed', 'high (1–10 Gbit/s), few errors', 'lower, more delays and errors'],
            ['Cost', 'cheap to set up', 'expensive'],
            ['Example', 'the school computer lab', 'the Internet; a bank linking its branches'],
          ])}`,
          `<h3>Internet, Intranet, Extranet</h3><ul><li><b>Internet</b> – the global <b>public</b> network of networks; anyone can access it.</li><li><b>Intranet</b> – a <b>private</b> network of one organisation that uses the same technologies (web pages, browsers, email) but is available only to its members after login, e.g. the school portal with grades and timetables.</li><li><b>Extranet</b> – part of an intranet opened to selected outsiders (parents, suppliers).</li></ul>${tbl(['Intranet – benefits', 'Intranet – drawbacks'], [['restricted access – students’ records kept secure', 'more administration (e.g. login rights for parents)'], ['information is relevant and checked', 'a server failure stops the whole network'], ['smaller volume of data – faster searches', 'shared files can be accidentally deleted or corrupted'], ['secure internal communication; remote work possible', 'extra cost of devices and specialists']])}`,
          { check: { id: 'n1c1', t: 'match', q: 'LAN, WAN, Intranet or Internet?', o: [['Computers in one school building', 'LAN'], ['A bank network linking branches in 17 cities', 'WAN'], ['The school portal only for staff and students', 'Intranet'], ['Public global network of networks', 'Internet']] } },
          `<h3>Client-server and peer-to-peer</h3>${tbl(['', 'Client-server', 'Peer-to-peer (P2P)'], [
            ['How it works', 'clients send <b>requests</b>; a central <b>server</b> processes them and sends <b>responses</b> (files, web pages, data)', 'all computers are equal; each one can share its own resources and use others’'],
            ['Management', 'central – backups, security, user accounts on the server', 'each user manages their own computer'],
            ['Advantages', 'easy to secure, back up and update; scales to many users', 'cheap, no server needed, easy to set up; no single point of failure'],
            ['Disadvantages', 'server is expensive and needs an administrator; if the server fails or is overloaded, clients cannot work', 'hard to back up and secure; files scattered; slows down with many users'],
            ['Examples', 'websites, school e-journal, email, online games', 'small home networks, file sharing (torrents)'],
          ])}`,
          meme('The school server goes down at 8:00', '🖥️💥', '600 students: “The e-journal doesn’t work!”', 'client-server: single point of failure'),
          { check: { id: 'n1c2', t: 'multi', q: 'When may the client-server model be unstable (exam 2023)?', o: ['the server is very far from the client', 'the server receives a huge number of requests', 'the central server is damaged', 'the client uses a mouse'], a: [0, 1, 2] } },
        ],
        practice: [
          { id: 'n1p1', t: 'tf', q: 'A LAN usually covers a large geographical area such as a country.', a: false },
          { id: 'n1p2', t: 'mcq', q: 'An intranet is…', o: ['a private network of one organisation using internet technologies', 'another name for the Internet', 'a wireless router', 'a type of cable'], a: 0 },
          { id: 'n1p3', t: 'mcq', q: 'In the client-server model, who processes requests?', o: ['the client', 'the server', 'the printer', 'nobody'], a: 1 },
          { id: 'n1p4', t: 'multi', q: 'Advantages of peer-to-peer:', o: ['no expensive server needed', 'easy to set up', 'central backups', 'no single point of failure'], a: [0, 1, 3] },
          { id: 'n1p5', t: 'match', q: 'Choose the model.', o: [['A school with 600 students and an e-journal', 'client-server'], ['Three laptops at home sharing a printer', 'peer-to-peer']] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q12(a)–(b)', marks: 4, html: '<p>A computer network connects computers to solve common problems.</p><p>(a) Explain how the Client-Server model works. [2]<br>(b) Provide two situations when the Client-Server model may be unstable. [2]</p>', ms: '(a) The client makes a request to a server (1) / the user enters the URL; the browser requests the DNS server; the server responds to the client’s requests (1) / the server sends over the necessary files of the website; the DNS server responds with the IP address of the web server (max 2: 1 for client-side request, 1 for server response). (b) If the server is located at a great distance from the client / if the server receives a large number of requests / if a centralised server is damaged, the data stored on it may be lost (max 2).' },
          { id: 2, src: 'Paper 2, 2022, Q5', marks: 6, html: '<p>All computers of a school are connected to a single network. This means that teachers, students and parents have access to all school data in any area of the school.</p><p>Discuss three benefits and three drawbacks of implementing Intranet for the school network rather than implementing Internet in this case.</p>', ms: 'Benefits: restricted access / keeps students’ records secure; sensitive nature of data / less chance of hacking; limited volume of data / makes searches simpler, quicker / all data is relevant; only authorised people have access, so communications can be considered secure; comments on the intranet can be considered relevant, accurate, informed; possible to work remotely. Drawbacks: greater administration needed to allow parents login rights; shared file access leads to possible accidental deletion / corruption; a server failure will bring the network to a halt; extra spending on devices / specialists. Max 3 for benefits, max 3 for drawbacks; 1 mark only for listing without discussion or without reference to the school network.' },
        ],
        homework: {
          marks: 10, minWords: 200,
          rubric: ['LAN or WAN identified and justified for the scenario (2)', 'Intranet vs Internet: two benefits and two drawbacks for the scenario (4)', 'Client-server or P2P chosen and justified, with one risk and how to reduce it (4)'],
          variants: [
            '<b>Our school network.</b> Describe the school network: is it a LAN or part of a WAN? Discuss two benefits and two drawbacks of the school intranet compared with putting everything on the public Internet. Explain whether the e-journal uses client-server or P2P, name one risk and how to reduce it.',
            '<b>A chain of 5 pharmacies</b> in different cities wants to share stock data. LAN or WAN? Discuss two benefits and two drawbacks of a company intranet. Choose client-server or P2P for the stock database, name one risk and how to reduce it.',
            '<b>A small design studio</b> with 4 designers in one room wants to share files and a printer, and to work from home sometimes. LAN or WAN? Discuss two benefits and two drawbacks of an intranet for them. Choose client-server or P2P, name one risk and how to reduce it.',
          ],
        },
      },

      /* ======================= 2. Connections & topologies ======================= */
      {
        id: 'n2', short: 'Topologies', title: 'Wired and wireless connections, network topologies',
        objectives: ['compare the advantages and disadvantages of wireless and wired connections (11.6.1.4)', 'describe the advantages and disadvantages of bus, ring, star and mesh topologies (11.6.1.5)'],
        source: [PLAN],
        theory: [
          `<h3>Wired or wireless?</h3>${tbl(['', 'Wired (twisted-pair Ethernet, fibre optic)', 'Wireless (Wi-Fi, Bluetooth, mobile 4G/5G)'], [
            ['Speed & reliability', 'faster and more stable; little interference', 'slower, affected by walls, distance and other devices'],
            ['Security', 'harder to intercept – you need physical access', 'signals can be intercepted – needs strong encryption (WPA2/WPA3)'],
            ['Mobility', 'devices stay where the cable is', 'freedom to move; easy to add phones and laptops'],
            ['Cost & installation', 'cables, drilling, more work', 'cheaper and quicker to install, no cables'],
            ['Best for', 'servers, desktop PCs in a lab, video streaming', 'laptops, phones, guests, old buildings'],
          ])}<p><b>Fibre optic</b> cable carries data as light: very high speed over long distances, no electrical interference, but more expensive.</p>`,
          { check: { id: 'n2c1', t: 'mcq', q: 'Which is an advantage of a wired connection?', o: ['more secure and stable', 'users can move freely', 'no cables needed', 'cheaper to install in an old building'], a: 0 } },
          `<h3>Topologies</h3><p>A <b>topology</b> is the layout of how the devices (nodes) of a network are connected.</p>`,
          fig(topo, 'Four basic topologies'),
          tbl(['Topology', 'Advantages', 'Disadvantages'], [
            ['<b>Bus</b>', 'cheap, little cable, easy to add a node', 'if the backbone breaks the whole network fails; collisions; slows down with many nodes'],
            ['<b>Ring</b>', 'data flows in one direction – no collisions; works well under heavy load', 'one broken link or node stops the network; adding nodes disturbs the network'],
            ['<b>Star</b>', 'a broken cable affects only one node; easy to manage and expand; few collisions (with a switch); good performance', 'more cable than bus; if the central switch fails, all nodes stop'],
            ['<b>Mesh</b>', 'many alternative paths – very reliable; if one link fails data goes another way', 'a lot of cable and ports – expensive and complex'],
          ]),
          meme2('Somebody unplugs one cable', ['🚌 Bus / 💍 Ring', '“The WHOLE network is down!”'], ['⭐ Star', '“Only Dana’s PC is offline.”'], ''),
          `<p>Real networks often combine several topologies – a <b>hybrid (mixed)</b> topology, e.g. several star networks joined by a bus backbone.</p>`,
          { check: { id: 'n2c2', t: 'match', q: 'Match the topology to its key weakness.', o: [['Bus', 'a break in the backbone stops everything'], ['Star', 'the central switch is a single point of failure'], ['Mesh', 'expensive – lots of cable'], ['Ring', 'one broken node or link stops the loop']] } },
        ],
        practice: [
          { id: 'n2p1', t: 'tf', q: 'In a star topology, a broken cable to one computer stops the whole network.', a: false },
          { id: 'n2p2', t: 'mcq', q: 'Which topology is the most reliable because data can take alternative routes?', o: ['bus', 'ring', 'star', 'mesh'], a: 3 },
          { id: 'n2p3', t: 'mcq', q: 'A network made of several different topologies is called…', o: ['hybrid / mixed', 'virtual', 'peer', 'cloud'], a: 0 },
          { id: 'n2p4', t: 'multi', q: 'Disadvantages of wireless networks:', o: ['signals can be intercepted', 'interference from walls and devices', 'users can move around', 'usually slower than cable'], a: [0, 1, 3] },
          { id: 'n2p5', t: 'mcq', q: 'Which cable is best for a very fast link between two school buildings 500 m apart?', o: ['fibre optic', 'USB', 'Bluetooth', 'HDMI'], a: 0 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2025, Q8(a)', marks: 3, html: '<p>The following diagram shows how computers are connected to form a LAN (Fig. 3).</p><p>(i) State the name for the network topology in Fig. 3. [1]<br>(ii) Give one advantage of the topology in A. [1]<br>(iii) Give one disadvantage of the topology in C. [1]</p>', img: '/img/topology-2025.png', ms: '(i) Mixed topology – accept hybrid (1). (ii) Easy to manage / equal access to the resources / cheap to install and expand / minimum collision (1). (iii) Requires more cable / resources than a bus topology / if the connecting network device (switch) fails, the attached nodes are disabled / performance depends on the one concentrator, i.e. hub (1). Accept other suitable answers.' },
        ],
        homework: {
          marks: 10, minWords: 180,
          rubric: ['Network diagram with a named topology (2)', 'Topology justified with two advantages and one disadvantage for the scenario (3)', 'Wired / wireless choice for each part of the network justified (3)', 'One way to reduce the main risk of the design (2)'],
          variants: [
            '<b>A new computer lab</b> for 20 PCs, a teacher’s PC, a printer and Wi-Fi for students’ laptops. Draw the network, name the topology and justify it. Decide where to use wired and where wireless connections and why. Suggest how to reduce the main risk of your design.',
            '<b>A small hotel</b> with a reception PC, an office with 3 PCs, CCTV cameras and Wi-Fi for guests on 3 floors. Draw the network, name the topology and justify it. Decide where to use wired and where wireless connections and why. Suggest how to reduce the main risk of your design.',
            '<b>A factory</b> where machine controllers must never lose connection, plus offices and a warehouse with tablets. Draw the network (a hybrid is allowed), name the topologies and justify them. Decide where to use wired and where wireless connections and why. Suggest how to reduce the main risk of your design.',
          ],
        },
      },

      /* ======================= 3. Devices ======================= */
      {
        id: 'n3', short: 'Devices', title: 'Network devices: repeater, hub, switch, router, gateway',
        objectives: ['explain the purpose of network devices: repeater, hub, switch, router, gateway (11.6.1.6)'],
        source: [PLAN],
        theory: [
          tbl(['Device', 'Purpose', 'How smart?'], [
            ['<b>NIC</b> (network interface card)', 'connects a computer to the network; has a unique MAC address', '—'],
            ['<b>Repeater</b>', '<b>regenerates (boosts)</b> a weak signal so it can travel further', 'does not read the data at all'],
            ['<b>Hub</b>', 'connects devices in a LAN; sends every incoming packet to <b>all</b> ports', '“dumb” – creates extra traffic and collisions'],
            ['<b>Switch</b>', 'connects devices in a LAN; reads the destination <b>MAC address</b> and sends the packet <b>only to the right port</b>', 'smart – less traffic, more secure'],
            ['<b>Router</b>', 'connects <b>different networks</b> (e.g. the school LAN to the Internet); reads the destination <b>IP address</b> and, using a <b>routing table</b>, chooses the best path for each packet', 'very smart; often also gives out IP addresses (DHCP) and acts as a firewall'],
            ['<b>Gateway</b>', 'connects networks that use <b>different protocols</b> and translates between them', 'a “translator”'],
            ['<b>Wireless access point</b>', 'lets Wi-Fi devices join a wired network', '—'],
          ]),
          { check: { id: 'n3c1', t: 'mcq', q: 'Which device sends a packet only to the computer it is addressed to (using its MAC address)?', o: ['hub', 'switch', 'repeater', 'modem'], a: 1 } },
          meme2('A packet arrives for PC 3', ['📢 Hub', '“PC1, PC2, PC3, PC4 – this is for somebody!”'], ['📬 Switch', '“PC3, this is yours.”'], ''),
          { check: { id: 'n3c2', t: 'multi', q: 'Purposes of a router (exam 2025):', o: ['directs traffic between different networks / subnetworks', 'uses a routing table to choose the best path', 'boosts a weak signal only', 'routes data packets to their intended destinations'], a: [0, 1, 3] } },
          { check: { id: 'n3c3', t: 'match', q: 'Match the device.', o: [['boosts a weak signal over a long cable', 'repeater'], ['joins networks with different protocols', 'gateway'], ['connects the home LAN to the Internet', 'router']] } },
        ],
        practice: [
          { id: 'n3p1', t: 'tf', q: 'A hub sends incoming data to all connected devices.', a: true },
          { id: 'n3p2', t: 'mcq', q: 'A router decides where to send a packet using…', o: ['the MAC address only', 'the destination IP address and a routing table', 'the file name', 'the colour of the cable'], a: 1 },
          { id: 'n3p3', t: 'fill', q: 'Every network interface card has a unique ________ address.', a: ['mac', 'physical'] },
          { id: 'n3p4', t: 'mcq', q: 'Why is a switch better than a hub?', o: ['less traffic and fewer collisions – data goes only to the right port', 'it is a wireless device', 'it needs no electricity', 'it connects to satellites'], a: 0 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2025, Q8(b)', marks: 2, html: '<p>Identify two purposes of a router.</p>', ms: 'To direct traffic between different subnetworks (1) / …through the routing table, decides the best (often only) path to the destination (1) / to route data packets through the network to their intended destinations (1). Max 2.' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Diagram with the right devices in the right places (2)', 'Purpose of each device explained (4)', 'Hub vs switch decision justified (2)'],
          variants: [
            '<b>School network.</b> Draw how a classroom of 25 PCs, the staff room and the Internet are connected. Show and explain a switch, a router, a wireless access point and (if needed) a repeater. The old lab still uses a hub – should it be replaced by a switch? Justify.',
            '<b>Your home network.</b> Draw how your devices connect to the Internet. Explain the purpose of each device (router, access point, switch if any, NIC). A neighbour offers you an old hub for extra ports – would you use it? Justify.',
            '<b>Two offices</b> 300 m apart must share one Internet connection. Draw the network and explain the role of the switches, the router, a repeater or fibre link and a gateway to an older network that uses a different protocol. Hub or switch for the new office? Justify.',
          ],
        },
      },

      /* ======================= 4. IP & MAC ======================= */
      {
        id: 'n4', short: 'IP & MAC', title: 'IP addresses, MAC addresses and packet routing',
        objectives: ['describe the purpose of an IP address (11.6.2.1)', 'describe the role of the MAC address in packet routing (11.6.2.2)'],
        source: [PLAN],
        theory: [
          `<h3>IP address</h3><p>An <b>IP address</b> is a unique <b>logical</b> address of a device on a network. It is used to <b>identify and locate</b> the device so that data can be sent to it and received from it.</p><ul><li><b>IPv4</b> – 32 bits written as four decimal numbers 0–255 (four octets): <b>192.168.1.15</b>. About 4.3 billion addresses – not enough any more.</li><li><b>IPv6</b> – 128 bits written as eight groups of hexadecimal digits: <b>2001:0db8:85a3::8a2e:0370:7334</b>. A practically unlimited number.</li><li><b>Private</b> addresses (192.168.x.x, 10.x.x.x) are used inside a LAN; <b>public</b> addresses are unique on the Internet.</li><li><b>Static</b> – fixed (servers); <b>dynamic</b> – given out automatically by DHCP and may change.</li></ul>`,
          { check: { id: 'n4c1', t: 'mcq', q: 'Which is a valid IPv4 address?', o: ['192.168.1.300', '10.21.129.46', '2001:db8::1', '00:1A:2B:3C:4D:5E'], a: 1, hints: ['Each of the four numbers must be 0–255.'] } },
          `<h3>MAC address</h3><p>A <b>MAC address</b> is a <b>physical</b> address burnt into the network interface card by the manufacturer: 48 bits written as 6 pairs of hexadecimal digits, e.g. <b>00:1A:2B:3C:4D:5E</b>. The first half identifies the manufacturer, the second – the device.</p>${tbl(['', 'MAC address', 'IP address'], [['Type', 'physical (hardware)', 'logical (network)'], ['Given by', 'manufacturer', 'network administrator or DHCP'], ['Changes?', 'permanent', 'can change when the device moves to another network'], ['Size', '48 bits, hex', 'IPv4 32 bits / IPv6 128 bits'], ['Used by', 'switches – delivery inside a LAN', 'routers – delivery between networks']])}<p>To find the MAC address: command prompt ${'<code>ipconfig /all</code>'} (Windows) or <code>ip link</code> (Linux), or Settings → Network → adapter properties.</p>`,
          meme('IP vs MAC', '🏠 IP = your home address', '🪪 MAC = your passport number', 'you change homes, not passports'),
          `<h3>How packets travel</h3><p>Data is split into small <b>packets</b>. Each packet has a <b>header</b> with the source and destination IP addresses and a sequence number, plus the data (payload). Routers read the destination IP and forward each packet along the best path; different packets may take <b>different routes</b> and arrive out of order – the receiver puts them back in order using the sequence numbers and asks again for lost ones (<b>packet switching</b>).</p><p>Inside the final LAN the switch uses the <b>MAC address</b> to deliver the frame to the exact computer (the IP address is matched to a MAC address by the ARP protocol).</p><p>Problems of packet switching for live video: packets can be delayed or lost, so picture and sound may not be synchronised, the video can stop, and other traffic can slow it down.</p>`,
          { check: { id: 'n4c2', t: 'match', q: 'MAC or IP?', o: [['physical, assigned by the manufacturer, read by switches', 'MAC address'], ['logical, can change on another Wi-Fi, read by routers', 'IP address']] } },
        ],
        practice: [
          { id: 'n4p1', t: 'fill', q: 'How many bits are in an IPv4 address?', a: ['32'] },
          { id: 'n4p2', t: 'fill', q: 'How many bits are in a MAC address?', a: ['48'] },
          { id: 'n4p3', t: 'fill', q: 'Arrange the parts into an IP address: A=1.13 B=.29 C=1.109 D=19 (exam 2023). Write the address.', a: ['191.131.109.29'] },
          { id: 'n4p4', t: 'mcq', q: 'Which command shows the MAC address in Windows?', o: ['ipconfig /all', 'echo mac', 'dir', 'ping'], a: 0 },
          { id: 'n4p5', t: 'multi', q: 'What does a packet header contain?', o: ['source IP address', 'destination IP address', 'sequence number', 'the user’s password'], a: [0, 1, 2] },
          { id: 'n4p6', t: 'tf', q: 'All packets of one file always travel by the same route.', a: false },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2023, Q11(a)–(b)', marks: 3, html: '<p>(a) Explain the purpose of the IP address. [2]<br>(b) Write the correct IP address from the given four parts: A = 1.13, B = .29, C = 1.109, D = 19. [1]</p>', ms: '(a) Unique address of a device on the network (1); used to send and receive data (1); used for the identification and location of a network device (1). Max 2. (b) 191.131.109.29 (order D A C B) (1).' },
          { id: 2, src: 'Paper 1, 2025, Q9(b)–(c)', marks: 4, html: '<p>(b) Write two ways to identify the MAC address of a computer. [2]<br>(c) Describe two differences between a MAC address and an IP address. [2]</p>', ms: '(b) Using the command prompt / cmd; without the command prompt – View network status and tasks; Control Panel / Network and Internet; properties of the NIC / network adapter; software or an online website (max 2). (c) MAC is a physical address, IP is a network address; MAC is assigned by the manufacturer to the device’s network interface, IP is assigned to a device on a network to enable communication; MAC identifies the device, IP identifies a network connection; MAC is permanent while IP is changeable; MAC filtering helps prevent security threats, the IP address has no specific filter (max 2).' },
          { id: 3, src: 'Paper 1, 2024, Q8(b)', marks: 2, html: '<p>A university conducts online classes for students. Data is transmitted using packet switching. State two problems that can arise when using packet switching.</p>', ms: 'Picture and sound not synchronised (1); interruptions / video not continuous (1); can be degraded by other competing traffic (1). Max 2.' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Your own IP and MAC found and the method described (2)', 'Two differences between IP and MAC explained (2)', 'Journey of a packet described step by step with the roles of IP, MAC, router and switch (4)'],
          variants: [
            '<b>Your computer.</b> Find the IP and MAC address of your computer or phone and describe how. Explain two differences between them. Describe step by step how a packet with your homework travels from your home to the school server.',
            '<b>Video lesson.</b> Find the IP and MAC address of the device you use for online lessons and describe how. Explain two differences between them. Describe how packets of the teacher’s video reach you and why the video sometimes freezes.',
            '<b>Online game.</b> Find the IP and MAC address of your device and describe how. Explain two differences between them. Describe how a packet with your move travels to the game server, and why the IP address of your phone changes at school and at home but the MAC does not.',
          ],
        },
      },

      /* ======================= 5. DNS & URL ======================= */
      {
        id: 'n5', short: 'DNS & URL', title: 'Domain name system and URL structure',
        objectives: ['describe the purpose and organisation of the Domain Name System (11.6.2.4)', 'describe the URL structure (11.6.2.5)'],
        source: [PLAN],
        theory: [
          `<h3>Why DNS?</h3><p>Computers find each other by IP addresses, but people remember names. A <b>domain name</b> (nis.edu.kz) is an easy-to-remember representation of an IP address. The <b>Domain Name System</b> is a distributed, hierarchical database of DNS servers that <b>translates domain names into IP addresses</b> – the “phone book” of the Internet.</p>
           <p><b>Domain hierarchy</b> (read from right to left): <b>.</b> root → <b>top-level domain</b> (.kz, .com, .org, .edu) → <b>second-level domain</b> → subdomains. In <b>www.sk.nis.edu.kz</b>: TLD = kz, second level = <b>edu</b>, then nis, sk, www.</p>`,
          { check: { id: 'n5c1', t: 'fill', q: 'State the second-level domain of www.sk.nis.edu.kz (exam 2023).', a: ['edu'] } },
          `<h3>How a name is resolved</h3><ol><li>The browser checks its own <b>cache</b> (and the computer’s hosts file) – maybe it already knows the IP.</li><li>If not, it asks the <b>local DNS server</b> (of the school or provider).</li><li>If the local server doesn’t know, it asks servers <b>higher in the hierarchy</b>: root → TLD (.kz) → authoritative server for the domain.</li><li>The IP address is passed back down to the local server (which caches it) and then to the browser.</li><li>The browser connects to that IP address and downloads the web page.</li></ol>`,
          fig(dns, 'DNS resolution'),
          meme('Typing 93.184.216.34 instead of a website name', '🤯', 'DNS: “Relax, I remember the numbers for you.”', ''),
          `<h3>URL structure</h3><p>A <b>URL</b> (Uniform Resource Locator) is the full address of a resource on the web:</p><p style="font-family:JetBrains Mono,monospace;font-size:14px"><b style="color:#e8251a">https</b>://<b style="color:#18794e">www.nis.edu.kz</b><b style="color:#b7791f">/ru/news</b>/<b>page.html</b>?id=5#top</p>${tbl(['Part', 'Example', 'Meaning'], [['Protocol (scheme)', 'https', 'how to transfer the data'], ['Hostname / domain', 'www.nis.edu.kz', 'which server (converted to IP by DNS)'], ['Path (file location)', '/ru/news/page.html', 'folder and file on the server'], ['Query (optional)', '?id=5', 'parameters, e.g. from a GET form'], ['Fragment (optional)', '#top', 'a place on the page']])}`,
          { check: { id: 'n5c2', t: 'match', q: 'In http://commons.wikimedia.org/wiki/George.jpg identify the parts (exam 2025).', o: [['http', 'protocol'], ['commons.wikimedia.org', 'hostname'], ['/wiki/George.jpg', 'file location (path)']] } },
        ],
        practice: [
          { id: 'n5p1', t: 'mcq', q: 'The main purpose of DNS is…', o: ['to translate domain names into IP addresses', 'to encrypt passwords', 'to send email', 'to connect cables'], a: 0 },
          { id: 'n5p2', t: 'fill', q: 'What is the top-level domain of nis.edu.kz?', a: ['kz', '.kz'] },
          { id: 'n5p3', t: 'order', q: 'Order the DNS lookup.', o: ['browser checks its cache', 'local DNS server is asked', 'higher-level DNS servers are asked', 'IP address is returned to the browser', 'browser connects to the web server'] },
          { id: 'n5p4', t: 'tf', q: 'DNS servers store a list of domain names and their IP addresses.', a: true },
          { id: 'n5p5', t: 'mcq', q: 'In https://school.kz/docs/plan.pdf what is "/docs/plan.pdf"?', o: ['protocol', 'hostname', 'path (file location)', 'IP address'], a: 2 },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q8(a)', marks: 5, html: '<p>Domain name is an easy-to-remember representation of an IP address. Explain how the domain name is used to access a website. Include the role of Domain Name System (DNS) servers in your explanation.</p>', ms: 'A DNS server contains a list of domain names / corresponding IP addresses (1); the browser checks the local (cached) host file to see if it already holds the IP address (1); the local DNS server is queried for the IP address (1); if the local DNS server does not hold it, the query is passed to another DNS server at a higher level until the IP address is resolved (1); the address is passed on to DNS servers lower in the hierarchy (1); when resolved, the IP address is passed to your browser (1); the browser connects to the IP address of the server and downloads the website (1). Max 5.' },
          { id: 2, src: 'Paper 1, 2025, Q9(a), (d); Paper 1, 2023, Q12(d)', marks: 3, html: '<p>(a) Describe the relationship between the IP address and the domain name. [1]<br>(b) Give one example of a URL address indicating: protocol, hostname, file location. [1]<br>(c) State a second-level domain name of the website www.sk.nis.edu.kz. [1]</p>', ms: '(a) The IP address is the numerical identifier for the domain name / used to access the website associated with the domain name (1). (b) e.g. http://commons.wikimedia.org/wiki/George.jpg (1) – do not accept an example without all parts. (c) edu (1).' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['DNS lookup explained in at least five steps (4)', 'Domain hierarchy of the given address analysed (2)', 'Three URLs split into protocol, hostname, path (2)'],
          variants: [
            '<b>nis.edu.kz.</b> Explain step by step what happens when you type www.nis.edu.kz in the browser, including the role of DNS servers. Name the TLD and the second-level domain. Split three URLs from websites you used today into protocol, hostname and path.',
            '<b>egov.kz.</b> Explain step by step what happens when you open egov.kz for the first time and the second time (cache). Name the TLD and the second-level domain of www.astana.egov.kz. Split three URLs from websites you used today into protocol, hostname and path.',
            '<b>Your favourite site.</b> Explain step by step how DNS finds the IP address of your favourite website. Use nslookup or an online DNS lookup to find its IP and describe the result. Split three URLs into protocol, hostname and path.',
          ],
        },
      },

      /* ======================= 6. Protocols ======================= */
      {
        id: 'n6', short: 'Protocols', title: 'Network protocols: HTTP, HTTPS, FTP, FTPS, SMTP, POP3',
        objectives: ['explain the role of network protocols HTTP, FTP, POP3, SMTP, HTTPS, FTPS (11.6.2.3)'],
        source: [PLAN],
        theory: [
          `<h3>What is a protocol?</h3><p>A <b>protocol</b> is a set of rules that devices follow to communicate: the format of the data, how a connection starts and ends, how errors are handled. Different devices and programs can understand each other only if they use the same protocol. <b>TCP/IP</b> is the basic protocol suite of the Internet: IP addresses and routes the packets, TCP establishes the connection, numbers the packets, checks they all arrived and resends lost ones.</p>`,
          tbl(['Protocol', 'Role', 'Example'], [
            ['<b>HTTP</b>', 'transfers web pages (HTML, images, multimedia) between a web server and a browser', 'opening a website'],
            ['<b>HTTPS</b>', 'HTTP + encryption (SSL/TLS): data cannot be read if intercepted; the server’s identity is checked by a certificate', 'online banking, logins, e-gov (padlock in the address bar)'],
            ['<b>FTP</b>', 'transfers files between a client and a server', 'uploading a website to hosting'],
            ['<b>FTPS</b>', 'FTP with encryption (SSL/TLS)', 'sending confidential files'],
            ['<b>SMTP</b>', '<b>sends</b> email from a client to the mail server and between mail servers', 'pressing “Send”'],
            ['<b>POP3</b>', '<b>retrieves</b> email from the mail server to one device; messages are usually deleted from the server', 'old email clients'],
            ['<b>IMAP</b>', 'retrieves email but keeps it on the server – synchronised on all devices', 'Gmail on a phone and a laptop'],
          ]),
          { check: { id: 'n6c1', t: 'match', q: 'Match the protocol to its role (exam 2025).', o: [['TCP/IP', 'establishes a connection between devices on a network'], ['FTP', 'transfers files between a client and a server'], ['POP3', 'retrieves email messages from a mail server'], ['SMTP', 'sends email messages from a client to a mail server']] } },
          meme2('Logging in on a site with…', ['🔓 http://', 'your password travels as plain text'], ['🔒 https://', 'your password is encrypted'], 'Always look for HTTPS'),
          `<p><b>Why FTP is not suitable for live video:</b> FTP breaks the file into packets and re-sends lost or damaged ones, and lets packets that arrived in random order be reassembled – it waits until the file is complete and correct, which is not convenient for continuous streaming (streaming needs speed, not perfect delivery).</p>`,
          { check: { id: 'n6c2', t: 'mcq', q: 'What does the S in HTTPS add?', o: ['security – encryption of the data', 'speed', 'sound', 'storage'], a: 0 } },
        ],
        practice: [
          { id: 'n6p1', t: 'fill', q: 'Which protocol sends email from your client to the mail server?', a: ['smtp'] },
          { id: 'n6p2', t: 'mcq', q: 'You read your email on a phone and a laptop and want both to show the same messages. Use…', o: ['POP3', 'IMAP', 'FTP', 'HTTP'], a: 1 },
          { id: 'n6p3', t: 'mcq', q: 'Uploading website files to a hosting server uses…', o: ['FTP / FTPS', 'SMTP', 'POP3', 'DNS'], a: 0 },
          { id: 'n6p4', t: 'tf', q: 'HTTP encrypts the data sent between the browser and the server.', a: false },
          { id: 'n6p5', t: 'multi', q: 'Which protocols are used for email?', o: ['SMTP', 'POP3', 'IMAP', 'FTP'], a: [0, 1, 2] },
        ],
        trainers: null,
        exam: [
          { id: 1, src: 'Paper 1, 2024, Q8(c)–(d)', marks: 5, html: '<p>(c) State what SMTP and HTTP protocols are used for. [2]<br>(d)(i) Explain why FTP protocol is NOT suitable for live video streaming. [2]<br>(ii) Give an example when it is convenient to use FTP protocol. [1]</p>', ms: '(c) SMTP – used to send and receive email (1); HTTP – transferring multimedia web pages over the Internet (1). (d)(i) FTP breaks data into packets and can re-send lost or damaged packets… (1) …allows packets that arrived in a random order to be reassembled… (1) …which is not convenient for continuous data streaming (1). Max 2. (ii) To transfer files between a client and a server over a network / file sharing (1).' },
          { id: 2, src: 'Paper 1, 2025, Q10(a)', marks: 3, html: '<p>The Internet uses common standard protocols. Match the name of the protocol (TCP/IP, FTP, POP3) with the correct role: (1) used to establish a connection between devices on a network; (2) used for sending email messages from a client to a mail server; (3) used for transferring files between a client and a server on a network; (4) used for retrieving email messages from a mail server.</p>', ms: 'TCP/IP – used to establish a connection between devices on a network; FTP – used for transferring files between a client and a server on a network; POP3 – used for retrieving email messages from a mail server. 1 mark for each protocol (max 3). The role “sending email” is SMTP and is a distractor.' },
        ],
        homework: {
          marks: 8, minWords: 150,
          rubric: ['Each step of the scenario linked to the correct protocol (4)', 'HTTP vs HTTPS explained with a risk (2)', 'POP3 vs IMAP choice justified (2)'],
          variants: [
            '<b>A day online.</b> You open the school website, log in to the e-journal, send an email to your teacher, read her reply on your phone and upload your project to the school server. Name the protocol used at each step and explain its role. Explain the risk of logging in over HTTP. POP3 or IMAP for you? Justify.',
            '<b>A web developer</b> builds a site: uploads files to the host, tests it in the browser, adds a login page, sets up contact-form emails and reads customers’ messages on two devices. Name the protocol at each step and explain its role. Why must the login page use HTTPS? POP3 or IMAP? Justify.',
            '<b>A small business</b> sends invoices by email, shares large design files with clients, runs an online shop with payments and reads email at the office and at home. Name the protocol for each activity and explain its role. Explain why the shop needs HTTPS and FTPS rather than HTTP and FTP. POP3 or IMAP? Justify.',
          ],
        },
      },
    ],

    /* ======================= UNIT TEST 11.3C ======================= */
    test: {
      id: 't3c', title: 'Unit test 11.3C: Network technologies', minutes: 40,
      questions: [
        { id: 't3c01', t: 'match', q: 'LAN or WAN?', o: [['one school building, owned by the school', 'LAN'], ['branches of a bank in several cities', 'WAN']] },
        { id: 't3c02', t: 'mcq', q: 'An intranet is available to…', o: ['everyone in the world', 'only members of the organisation', 'only routers', 'nobody'], a: 1 },
        { id: 't3c03', t: 'mcq', q: 'In which model are all computers equal?', o: ['client-server', 'peer-to-peer', 'star', 'WAN'], a: 1 },
        { id: 't3c04', t: 'multi', q: 'Advantages of client-server:', o: ['central backups', 'central security and user accounts', 'no server needed', 'easy to update software for everyone'], a: [0, 1, 3] },
        { id: 't3c05', t: 'mcq', q: 'Which is an advantage of wireless connections?', o: ['mobility', 'harder to intercept', 'always faster', 'no interference'], a: 0 },
        { id: 't3c06', t: 'match', q: 'Match the topology.', o: [['all nodes connected to one central switch', 'star'], ['one backbone cable', 'bus'], ['many alternative paths', 'mesh'], ['data travels round a loop', 'ring']] },
        { id: 't3c07', t: 'mcq', q: 'If the central switch of a star network fails…', o: ['only one PC stops', 'all nodes stop communicating', 'nothing happens', 'it becomes a mesh'], a: 1 },
        { id: 't3c08', t: 'match', q: 'Match the device.', o: [['regenerates a weak signal', 'repeater'], ['sends data only to the right port using MAC', 'switch'], ['connects different networks using IP', 'router'], ['translates between different protocols', 'gateway']] },
        { id: 't3c09', t: 'tf', q: 'A hub sends data to every connected device.', a: true },
        { id: 't3c10', t: 'fill', q: 'An IPv6 address has ____ bits.', a: ['128'] },
        { id: 't3c11', t: 'mcq', q: 'Which is a MAC address?', o: ['192.168.0.1', '3C:52:82:4A:9F:10', 'nis.edu.kz', '2001:db8::1'], a: 1 },
        { id: 't3c12', t: 'match', q: 'MAC or IP?', o: [['physical, permanent', 'MAC address'], ['logical, can change', 'IP address']] },
        { id: 't3c13', t: 'mcq', q: 'DNS translates…', o: ['domain names into IP addresses', 'IP addresses into MAC addresses', 'HTML into CSS', 'analogue into digital'], a: 0 },
        { id: 't3c14', t: 'fill', q: 'Second-level domain of school.edu.kz?', a: ['edu'] },
        { id: 't3c15', t: 'mcq', q: 'In https://site.kz/pics/logo.png, the hostname is…', o: ['https', 'site.kz', '/pics/logo.png', 'logo'], a: 1 },
        { id: 't3c16', t: 'match', q: 'Match the protocol.', o: [['sends email', 'SMTP'], ['retrieves email to one device', 'POP3'], ['transfers files', 'FTP'], ['secure web pages', 'HTTPS']] },
        { id: 't3c17', t: 'tf', q: 'All packets of one message must follow the same route.', a: false },
        { id: 't3c18', t: 'mcq', q: 'A set of rules for communication between devices is a…', o: ['protocol', 'topology', 'domain', 'packet'], a: 0 },
      ],
      written: [
        { html: '<p>Explain how a domain name is used to access a website. Include the role of DNS servers in your explanation.</p>', marks: 5, min: 60, ms: 'DNS servers hold domain names with their IP addresses (1); browser checks its cache (1); local DNS server is queried (1); if unknown, the query goes to higher-level servers (root, TLD, authoritative) until resolved (1); the IP is returned to the browser (1); the browser connects to the server’s IP and downloads the page (1). Max 5.' },
        { html: '<p>A school is building a new computer lab. Recommend a topology and explain one advantage and one disadvantage. Then explain why a switch is better than a hub for this lab, and the role of the router.</p>', marks: 5, min: 60, ms: 'Topology named (star expected) (1); advantage, e.g. a broken cable affects one PC / easy to manage (1); disadvantage, e.g. central switch is a single point of failure / more cable (1); switch sends data only to the destination port using MAC – less traffic, fewer collisions, more secure (1); router connects the lab LAN to other networks / the Internet and chooses paths using IP addresses (1).' },
      ],
    },
  });
})();
