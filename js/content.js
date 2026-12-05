/* sitedeki yazı değişecekse dokunulacak tek dosya
   ağacın bütün düğümleri burda, renderer'larda tek satır metin yok

   bi item'da neler var
     id  benzersiz slug
     title  kartın başlığı
     node  yaprağın üstündeki kısa etiket, yoksa title kullanılıyor
     subtitle  kurum · tarih satırı
     icon  index.html'deki <symbol> id'si, başındaki "i-" olmadan
     summary  subtitle'ın altındaki tek satır
     bullets  düz string dizisi, kısa tut
     tags  teknoloji chipleri. {label, section, item} objesi de olabilir
       onlar o beceriyi kanıtlayan yaprağa atlayan chipe dönüşüyor
     links  [{label, href, kind}] kind: web|github|appstore|playstore|email|linkedin
     media  [{src, alt, w, h, wide}] ekran görüntüsü şeridi
       olmayan dosyalar sessizce atlanıyor, boş slot bırakabilirsin
       w/h gerçek piksel boyutu (layout shift), wide: true yatay demek
     stats  [{value, label}] summary altındaki ikili sayı kutuları
     flagship  true olursa daha büyük altın meyve yaprak ve daha dolu kart
     theme  "dark" kart başlığına Phera'nın siyaha yakın bandını veriyor
     note  kartın en altındaki el yazısı not
     hidden  true dersen item siteden kayboluyor, budamak kolay olsun diye
     dx, dy  yaprak kötü bi yere düştüyse şu kadar piksel oynat */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.CONTENT = {

  // kök düğüme (me!) tıklayınca bu açılıyor
  about: {
    id: "about",
    title: "Deniz Karakoyun",
    subtitle: "Computer Engineering @ METU · class of 2027 · Ankara, Türkiye",
    icon: "tree",
    summary: "Campus apps, outfit planning, daily CS study cards — and a lot of hours spent a few layers below the surface.",
    bullets: [
      "Guild — a campus community app I built end to end (iOS, Android, web, backend, admin), live at nine universities and counting.",
      "Also built Vestura, an outfit planner that works around a budget, and CENG Daily, a daily study tool grounded in my own course material.",
      "Completed my KUARTIS internship and StateDecider — a C++17 / ROS 2 lifecycle-management system developed with Domain-Driven Design (DDD) and Test-Driven Development (TDD). Architecture diagrams are public; source code is private.",
      "Where I'm headed: OS & low-level systems, with algorithm design a close second. Next up: OS, embedded, robotics or infra work — C, C++, Linux, ROS 2.",
      "Outside code: time with friends and anything physical. References available on request.",
    ],
    tags: [],
    links: [
      { label: "Download CV (PDF · Aug 2026)", href: "assets/cv/Deniz_Karakoyun_CV.pdf", kind: "download", download: true },
      { label: "GitHub", href: "https://github.com/karakoyundenizz", kind: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/deniz-karakoyun-2235b922a/", kind: "linkedin" },
      { label: "karakoyun.deniz@metu.edu.tr", href: "mailto:karakoyun.deniz@metu.edu.tr", kind: "email" },
    ],
    note: "root node = me. everything else grew from here.",
  },

  sections: [

    // eğitim
    {
      id: "education",
      label: "Education",
      icon: "gradcap",
      accent: "gold",
      items: [
        {
          id: "metu",
          title: "Middle East Technical University",
          node: "METU · CENG",
          subtitle: "B.Sc. Computer Engineering · 2021 – 2027 (expected) · Ankara",
          icon: "gradcap",
          summary: "Operating systems, computer organization, algorithms — and the exam rank that got me in the door.",
          stats: [
            { value: "3.62 / 4.00", label: "CGPA" },
            { value: "799th / ~3M", label: "YKS rank, 2021" },
          ],
          bullets: [],
          tags: ["Operating Systems", "Computer Organization", "Algorithms", "Embedded"],
          links: [],
          media: [
            { src: "assets/img/metu-ceng.webp", alt: "The METU Department of Computer Engineering entrance", w: 1000, h: 667, wide: true },
          ],
          note: "seed of this tree: 799th out of ~3,000,000 in the national university exam",
        },
        {
          id: "highschool",
          title: "Süleyman Demirel Anatolian High School",
          node: "High School",
          subtitle: "2017 – 2021",
          icon: "star",
          summary: "Graduated with 94.41 / 100.",
          bullets: [],
          tags: [],
          links: [],
        },
      ],
    },

    // iş deneyimi
    {
      id: "experience",
      label: "Experience",
      icon: "briefcase",
      accent: "honey",
      items: [
        {
          id: "kuartis",
          title: "KUARTIS — Software Engineering Intern",
          node: "KUARTIS · '26",
          subtitle: "2026 · completed · Ankara",
          icon: "gps",
          summary: "Completed StateDecider — C++17 / ROS 2 lifecycle management with DDD and TDD.",
          bullets: [
            "Built Monitor and Enforcer nodes: one observes lifecycle states; the other reconciles them with mission targets and reports system readiness.",
            "Separated ROS communication from decision logic, with asynchronous state transitions and bounded queues between communication and decision work.",
            "Applied Domain-Driven Design (DDD) to model lifecycle states and mission rules, keeping domain and application logic independent of ROS 2 infrastructure.",
            "Used Test-Driven Development (TDD): failing tests first, implementation next, then refactoring; complemented unit tests with integration scenarios and a browser demo connected to real ROS 2 nodes.",
            "Also worked on C++17 GNSS signal-health monitoring on NVIDIA Jetson, using test-first fixes for silent GPS data and a test-harness data race.",
          ],
          tags: ["ROS 2", "DDD", "TDD", "C++17", "Lifecycle Nodes", "Concurrency", "GoogleTest"],
          links: [
            { label: "StateDecider · architecture on GitHub", href: "https://github.com/karakoyundenizz/StateDecider", kind: "github" },
          ],
          note: "Implementation completed. Source code is kept private for confidentiality; the GitHub repository shares the draw.io architecture diagrams.",
          logo: "assets/img/kuartis.png",
        },
        {
          id: "aselsan-ce",
          title: "ASELSAN — Candidate Engineer",
          node: "ASELSAN · '26",
          subtitle: "Feb – Jul 2026 · candidate-engineer programme · Ankara",
          icon: "chip",
          summary: "High-volume data pipelines for system evaluation.",
          bullets: [
            "Built the C++ pipelines that chew through millions of data points per run for system evaluation and offline experiments.",
            "Owned the multithreading and synchronization that kept those streams race-free.",
          ],
          tags: ["C++", "Multithreading", "Data Pipelines"],
          links: [],
          logo: "assets/img/aselsan-logo.jpg",
        },
        {
          id: "romer",
          title: "ROMER — Undergraduate Researcher",
          node: "ROMER · '26",
          subtitle: "Jan – Jul 2026 · METU Robotics & AI Center",
          icon: "bee",
          summary: "Teaching computers to tell which way a honey bee is facing.",
          bullets: [
            "Trained CNN and ResNet classifiers that read a honey bee's heading from a top-down frame.",
            "Owned the loop end to end: built the dataset, trained, tuned, and went back to the failure cases.",
          ],
          tags: ["Python", "CNN", "ResNet", "Computer Vision"],
          links: [],
          media: [
            { src: "assets/img/romer-bee.webp", alt: "A honey bee from the ROMER orientation-detection dataset", w: 900, h: 506 },
          ],
          logo: "assets/img/romer-logo.jpg",
          note: "yes, the bee flying around this tree is a colleague",
        },
        {
          id: "bites",
          title: "BİTES — Software Engineering Intern",
          node: "BİTES · '25",
          subtitle: "Aug – Sep 2025 · Ankara",
          icon: "window",
          summary: "A team & project management desktop app.",
          bullets: [
            "Shipped C# / WPF features for users, teams, projects and tasks — MVVM, data binding, validation.",
            "Wrote xUnit tests with mocks, and reshaped the task screens after rounds of user feedback.",
          ],
          tags: ["C#", "WPF", "MVVM", "xUnit"],
          links: [],
          logo: "assets/img/bites-logo.jpg",
        },
        {
          id: "aselsan-intern",
          title: "ASELSAN — Intern",
          node: "ASELSAN · '25",
          subtitle: "Jul – Aug 2025 · Ankara",
          icon: "chip",
          summary: "Testing embedded systems, automating the boring parts.",
          bullets: [
            "Wrote C++ unit tests with GoogleTest for embedded systems.",
            "Automated GUI test workflows with Python and Pywinauto.",
          ],
          tags: ["C++", "GoogleTest", "Python", "Pywinauto"],
          links: [],
          logo: "assets/img/aselsan-logo.jpg",
        },
        {
          id: "exa4mind",
          title: "EXA4MIND — Data Mining Intern",
          node: "EXA4MIND · '24",
          subtitle: "Aug – Sep 2024 · EU Horizon research project",
          icon: "flow",
          summary: "Low-latency streaming pipelines for scientific data.",
          bullets: [
            "Built streaming pipelines for scientific data with Kafka, Flink and ZeroMQ.",
            "Benchmarked ZeroMQ against Kafka on latency and throughput and wrote up the trade-offs.",
          ],
          tags: ["Kafka", "Flink", "ZeroMQ"],
          links: [
            { label: "Benchmark write-up (PDF)", href: "https://github.com/karakoyundenizz/EXA4MIND/blob/main/zeroMQkafka.pdf", kind: "github" },
          ],
          logo: "assets/img/exa4mind-logo.jpg",
        },
      ],
    },

    // ürünler ve günlük hayatta işe yarayan araçlar
    {
      id: "products",
      label: "Products",
      icon: "star",
      accent: "maroon",
      items: [
        {
          id: "guild",
          title: "Guild",
          node: "Guild",
          subtitle: "Co-founder & sole developer · App Store · Google Play",
          icon: "star",
          summary: "A student community app for Turkey — verify with your university email, get your whole campus in one feed.",
          stats: [
            { value: "9", label: "universities live" },
            { value: "5", label: "surfaces, one dev" },
          ],
          bullets: [
            "Co-founded with my close friend Emirhan Güler at METU; I built and shipped the code — iOS, Android, web, backend, admin.",
            "Forum with anonymous posts and polls, events with seat reservations and door check-in, student societies, and a nationwide opportunities board.",
            "Live at nine universities — METU, Hacettepe, Ankara University and more — and the list keeps growing (the current one is on getguild.app).",
            "Reached 200+ users (as of August 2026; may have changed).",
          ],
          tags: [],
          note: "built between exams. the door check-in scanner was the fun part.",
          links: [
            { label: "getguild.app", href: "https://getguild.app", kind: "web" },
            { label: "App Store", href: "https://apps.apple.com/app/id6761904539", kind: "appstore" },
            { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.metustars.guild", kind: "playstore" },
          ],
          media: [
            { src: "assets/img/guild-shot-feed.webp", alt: "Guild home feed screen with ranked posts", w: 640, h: 1384 },
            { src: "assets/img/guild-shot-events.webp", alt: "Guild discover screen listing campus events", w: 640, h: 1384 },
            { src: "assets/img/guild-shot-forum.webp", alt: "Guild forum thread with anonymous posts and a poll", w: 640, h: 1384 },
            { src: "assets/img/guild-shot-unimnet.webp", alt: "Guild Ünimnet screen with featured nationwide opportunities", w: 640, h: 1384 },
          ],
          logo: "assets/img/guild-icon.png",
          flagship: true,
          live: true,
        },
        {
          id: "phera",
          title: "Phera Labs",
          node: "Phera Labs",
          subtitle: "Co-founder & developer · pheralabs.com",
          icon: "star",
          summary: "An art-tech startup's platform — students exhibit digital art, and the best of it joins an international NFT collection.",
          bullets: [
            "Co-founded and grew it with my high school friend Sabri Ilgaz; I built the platform — design, frontend, backend, database, admin.",
            "\"Phera-Land\": a 360° drag-to-spin gallery you can wander through.",
            "Also built the commerce side: limited prints, QR-ticketed events, referral rewards.",
            "Featured 25 artists (as of August 2026; may have changed).",
          ],
          tags: [],
          note: "the 360° gallery started as a weekend experiment. it stayed.",
          links: [
            { label: "pheralabs.com", href: "https://pheralabs.com", kind: "web" },
          ],
          logo: "assets/img/phera-mark.jpg",
          flagship: true,
          live: true,
          theme: "dark",
        },
        {
          id: "vestura",
          title: "Vestura",
          node: "Vestura",
          subtitle: "Creator & developer · outfit & wardrobe planner · web preview",
          icon: "star",
          summary: "What can I wear, and what will the whole outfit cost? A planner that brings your wardrobe, style and budget into the same decision.",
          bullets: [
            "Built the React Native / Expo app and TypeScript backend, from the outfit rules to the screens that explain each choice.",
            "The solver considers clothing compatibility, size, season and shipping costs together, with room for pieces you already own.",
            "Wardrobe tools cover saved outfits, packing lists and occasion planning, with separate style preferences for work, weekends and events.",
            "Kept the outfit rules independent of the UI and database, with tests around compatibility, budget limits and ranking. Real retailer feeds are the next step.",
          ],
          tags: ["TypeScript", "React Native", "Expo", "PostgreSQL", "Constraint Solving"],
          links: [
            { label: "Explore the web preview", href: "https://vestura.denizkarakoyun.com", kind: "web" },
          ],
          media: [
            { src: "assets/img/vestura-solve.webp", alt: "Vestura outfit planner with occasion, wardrobe and season choices", w: 390, h: 844 },
            { src: "assets/img/vestura-pieces.webp", alt: "Vestura clothing silhouette with per-category size and preference controls", w: 390, h: 844 },
          ],
          note: "one outfit, one budget. the shipping bill counts too.",
          logo: "assets/img/vestura-icon.png",
          flagship: true,
        },
        {
          id: "ceng-daily",
          title: "CENG Daily",
          node: "CENG Daily",
          subtitle: "Creator & developer · daily CS study cards · web & iPhone widget",
          icon: "gradcap",
          summary: "One computer science topic a day, built from the lecture slides, past exams and textbooks I actually study.",
          stats: [
            { value: "4", label: "CS tracks" },
            { value: "TR / EN", label: "reading modes" },
          ],
          bullets: [
            "A Python pipeline retrieves relevant passages with BM25, then gives them to an LLM to draft a study card with references back to the course material.",
            "Each card works through the topic with code, complexity analysis, a solved example and self-check questions with answers.",
            "Built a bilingual reader with a searchable archive, plus an iPhone widget and offline reader in Scriptable.",
            "Scheduled generation rotates through algorithms, data structures, computer architecture and operating systems. Only the generated cards and site are published; the source corpus stays private.",
          ],
          tags: ["Python", "BM25", "LLM", "JavaScript", "GitHub Actions", "Scriptable"],
          links: [
            { label: "Read today's card", href: "https://denizkarakoyun.com/ceng-daily-site/", kind: "web" },
            { label: "Browse the archive", href: "https://denizkarakoyun.com/ceng-daily-site/?view=archive", kind: "web" },
          ],
          media: [
            { src: "assets/img/ceng-daily-card.webp", alt: "CENG Daily study card on pipeline data hazards, with a topic outline and explanation", w: 1280, h: 720, wide: true },
            { src: "assets/img/ceng-daily-archive.webp", alt: "CENG Daily archive with search and filters for algorithms, data structures, architecture and operating systems", w: 1280, h: 720, wide: true },
          ],
          note: "a little of the syllabus, every day.",
          flagship: true,
          live: true,
        },
        {
          id: "dolas",
          title: "dolaş",
          node: "dolaş",
          subtitle: "Creator & developer · day planner for İstanbul & Ankara · web",
          icon: "gps",
          summary: "Pick a city, a day and what you're into — get the day hour by hour: what to see, where to eat, and which line to take in between.",
          stats: [
            { value: "226", label: "hand-picked places" },
            { value: "2", label: "hand-built cities" },
          ],
          bullets: [
            "A beam-search planner that works around opening hours, prayer times at mosques, meal windows and sunset, and lets you pick how many places to see.",
            "Step-by-step transit — which line, which direction, how many stops — across metro, tram, funicular, cable car and ferry lines, plus İETT buses from public GTFS data.",
            "A food atlas with hand-drawn dishes, from simit to sushi: mark one and it becomes a meal in the plan. The whole route opens in Google Maps in one tap.",
            "A pixel travel companion plays the day back, or goes step by step as you tap “arrived” or “ate”: it walks the route on the map, rides the tram, ferry or taxi, and eats, takes photos or waves at each stop.",
            "Any other city loads live from OpenStreetMap; the weather comes from Open-Meteo.",
          ],
          tags: ["TypeScript", "React", "Vite", "Beam Search", "GTFS", "OpenStreetMap"],
          links: [
            { label: "Plan a day", href: "https://denizkarakoyun.com/dolas/", kind: "web" },
            { label: "Food atlas", href: "https://denizkarakoyun.com/dolas/#lezzet", kind: "web" },
          ],
          media: [
            { src: "assets/img/dolas-plan.webp", alt: "dolaş day plan for İstanbul: a pixel companion crosses on the ferry, on the route map and beside the timed stops", w: 1280, h: 720, wide: true },
            { src: "assets/img/dolas-atlas.webp", alt: "dolaş food atlas with hand-drawn İstanbul dishes and where to eat them", w: 1280, h: 720, wide: true },
          ],
          note: "it won't let you skip breakfast.",
          logo: "assets/img/dolas-icon.png",
          dx: -12, dy: -30,
          flagship: true,
          live: true,
        },
      ],
    },

    // projeler, sistem işleri ve okul
    {
      id: "projects",
      label: "Projects",
      icon: "rocket",
      accent: "plum",
      items: [
        {
          id: "orchestrator",
          title: "Concurrent Data Pipeline Orchestrator",
          node: "Orchestrator",
          subtitle: "C · Unix system programming",
          icon: "tree",
          summary: "A process controller running multi-stage CSV pipelines with fork, exec and pipes.",
          bullets: [
            "Like a shell pipeline, but shaped like a tree: every stage runs as its own process, and streams merge upward through sub-merger nodes.",
            "The tricky part was the plumbing — deadlock-free IPC over Unix domain sockets, so no stage ever blocks another.",
          ],
          tags: ["C", "fork/exec", "IPC", "Unix sockets"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG334---Operating-Systems/tree/main/Hw1", kind: "github" },
          ],
          media: [
            { src: "assets/img/orchestrator-figs.png", alt: "The assignment's structure figures: an operator chain pipeline (sort, filter, unique) and the N-ary merger tree", w: 830, h: 600, wide: true },
          ],
          note: "this project is also a tree — of processes. trees all the way down.",
        },
        {
          id: "crossroad",
          title: "Crossroad — a monitor for a shared intersection",
          node: "Crossroad",
          subtitle: "C++ · pthreads · monitors & condition variables",
          icon: "crossroad",
          summary: "An intersection where every car is a thread — no collisions, no deadlock, and nobody waits forever.",
          stats: [
            { value: "100 / 100", label: "grader score" },
            { value: "0", label: "violations, deadlocks, races" },
          ],
          bullets: [
            "Cars from perpendicular directions must never be inside at once, cars from the same direction cross in parallel, higher-priority lanes go first — and among equals, whoever arrived first.",
            "Every car gets its own condition variable instead of one per lane, so a hand-over wakes exactly the threads that can actually move.",
            "Each lane is a min-heap keyed by a monotone arrival ticket, so \"is it my turn?\" is a single peek — that's what keeps the ordering starvation-free.",
          ],
          tags: ["C++", "pthreads", "Monitors", "Condition variables", "Deadlock freedom"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG334---Operating-Systems/tree/main/Hw2", kind: "github" },
          ],
          media: [
            { src: "assets/img/crossroad-grader.webp", alt: "Grader output on my run: no synchronization violations and no deadlocks — every thread completed its exact route", w: 1100, h: 358, wide: true },
          ],
          note: "the whole thing is one Monitor subclass. the lock discipline is impossible to get wrong.",
        },
        {
          id: "ext2merge",
          title: "mergeext2fs — merging filesystems by hand",
          node: "ext2 merge",
          subtitle: "C++ · ext2 on-disk format · raw block I/O",
          icon: "db",
          summary: "git merge, one layer down: three ext2 disk images folded into one with nothing but open, read, write and lseek.",
          stats: [
            { value: "100 / 100", label: "all five cases" },
            { value: "~1.3k", label: "lines of C++" },
          ],
          bullets: [
            "A base image and two branches that each grew files, directories and appended content. The tool prints what the merge would do, then edits the base image in place to do it.",
            "No mount, no libext2fs — inodes, bitmaps, directory entries and indirect block chains are all read and rewritten by hand, and every counter the kernel would normally maintain has to stay consistent or e2fsck screams.",
            "The fiddly parts: walking direct → single → double → triple indirect blocks, splicing a new entry into a directory's packed slack list, and rewriting the superblock and group-descriptor backups.",
          ],
          tags: ["C++", "Filesystems", "ext2", "Systems programming", "Bit manipulation"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG334---Operating-Systems/tree/main/Hw3", kind: "github" },
          ],
          media: [
            { src: "assets/img/ext2-grader.webp", alt: "The official grader's final report: every test case 100.00, final grade 100.00 / 100.00", w: 1000, h: 744 },
          ],
          note: "the most fun I've had with a hex dump.",
        },
        {
          id: "networks",
          title: "Simulating and Reading Networks",
          node: "Networks",
          subtitle: "OMNeT++ / INET · Wireshark · CENG435",
          icon: "flow",
          summary: "Three assignments: measure a network, read a network, address a network.",
          bullets: [
            "Built the Ethernet topologies in OMNeT++ and swept them — throughput against offered load, the saturation knee at ~95.4 Mbps, delay and jitter, and chains of switches with and without bit errors. Ten seeds per point, so the curves come with confidence intervals.",
            "Reconstructed a break-in from a packet capture: which accounts were real, whose password leaked, which IP was brute-forcing the login endpoint, and the file it walked out with — all from plaintext HTTP.",
            "Six INET configurator labs, from wildcard auto-assignment inside METU's own 144.122.0.0/16 to asymmetric routing across a diamond of routers and hierarchical addressing with optimized tables.",
          ],
          tags: ["OMNeT++", "INET", "Wireshark", "TCP/IP", "Routing", "Network forensics"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG435---Data-Communications-and-Networking", kind: "github" },
          ],
          media: [
            { src: "assets/img/net-wireshark.webp", alt: "Wireshark filtered on the attacker's IP: a run of GET /login/root/... password guesses, then the GET for alice's receipt.xlsx", w: 1200, h: 496, wide: true },
            { src: "assets/img/net-saturation.webp", alt: "Throughput against interarrival time on a log scale — flat at about 95.4 Mbps once the interarrival time drops below 0.1 ms", w: 1100, h: 733, wide: true },
          ],
          note: "the wireshark shot is the actual capture. you can read the break-in off the Info column.",
        },
        {
          id: "y86",
          title: "Pipelined Processor Optimization",
          node: "Y86-64",
          subtitle: "Assembly · HCL · Y86-64",
          icon: "chip",
          summary: "Extended a pipelined processor simulator, then made a bilateral filter run 2.1× faster on it.",
          stats: [
            { value: "2.1×", label: "speedup" },
            { value: "1442 → 688", label: "cycles / element" },
          ],
          bullets: [
            "Y86-64 is a teaching version of x86-64 — I worked on the processor itself, adding instructions and resolving data and control hazards in its control logic.",
            "Then tuned programs to run fast on it: loop unrolling, instruction reordering, custom functions — every saved cycle counts.",
          ],
          tags: ["HCL", "Assembly", "Pipelining", "Hazard resolution"],
          links: [
            { label: "Processor (HCL)", href: "https://github.com/karakoyundenizz/CENG331---COMPUTER-ORGANIZATION/tree/main/ARCHITECTURE", kind: "github" },
            { label: "Performance lab", href: "https://github.com/karakoyundenizz/CENG331---COMPUTER-ORGANIZATION/tree/main/PERFORMANCE", kind: "github" },
          ],
          media: [
            { src: "assets/img/perf-results.webp", alt: "My actual benchmark run on the course server: bilateral filter down from 1442 to 688 CPE — a 2.1x speedup", w: 1100, h: 612, wide: true },
          ],
          note: "the screenshot is the real run, not a slide.",
        },
        {
          id: "bomblab",
          title: "Bomb & Attack Labs",
          node: "Bomb Lab",
          subtitle: "x86-64 · GDB · reverse engineering",
          icon: "terminal",
          summary: "Defused a multi-stage binary bomb with GDB and a disassembler.",
          stats: [
            { value: "6 / 6", label: "phases defused" },
            { value: "0", label: "explosions" },
          ],
          bullets: [
            "Each phase hides a password inside a binary — you disassemble it, watch the registers, and read the logic backwards. Every phase ends in a call to explode_bomb; guess wrong and it goes off.",
            "Then switched sides: crafted code-injection and return-oriented-programming exploits against vulnerable binaries, in a sandboxed course lab.",
          ],
          tags: ["x86-64", "GDB", "Reverse Engineering", "ROP"],
          links: [
            { label: "Bomb Lab", href: "https://github.com/karakoyundenizz/CENG331---COMPUTER-ORGANIZATION/tree/main/BOMB", kind: "github" },
            { label: "Attack Lab", href: "https://github.com/karakoyundenizz/CENG331---COMPUTER-ORGANIZATION/tree/main/ATTACK", kind: "github" },
          ],
          media: [
            { src: "assets/img/bomb-asm.webp", alt: "GDB disassembly of phase_2 from my bomb, with the explode_bomb branch at the bottom", w: 1000, h: 717, wide: true },
            { src: "assets/img/bomb-defused.webp", alt: "Terminal output: all six phases defused — Congratulations! You've defused the bomb!", w: 1000, h: 551, wide: true },
          ],
          note: "all six phases defused. my favourite kind of puzzle.",
        },
        {
          id: "pic18",
          title: "PIC18 Embedded Systems",
          node: "PIC18",
          subtitle: "Assembly / C (PIC18F8722) · MPLAB X",
          icon: "chip",
          summary: "Bare-metal microcontroller work: a Flappy Bird game on an LED matrix, a timer-free round-robin scheduler, and a serial link for an EV charging cabinet.",
          bullets: [
            "Flappy Bird on the board's LED grid: the bird flaps on a button interrupt, gravity pulls it down, pipes scroll in from the right, collisions end the game — and a 7-segment display keeps score. Timer0 is a 50 ms tick and every rhythm in the game is counted off it.",
            "A separate control task: round-robin scheduling of three state machines with no hardware timers or interrupts at all — every deadline met by counting instructions.",
            "For a three-port EV charging cabinet, I wrote the serial link to its supervisor: EUSART at 115200, lock-free ring buffers both ways, a frame parser that silently drops malformed input, and silent recovery from overrun and framing errors.",
          ],
          tags: ["PIC18", "Assembly", "C", "Interrupts", "EUSART", "ADC", "Embedded"],
          links: [
            { label: "Flappy Bird (THE2)", href: "https://github.com/karakoyundenizz/CENG336---Embedded-Systems-Development/tree/main/THE2", kind: "github" },
            { label: "Round robin (THE1)", href: "https://github.com/karakoyundenizz/CENG336---Embedded-Systems-Development/tree/main/THE1", kind: "github" },
            { label: "EV cabinet (THE3)", href: "https://github.com/karakoyundenizz/CENG336---Embedded-Systems-Development/tree/main/THE3", kind: "github" },
          ],
          media: [
            { src: "assets/img/pic18-board.webp", alt: "The actual PIC18 development board with the Flappy Bird LED game area marked, next to its LED grid layout", w: 950, h: 320, wide: true },
          ],
          note: "the board photo is my Flappy Bird — bird on the left, pipes scrolling in",
          dx: 14, dy: -10,
        },
        {
          id: "flightfinder",
          title: "Flight Finder",
          node: "Flight Finder",
          subtitle: "C++ · graph theory",
          icon: "plane",
          summary: "A flight search engine on a directional multigraph.",
          bullets: [
            "Airports are nodes, flights are edges — and since two cities can be connected by many flights, it's a multigraph, backed by a hash table for fast lookups.",
            "Dijkstra with heuristics that blend ticket cost and travel time, plus airline filtering.",
          ],
          tags: ["C++", "Dijkstra", "Hash Table"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG-213", kind: "github" },
          ],
          media: [
            { src: "assets/img/flight-listing.png", alt: "The MultiGraph data layout: GraphEdge and GraphVertex structs with adjacency lists in C++", w: 1000, h: 640, wide: true },
          ],
        },
        {
          id: "modelhub",
          title: "AI Model Hub Database",
          node: "Model Hub DB",
          subtitle: "Java · SQL · H2",
          icon: "db",
          summary: "A normalized database for models, datasets and training runs.",
          bullets: [
            "Schema design first: normalized tables that track which model trained on which dataset, and how each run went.",
            "SQL analytics on top — user reputation scores and model performance metrics.",
          ],
          tags: ["Java", "SQL", "Database Design"],
          links: [
            { label: "Code on GitHub", href: "https://github.com/karakoyundenizz/CENG351---Data-Management-and-File-Structures/tree/main/PA1", kind: "github" },
          ],
          media: [
            { src: "assets/img/modelhub-schema.webp", alt: "The platform's relational schema: Users, Organizations, Models, ModelVersions, Datasets, Runs, Results and their references", w: 1000, h: 1160 },
          ],
        },
        {
          id: "kso",
          title: "KSO — Marine Biodiversity Platform",
          node: "KSO",
          subtitle: "Team of two · Software Engineering (CENG350)",
          icon: "flow",
          summary: "Architecture design for the Koster Seafloor Observatory — spotting marine species in seafloor video with ML and citizen science.",
          stats: [
            { value: "74", label: "pages of SAD" },
            { value: "6", label: "subsystems" },
          ],
          bullets: [
            "Co-authored a 74-page Software Architecture Description: six subsystems, from a researcher web UI to a YOLO-based detection pipeline trained on HPC.",
            "The loop that makes it work: volunteers annotate footage on Zooniverse, annotations retrain the models, results flow to global biodiversity databases (GBIF, OBIS) in Darwin Core format.",
            "Full UML set — component, class, sequence, state and activity diagrams — plus the SRS.",
          ],
          tags: ["Software Architecture", "UML", "Requirements (SRS)", "Architecture (SAD)", "ML System Design"],
          links: [
            { label: "The architecture (74pp PDF)", href: "https://github.com/karakoyundenizz/CENG350---Software-Engineering/blob/main/PROJECT%20DOCUMENT/Project.pdf", kind: "github" },
            { label: "The requirements (68pp PDF)", href: "https://github.com/karakoyundenizz/CENG350---Software-Engineering/blob/main/PROJECT%20DOCUMENT/SRS.pdf", kind: "github" },
          ],
          media: [
            { src: "assets/img/kso-components.png", alt: "KSO component diagram: researcher, data management, citizen science, model API and ML/HPC subsystems", w: 1120, h: 560, wide: true },
            { src: "assets/img/kso-classes.webp", alt: "KSO internal interfaces class diagram", w: 1000, h: 1230 },
          ],
          note: "diagrams straight from our SAD — drawn box by box in StarUML",
        },
      ],
    },

    // yetenekler
    {
      id: "skills",
      label: "Skills",
      icon: "wrench",
      accent: "teal",
      items: [
        {
          id: "sk-languages",
          title: "Languages",
          node: "Languages",
          icon: "chip",
          summary: "The ones I think in.",
          bullets: [],
          tags: ["C", "C++", "C#", "x86-64 Assembly", "Java", "Python", "SQL", "Haskell", "TypeScript", "JavaScript", "Verilog"],
          links: [],
        },
        {
          id: "sk-systems",
          title: "Systems & Low-level",
          node: "Systems ♥",
          icon: "chip",
          summary: "Home turf. Every chip below is a link to the leaf that proves it.",
          bullets: [],
          tags: [
            { label: "OS internals", section: "projects", item: "orchestrator" },
            { label: "Multithreading & sync", section: "projects", item: "crossroad" },
            { label: "Filesystem internals", section: "projects", item: "ext2merge" },
            { label: "Unix system programming", section: "projects", item: "orchestrator" },
            { label: "Computer organization", section: "projects", item: "y86" },
            { label: "Performance tuning", section: "projects", item: "y86" },
            { label: "Reverse engineering", section: "projects", item: "bomblab" },
            { label: "Networking & protocols", section: "projects", item: "networks" },
            { label: "ROS 2", section: "experience", item: "kuartis" },
            { label: "Embedded (PIC18, Jetson)", section: "projects", item: "pic18" },
            "Memory management",
          ],
          links: [],
          note: "this is the branch I want to grow the most",
        },
        {
          id: "sk-people",
          title: "People & Process",
          node: "Teamwork",
          icon: "heart",
          summary: "The parts that aren't code — with the receipts.",
          bullets: [
            "Ownership: sole developer on Guild across five surfaces, from the first commit to the store listings.",
            "Working with feedback: BİTES task screens reshaped after user rounds; Guild features re-cut from campus feedback.",
            "Teaching: educational volunteering with primary-school kids.",
            "Writing things down: co-authored a 74-page architecture document (KSO) that a team could actually build from.",
          ],
          tags: [],
          links: [],
        },
        {
          id: "sk-data",
          title: "Data & ML",
          node: "Data & ML",
          icon: "flow",
          summary: "Streams and neural nets.",
          bullets: [],
          tags: ["CNN / ResNet", "Kafka", "Flink", "ZeroMQ", "MySQL / PostgreSQL"],
          links: [],
        },
        {
          id: "sk-tools",
          title: "Tools & Practice",
          node: "Tools",
          icon: "wrench",
          summary: "Sharp tools, tested code.",
          bullets: [],
          tags: [{ label: "Domain-Driven Design (DDD)", section: "experience", item: "kuartis" }, { label: "Test-Driven Development (TDD)", section: "experience", item: "kuartis" }, "Git", "GDB", "GoogleTest / GMock", "xUnit", "Jest / Maestro", "Valgrind", "clang-tidy", "Docker", "CI (GitHub Actions / GitLab)", "Wireshark", "OMNeT++", "MATLAB"],
          links: [],
        },
      ],
    },

    // kod dışı
    {
      id: "beyond",
      label: "Beyond Code",
      icon: "sprout",
      accent: "sky",
      items: [
        {
          id: "karate",
          title: "Karate",
          node: "Karate",
          icon: "karate",
          summary: "Competed through middle and high school.",
          bullets: [
            "First place in inter-school and inter-regional competitions.",
          ],
          tags: [],
          links: [],
          media: [
            { src: "assets/img/karate.webp", alt: "Deniz at a karate competition", w: 900, h: 520 },
          ],
          hidden: false,
        },
        {
          id: "volunteering",
          title: "Volunteering",
          node: "Volunteering",
          icon: "heart",
          summary: "Showing up when it matters.",
          bullets: [
            "Earthquake relief in Hatay (certified).",
            "Educational volunteering with primary-school kids.",
          ],
          tags: [],
          links: [],
          hidden: false,
        },
        {
          id: "sports",
          title: "Sports & Outdoors",
          node: "Sports",
          icon: "bike",
          summary: "If it's physical, I'm in.",
          bullets: [
            "Tennis, volleyball, basketball, camping, cycling, fitness — usually with friends.",
          ],
          tags: [],
          links: [],
          hidden: false,
        },
        {
          id: "ates",
          title: "Ateş",
          node: "Ateş",
          icon: "paw",
          summary: "My dog of 7+ years — walked twice a day, every day.",
          bullets: [
            "Chief Morale Officer. Sits at the base of this tree.",
          ],
          tags: [],
          links: [],
          model3d: {
            src: "ates-3d/",
            title: "Ateş in 3D",
            caption: "3D model generated from one photo. Drag to turn him around. ",
          },
          media: [
            { src: "assets/img/ates.webp", alt: "Ateş the dog", w: 675, h: 900 },
          ],
          hidden: false,
        },
      ],
    },
  ],
};
