export interface ProjectSection {
  heading: string;
  paragraphs: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  desc: string;
  stage: string;
  links?: ProjectLink[];
  image?: string;
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    slug: 'agroguardai',
    title: 'AgroGuardAI',
    subtitle: 'Agricultural AI & agrobotics',
    desc: 'Building agricultural AI and robotics for farmers: a multilingual farming assistant, more reliable crop guidance, and a longer-term path to intelligent field operations.',
    stage: 'Farmer chatbot prototype and agricultural robotics research',
    links: [
      { label: 'Visit website', url: 'https://agroguardai.com' },
      { label: 'Open farmer chatbot', url: 'https://chat.agroguardai.com' },
    ],
    sections: [
      {
        heading: 'Why I started AgroGuardAI',
        paragraphs: [
          'I grew up around farming and saw how pests and crop diseases can damage a farmer’s work and livelihood. I started by building a farmer-facing agricultural chatbot and testing it with farmers. That early work exposed problems that matter in real decisions: local-language misunderstandings, hallucinated answers, incorrect pest or disease identification, and advice that was not sufficiently grounded in local conditions.',
          'Those lessons changed the direction of the project. A useful agricultural AI system needs more than a fluent chatbot. It needs reliable agricultural context, careful evaluation, clear uncertainty handling, and safeguards around recommendations that could affect crops, people, and the environment.',
        ],
      },
      {
        heading: 'The agricultural AI platform',
        paragraphs: [
          'The software side of AgroGuardAI is developing a farmer-facing assistant alongside the research and data foundation behind it. The chatbot is part of AgroGuardAI, not a separate project. Its current language focus is Hausa, Yoruba, and Nigerian English, with the aim of making practical agricultural information easier to access for farmers who are often underserved by digital tools and formal extension services.',
          'The assistant is being improved through farmer feedback, better local agricultural context, and work on retrieval and model adaptation. The goal is to help farmers describe crop problems, ask follow-up questions, and receive clearer, more relevant guidance while making uncertainty visible and avoiding unsupported recommendations. The chatbot is a prototype and does not replace an agronomist or agricultural extension officer.',
        ],
      },
      {
        heading: 'Agrobotics and field intelligence',
        paragraphs: [
          'The robotics direction is the other major part of AgroGuardAI. I am exploring how drones and ground robots could help move agricultural intelligence from a conversation on a phone into the field. The planned progression starts with scouting drones that can collect field imagery and help identify crop-health issues, pests, diseases, and weeds.',
          'Further work may include targeted spraying systems and ground rovers for closer inspection and field operations. These are development goals, not claims that a fleet of autonomous agricultural robots is already deployed. The work will need practical field testing, reliable perception, safe operation, and components that can be maintained locally.',
        ],
      },
      {
        heading: 'Research and validation',
        paragraphs: [
          'The research work focuses on improving agricultural understanding across local languages, crops, pests and diseases, soil conditions, and relevant environmental context. Dataset quality, source traceability, native-speaker input, and agricultural expert review are important because incorrect guidance can have real consequences.',
          'Farmer feedback is used to identify where the system misunderstands questions or produces weak answers. The next iterations focus on improving the evidence available to the assistant, testing its responses against realistic farming questions, and making it more careful when the available information is incomplete.',
        ],
      },
      {
        heading: 'Current stage',
        paragraphs: [
          'AgroGuardAI is an early-stage, independently built initiative. The chatbot prototype and agricultural AI research are being developed alongside the longer-term agrobotics direction. The two tracks share one purpose: make agricultural technology more useful in the conditions farmers actually work in, while being honest about what the systems can and cannot do.',
        ],
      },
    ],
  },
  {
    slug: 'hypervisor-zero',
    title: 'Hypervisor-Zero',
    subtitle: 'AI control efficacy research',
    desc: 'An open-source research effort exploring how to test whether autonomous AI agents can be monitored, constrained, and reliably interrupted.',
    stage: 'Research and prototype development',
    links: [{ label: 'Visit website', url: 'https://hypervisorzero.xyz' }],
    image: '/images/projects/hypervisor-zero.webp',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'As AI systems become more autonomous and gain access to tools, files, networks, and other resources, it becomes increasingly important to know whether their actions can be kept within defined limits. It is not enough to check whether an agent gives an acceptable answer in a conversation. We also need to test what it does when it can take actions.',
          'A system may behave correctly in ordinary evaluations but attempt to bypass restrictions, misuse a tool, or continue an action after it should have stopped. Those are control questions that require testing in realistic, adversarial conditions.',
        ],
      },
      {
        heading: 'The research goal',
        paragraphs: [
          'Hypervisor-Zero explores how to measure the control efficacy of autonomous AI systems: whether the system remains within its permitted boundaries, whether monitoring detects important violations, and whether an operator can intervene effectively when needed.',
          'The project is being developed as open-source research infrastructure, independent of the teams building frontier AI models. The aim is to make control claims more measurable and easier for other researchers to inspect and reproduce.',
        ],
      },
      {
        heading: 'How it is being approached',
        paragraphs: [
          'The intended test environment uses simulated computers, networks, files, data, tools, and other resources. Agents can be placed in controlled scenarios and subjected to adversarial tests while their actions, attempted boundary violations, and responses to intervention are monitored.',
          'The central question is practical: before an AI system is given access to a consequential capability, what evidence shows that it can be kept under control under defined test conditions?',
        ],
      },
      {
        heading: 'Research status',
        paragraphs: [
          'Hypervisor-Zero is under active research and prototype development. It should be understood as an effort to build and validate evaluation infrastructure, not as a claim that complete containment or guaranteed safety has already been achieved.',
        ],
      },
    ],
  },
  {
    slug: 'atlas-quant',
    title: 'Atlas Quant',
    subtitle: 'AI-native quantitative research & portfolio intelligence',
    desc: 'An independent project connecting market data, quantitative experiments, portfolio analysis, deterministic risk controls, and a governed path toward automated investing.',
    stage:
      'Research foundation implemented; account connectivity and execution integration in progress',
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'Atlas Quant is an independent project focused on the research and control infrastructure behind quantitative investing. Financial data, strategy research, backtesting, portfolio analysis, and trading systems are often split across disconnected tools. Atlas is designed to bring those stages into one reproducible environment.',
          'The goal is not to ask an AI model what to buy and trust the answer. It is to build a system in which research hypotheses can be tested, assumptions can be inspected, risks can be evaluated, and important decisions can be traced to the evidence that produced them.',
        ],
      },
      {
        heading: 'Quantitative research engine',
        paragraphs: [
          'The implemented research foundation includes market-data ingestion and validation, provenance manifests, CSV and Parquet pipelines, historical backtesting, portfolio research, LightGBM experiments, and walk-forward evaluation. Research runs can retain dataset identity, checksums, configuration, evaluation windows, and other information needed to reproduce an experiment.',
          'US equities are the primary research workstream, while cryptocurrency spot data is another supported research area. A qualified, appropriately licensed US-equity data provider has not yet been approved, so data rights and completeness remain explicit research gates.',
        ],
      },
      {
        heading: 'Six specialist agents',
        paragraphs: [
          'Atlas defines six specialist roles. Scout inspects approved datasets and market observations. Quant develops hypotheses and proposes bounded backtests. Research evaluates experiments. Trader can request historical crypto spot paper simulations. Portfolio analyses simulated balances, positions, and exposure. Audit checks recorded decisions and audit evidence.',
          'These agents use restricted, registered tools. They do not have unrestricted filesystem, database, credential, or exchange access. They cannot approve their own research, change risk policy, or independently authorize live trading.',
        ],
      },
      {
        heading: 'Risk, control, and execution',
        paragraphs: [
          'A central architectural principle is the separation of AI reasoning from deterministic financial controls. Risk and policy engines evaluate the relevant evidence. The live-execution foundation includes order fingerprints, human-approval records, execution state management, a kill switch, and audit evidence.',
          'The longer-term direction is mandate-bounded automation: a human would approve a fixed strategy version, instrument list, exposure and loss limits, and expiry. AI agents may analyse or propose changes, but they must not approve mandates or override deterministic controls.',
        ],
      },
      {
        heading: 'Current engineering status',
        paragraphs: [
          'The repository contains read-only Binance Spot and Bitget UTA V3 account clients, but neither exchange account has yet been connected and verified. These clients cannot submit or cancel orders. Persistent automated mandates, concrete venue order adapters, a separate live-account ledger, production credential management, and production authentication remain unfinished.',
          'The research and paper-simulation foundations are implemented, but Atlas is not yet a production trading platform. Its dashboard is a local preview, all current portfolio fills are simulated, and there is no verified live-trading performance record. The current execution scope is cash-funded, long-only spot; leverage, margin, short selling, and derivatives are outside the current scope.',
        ],
      },
      {
        heading: 'Long-term direction',
        paragraphs: [
          'Atlas is being built toward a connected investment workflow: market data, research, strategy evaluation, portfolio intelligence, risk enforcement, and eventually controlled execution. The immediate priority is to validate the data and research pipeline, verify read-only exchange connectivity, and complete the operational controls before considering any real-money automation.',
        ],
      },
    ],
  },
  {
    slug: 'salsabil',
    title: 'Salsabil',
    subtitle: 'Personal AI assistant',
    desc: 'A planned personal assistant that turns important inbox items, opportunities, research, and school or project updates into timely briefings and urgent call alerts.',
    stage: 'Early development and architecture',
    sections: [
      {
        heading: 'The idea',
        paragraphs: [
          'Salsabil is a personal AI assistant I am developing to help keep important information from getting buried across inboxes, websites, research feeds, and project updates. The aim is to make the assistant useful in everyday life: identify what needs attention, explain why it matters, and bring urgent information to me at the right time.',
          'The intended voice is friendly, conversational English. Salsabil is being designed as a practical assistant rather than a general chatbot that waits for every instruction.',
        ],
      },
      {
        heading: 'Briefings and urgent alerts',
        paragraphs: [
          'The planned experience includes a morning briefing, an evening briefing, and phone calls for genuinely urgent items. Briefings should prioritise important changes, explain deadlines, and avoid repeating information that has not changed.',
          'Calling is an important part of the design, but it needs clear urgency rules and careful testing. A safe test-call milestone will come before enabling routine calls, so delivery, timing, and interruption behaviour can be checked deliberately.',
        ],
      },
      {
        heading: 'What Salsabil will monitor',
        paragraphs: [
          'The planned information sources include Gmail; grants and funding opportunities; AI research and technology news; KSITM school deadlines and activities; and updates across my projects. The goal is to bring those sources together without treating every new message or headline as urgent.',
          'For email, the assistant should focus on messages that need attention, while avoiding spam, promotions, and unchanged threads. For research and funding updates, it should surface relevant new information and provide enough context to understand why an item matters.',
        ],
      },
      {
        heading: 'How it is being built',
        paragraphs: [
          'The implementation is intended to use reliable open-source components where they make sense, with explicit integrations for the services Salsabil needs to monitor. The system will need clear source tracking, duplicate detection, controlled scheduling, and safeguards around phone calls and any action that affects an external account.',
          'Salsabil is an early-stage project. The monitoring, briefing, and calling capabilities described here are the intended product, not a claim that a fully deployed assistant is already operating.',
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
