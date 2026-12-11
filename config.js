const config = {
    help: [
        {
            title: "help",
            description:
                "for a list of commands(add flags '-d' for commands description)",
            info: [
                "help or ls command gives the list of commands",
                "add '-d' flag for description of all commands also",
                "write command after help to get info about that specific command like 'help typing'",
            ],
        },
        {
            title: "clear",
            description: "to clear the terminal",
            info: ["clear or cls command clears the terminal"],
        },
        {
            title: "about",
            description: "to learn more about me",
            info: ["use about command to learn more about me"],
        },
        {
            title: "social",
            description:
                "to see my social links (add flags '-l' for links and '-d' for detailed results)",
            info: [
                "use social command to see my social links",
                "add '-l' flag for links and '-d' flag for detailed results",
            ],
        },
        {
            title: "projects",
            description: "to see my projects",
            info: ["use projects command to see my projects"],
        },
        // {
        //     title: "blogs",
        //     description: "to see my recent blogs",
        //     info: ["use blogs command to see my recent blogs"],
        // },
        {
            title: "contact",
            description: "to enquire about my services",
            info: ["use enquire command to enquire about my services"],
        },
        {
            title: "cheer",
            description: "to appreciate my work",
            info: ["use cheer command to appreciate my work"],
        },
        {
            title: "repos",
            description: "to see my github repositories",
            info: ["use repos command to see my github repositories"],
        },
        {
            title: "ipconfig",
            description: "to see your IP details",
            info: ["use ipconfig command to see your IP details"],
        },
        {
            title: "github",
            description: "to see my github stats",
            info: ["use github command to see my github stats"],
        },
        // {
        //     title: "contributors",
        //     description: "to see all the contributors",
        //     info: ["use contributors command to see all the contributors"],
        // },
        {
            title: "download",
            description: "to download my pdf resume",
            info: ["use download command to download my pdf resume"],
        },
        {
            title: "calc",
            description: "to evaluate an expression, for eg: (2 + 3)",
            info: [
                "use calc command to evaluate an expression",
                "for eg: write 'calc 2+6*5/3'",
            ],
        },
        {
            title: "experience",
            description: "to see my work experience",
            info: ["use experience command to see my work experience"],
        },
        {
            title: "education",
            description: "to see my education",
            info: ["use education command to see my degrees and coursework"],
        },
        {
            title: "certifications",
            description: "to see my certifications",
            info: ["use certifications command to see my certifications, newest first"],
        },
        {
            title: "research",
            description: "to see my research and publications",
            info: ["use research command to see my paper, poster and thesis"],
        },
        {
            title: "history",
            description:
                "shows the last 10 valid commands performed, use --clear flag to clear the history",
            info: [
                "use history command to show your last 10 commands history",
                "use --clear flag to clear the history",
                "use history {id} command to run command of that id in your history",
            ],
        },
        {
            title: "skills",
            description: "to see my skills",
            info: ["use skills command to see my skills"],
        },
        {
            title: "typing",
            description: "shows typing animation status",
            info: [
                "use typing command to see typing animation status",
                "Turn typing animation on and off by adding -on or -off flags respectively",
                "Also u can write a number(in ms) to set typing custom animation speed",
            ],
        },
        {
            title: "reset",
            description: "to reload site",
            info: ["use reset command to to reload site"],
        },
    ],
    terminal: {
        user: "$Bhagat_Harsh",
        host: "sudo",
        path: "~/guest",
    },
    blogs: [
        {
            site: "Dev Community",
            url: "https://dev.to/bhagatharsh",
        },
    ],
    cheer: {
        responseArray: [
            "Thank you! It makes my day😊😊😊",
            "It is great to hear that way!😁😁😁",
            "I would love to take credit😂😂😂",
            "That's so good to hear! I'm glad😍😍😍",
        ],
    },
    about: "Hey! I'm Harsh Bhagat, an M.S. Cybersecurity student at Georgia Tech in the Cyber-Physical Systems track. I did my undergrad in Computer Science and Engineering at Ahmedabad University, India. I got into programming because I loved building things, and over time I became curious about how those things can break and how to keep them safe. Today I'm most interested in security for systems that interact with the real world: embedded and IoT devices, industrial networks, and the AI tools we build on top of them. I'm Cisco CCNA, CompTIA Security+ and ISC2 CC certified, and I recently presented my research on signed graph benchmarks as a poster at Complex Networks 2026 in Granada, Spain. I'm looking for Summer 2027 internships in cybersecurity, OT/IoT security and network security.",
    social: [
        {
            title: "Github",
            link: "https://github.com/BhagatHarsh",
        },
        {
            title: "LinkedIn",
            link: "https://www.linkedin.com/in/harsh-bhagat-376446235/",
        },
        {
            title: "LeetCode",
            username: "habhagat2003",
            link: "https://leetcode.com/u/habhagat2003/",
        },
        {
            title: "Codechef",
            link: "https://www.codechef.com/users/atomus3007",
            rating: "1648",
        },
    ],
    projects: [
        {
            "title": "OptSigNet - Signed Graph Benchmarks (Complex Networks 2026)",
            "link": "https://zenodo.org/records/22718066",
            "description": "Designed GenOptSigNet, an algorithm that generates signed networks with a known optimal number of edge flips for the NP-hard structural balance problem, and released OptSigNet, a benchmark of 10,050 graphs across five network models used to evaluate heuristic algorithms against exact solutions. Presented as a poster in Granada, Spain."
        },
        {
            "title": "OdinLabs - Proctored Coding Platform",
            "link": "https://github.com/Kushalp47/OdinLabs",
            "description": "Co-built while I was a Data Structures TA: a proctored coding platform with WebRTC monitoring, local network isolation, full-screen enforcement and single-session login that cut academic violations by 95%. Supported 120+ simultaneous students, 10K+ submissions and 400K+ database operations."
        },
        {
            "title": "Audio-to-Notes - Lecture Transcription Pipeline",
            "link": "https://github.com/BhagatHarsh/Audio-to-Notes",
            "description": "Python/Streamlit app that extracts audio from lecture recordings, splits it into chunks to stay within API rate limits, transcribes it with Whisper large-v2 through the Hugging Face Inference API, and summarizes the transcript with an LLM."
        },
        {
            "title": "next-word-fun - How LLMs Generate Text",
            "link": "https://huggingface.co/spaces/Bhagu69/next-word-fun",
            "description": "Interactive Streamlit app, built as a course demo, that shows how GPT models predict the next word of a sentence."
        },
        {
            "title": "EvtxToCSV - Windows Log Converter",
            "link": "https://github.com/BhagatHarsh/EvtxToCSV-WindowsLogAnalyzer",
            "description": "Small Python utility that converts Windows event logs (.evtx) into CSV for analysis."
        },
    ],
    contact: {
        email: "habhagat2003@gmail.com",
    },
    experience: [
        {
            "title": "Software Engineering Intern - Biznovare Solutions, GIFT City, India (May 2024 - Jul 2024)",
            "description": "Worked with the lead software engineer on StoneStocks, a showcase and ordering website for a stone manufacturer in Turkey, where customers browse stones from multiple angles, contact the company and place orders. Experimented with a reactive Java backend in Quarkus and Vert.x with HTMX, REST APIs and PostgreSQL, and added user login and role-based access with Keycloak."
        },
        {
            "title": "Teaching Assistant, Data Structures - Ahmedabad University (Aug 2024 - Dec 2024)",
            "description": "Supported programming evaluations and co-built OdinLabs, a proctored coding platform used by 120+ students at once (see 'projects')."
        },
    ],
    education: [
        {
            "title": "Georgia Institute of Technology - M.S. Cybersecurity, Cyber-Physical Systems Track (Aug 2026 - Present)",
            "description": "Coursework: Information Security, Computer Networks, Information Security Policies, Cyber-Physical Systems Security."
        },
        {
            "title": "Ahmedabad University - B.Tech. Computer Science and Engineering, GPA 3.45/4.0 (Aug 2021 - May 2025)",
            "description": "Coursework: Embedded Systems Design, VLSI, Computer Architecture, Digital Design, Sensors & Instrumentation, Operating Systems, Algorithms, Data Structures."
        },
    ],
    certifications: [
        { "title": "Cisco Certified Network Associate (CCNA)", "date": "Nov 2026" },
        { "title": "CompTIA Security+ (SY0-701)", "date": "Nov 2025" },
        { "title": "ISC2 Certified in Cybersecurity (CC)", "date": "Sep 2025" },
    ],
    research: [
        {
            "title": "Generating Signed Graph Benchmarks with Known Frustration Index - Complex Networks 2026 (Springer), with Prof. Amit Nanavati",
            "link": "https://zenodo.org/records/22718066",
            "description": "Presented as a poster at the 15th International Conference on Complex Networks and Their Applications, Granada, Spain (Dec 2026). Dataset: OptSigNet, 10,050 signed graphs with known optimal flipsets."
        },
        {
            "title": "Undergraduate Thesis - Intervention Strategies for Reducing Toxicity in Social Networks (Aug 2024 - May 2025)",
            "description": "Modeled cross-platform toxicity and user role transitions with Google's Perspective API on Twitter, Koo and Gab data, and simulated network interventions that reduced toxicity by up to 14.81%."
        },
    ],
    skills: [
        {
            title: "Security & Networking:",
            description:
                "Cisco CCNA, CompTIA Security+, ISC2 CC; Wireshark, Nmap, Linux",
        },
        {
            title: "Languages:",
            description:
                "Python, Java, C, C++, Go, JavaScript/TypeScript, SQL",
        },
        {
            title: "Frameworks & Tools:",
            description:
                "Quarkus, Vert.x, React, Node.js, Express, PostgreSQL, MongoDB, Keycloak, Git, AWS, Google Cloud, Hugging Face, Streamlit",
        },
        {
            title: "Other Skills:",
            description:
                "Problem Solving, Team Leadership, Community Management, Research",
        },
    ],
    neofetch: {
        name: "Harsh Bhagat",

        title: "M.S. Cybersecurity @ Georgia Tech",

        skills: "Security, Networking, Backend, Research",

        certs: "CCNA, Security+, ISC2 CC",

        shell: "zsh",

        languages: "Python, Java, C/C++, JavaScript",

    },

};

export default config;

