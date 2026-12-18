import type { FunnelConfig } from "../../lib/types";

export const agencyPartnership: FunnelConfig = {
  slug: "agency-partnership",
  trackingId: "agency_partnership",
  theme: "agency-partnership",
  name: "Agency Partnership",
  services: ["Software Development", "UI & UX Design"],
  primaryService: "Software Development",
  seoTitle: "Development & Creative Delivery Partner for Agencies | Bari Digital",
  seoDescription:
    "Explore web development, software, UI/UX and creative delivery partnerships for digital agencies. Book an agency partnership strategy call.",
  hero: {
    eyebrow: "A delivery partner for ambitious agencies",
    headline: "Win More Clients Without Turning Every New Project\nInto a Hiring Problem.",
    lede: "Explore flexible development, design and creative delivery partnerships that help your agency take on more opportunities without immediately expanding its permanent team.",
    note: "Discuss your project pipeline, technical requirements, current capacity and potential delivery partnership.",
    points: ["Scoped Project Delivery", "Development and Creative Support", "Flexible Engagement Models"],
  },
  problemsTitle: "Your Agency's Growth Shouldn't Be Limited by What Your Current Team Can Deliver.",
  problemsLede:
    "Winning new business is exciting until project workloads, technical requirements, and delivery deadlines exceed the resources currently available.",
  problems: [
    {
      title: "Projects You Can't Take On",
      body: "Opportunities are turned away because delivery capacity is already committed.",
    },
    {
      title: "Inconsistent Freelancer Availability",
      body: "Finding suitable resources for each project creates unnecessary coordination work.",
    },
    {
      title: "Permanent Hiring Pressure",
      body: "Additional full-time staff may not make financial sense for fluctuating project volumes.",
    },
    {
      title: "Missing Technical Capabilities",
      body: "Clients request services outside your current team's areas of expertise.",
    },
    {
      title: "Delivery Bottlenecks",
      body: "Project timelines become difficult to manage when too many responsibilities sit with the same people.",
    },
    {
      title: "Client Reputation Risk",
      body: "Delivery problems can affect relationships your agency has worked hard to establish.",
    },
  ],
  outcomesTitle: "Focus on Growing Your Agency. Build Delivery Capacity Around the Work You Win.",
  outcomes: [
    {
      title: "Take On Suitable Projects",
      body: "Explore additional execution capacity when your internal resources are limited.",
    },
    {
      title: "Expand Your Service Offering",
      body: "Discuss complementary development, design, and creative capabilities.",
    },
    {
      title: "Keep Project Responsibilities Clear",
      body: "Establish agreed deliverables, ownership, and milestones.",
    },
    {
      title: "Reduce Unnecessary Hiring Pressure",
      body: "Use defined project engagements where permanent recruitment is not the right solution.",
    },
    {
      title: "Protect Your Client Relationships",
      body: "Agree on communication, confidentiality, and delivery responsibilities before work begins.",
    },
  ],
  solution: {
    eyebrow: "Capabilities",
    title: "One Potential Delivery Partner. Multiple Execution Capabilities.",
    lede: "The service areas on this page can be discussed for a scoped project. They are not a staffed bench, and they are not reserved.",
    points: [
      {
        title: "Scoped delivery",
        body: "Work starts from a written brief, not from an open-ended team.",
      },
      {
        title: "Agreed responsibilities",
        body: "Who owns the client, and who produces the work, is named before a project starts.",
      },
      {
        title: "Approval first",
        body: "This partnership model is a proposal until Bari Digital approves it.",
      },
    ],
  },
  capabilities: {
    title: "One Potential Delivery Partner. Multiple Execution Capabilities.",
    lede: "Each card opens a strategy call about that service. Choosing one does not reserve the work, and it does not mean every service can start now.",
    note: "These capabilities can be discussed. They are not all available at the same time, and none is included until a proposal names it.",
    items: [
      {
        id: "web-development",
        service: "Web Development",
        title: "Web Development",
        body: "Business websites, landing pages, and scoped web projects.",
      },
      {
        id: "ui-ux-design",
        service: "UI & UX Design",
        title: "UI/UX Design",
        body: "Interfaces, wireframes, prototypes, and product design.",
      },
      {
        id: "app-development",
        service: "App Development",
        title: "App Development",
        body: "Scoped application development and MVP projects.",
      },
      {
        id: "software-development",
        service: "Software Development",
        title: "Software Development",
        body: "Custom applications and internal business software.",
      },
      {
        id: "video-editing",
        service: "Video Editing",
        title: "Video Editing",
        body: "Short-form, long-form, and brand-aligned video assets.",
      },
      {
        id: "social-media-growth",
        service: "Social Media Growth",
        title: "Social Media Growth",
        body: "Content strategy and agreed creative production workflows.",
      },
      {
        id: "crm-erp",
        service: "Custom CRM and ERP",
        title: "CRM & ERP",
        body: "Custom business systems and operational workflows.",
      },
      {
        id: "lead-generation",
        service: "Lead Generation Systems and Funnels",
        title: "Lead Generation Funnels",
        body: "Landing pages, capture systems, and relevant integrations.",
      },
    ],
  },
  packagesTitle: "Partnership Models That Match Your Agency's Needs.",
  packagesLede:
    "Start with one defined project, a recurring arrangement, or a broader delivery conversation. The recommended model is the one to explore when projects keep arriving and a single brief is no longer the whole question.",
  packageFootnote:
    "Partnership availability, confidentiality, client communication, dedicated resources, commercial terms, and delivery capacity are agreed before any engagement. This page does not confirm them.",
  footerNote:
    "Agency delivery is a proposed partnership and needs Bari Digital's approval before it is offered. Scope is confirmed in writing before work begins.",
  packages: [
    {
      id: "project-delivery",
      category: "01 / Project",
      name: "Project-Based Delivery",
      service: "Software Development",
      description: "Bring in additional expertise for a clearly defined client project or a specific delivery requirement.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Project-Based Delivery package.",
      features: [
        "Clearly scoped deliverables",
        "Agreed project requirements",
        "Development or creative support",
        "Project milestones",
        "Defined review cycles",
        "Quality assurance",
        "Project handover",
      ],
    },
    {
      id: "ongoing-partnership",
      category: "02 / Partnership",
      name: "Ongoing Delivery Partnership",
      service: "Software Development",
      recommended: true,
      description: "Explore a recurring delivery arrangement aligned with your agency's project pipeline and agreed requirements.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Ongoing Delivery Partnership.",
      features: [
        "Recurring project planning",
        "Agreed service categories",
        "Development and creative support",
        "Defined delivery capacity",
        "Structured communication",
        "Review and quality control",
        "Documented project handoffs",
        "Scope and capacity reviews",
      ],
    },
    {
      id: "strategic-partnership",
      category: "03 / Scale",
      name: "Strategic Delivery Partnership",
      service: "Software Development",
      description: "Explore a broader technology and creative partnership around multiple project types or recurring requirements.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Strategic Delivery Partnership.",
      features: [
        "Multi-service project planning",
        "Custom technical delivery requirements",
        "Coordinated design and development",
        "Agreed project management workflows",
        "Defined communication responsibilities",
        "Capacity and resource planning",
        "Quality assurance processes",
        "Long-term delivery roadmap",
      ],
    },
  ],
  partnership: {
    title: "Keep the Client Relationship. Define the Delivery Responsibilities.",
    lede: "The split below is a way to talk about ownership. It becomes real only in a partnership agreement Bari Digital has approved.",
    note: "Every responsibility in this model depends on that approved agreement. The layout is a proposal, not a current engagement.",
    columns: [
      {
        title: "Your agency",
        points: ["Client acquisition", "Account management", "Strategy", "Relationship ownership"],
      },
      {
        title: "Agreed delivery partner",
        points: ["Scoped development", "Design and creative work", "Technical implementation", "Agreed quality assurance"],
      },
      {
        title: "Shared workflow",
        points: ["Clear project brief", "Delivery milestones", "Reviews and approvals", "Documented handover"],
      },
    ],
  },
  processTitle: "Start With a Defined Project. Build the Partnership Around Real Experience.",
  processLede:
    "A later partnership is discussed only after a scoped project. Timing and capacity are written in the proposal, not on this page.",
  process: [
    {
      title: "Understand Your Agency",
      body: "Discuss clients, services, project volume, and bottlenecks.",
    },
    {
      title: "Identify the Right Delivery Fit",
      body: "Determine which projects and capabilities are suitable.",
    },
    {
      title: "Agree on a Scoped Pilot",
      body: "Define deliverables, review requirements, communication, and commercial terms.",
    },
    {
      title: "Review the Collaboration",
      body: "Assess quality, communication, and project outcomes.",
    },
    {
      title: "Explore an Ongoing Partnership",
      body: "Agree on recurring capacity only when the collaboration and the available resources justify it.",
    },
  ],
  strategyOffer: {
    title: "Let's Find Out Whether We're the Right Delivery Partner for Your Agency.",
    body: "The call is a conversation about fit. It does not create a partnership, reserve capacity, or decide how the work would be presented to your clients.",
    points: [
      "Your current agency services",
      "Types of projects you win",
      "Development or creative delivery gaps",
      "Current and anticipated project volume",
      "Communication and confidentiality requirements",
      "Potential pilot project",
      "Appropriate partnership structure",
    ],
  },
  faqs: [
    {
      question: "Can we start with a single project?",
      answer:
        "Yes. A single scoped project can be the starting point, and it is agreed in a proposal. A first project is not a commitment to ongoing capacity.",
    },
    {
      question: "Can you work with our existing project management process?",
      answer:
        "That can be discussed. Which tools Bari Digital uses, and which steps it joins, are written into the agreement. This page does not assume your process will be adopted as it stands.",
    },
    {
      question: "Which development and creative services can you support?",
      answer:
        "The capabilities on this page are areas that can be discussed. They are not all available at the same time, and none is reserved until a proposal names it.",
    },
    {
      question: "Do you offer white-label delivery?",
      answer:
        "White-label delivery is not confirmed on this page. How the work is presented to your client is something to discuss during partnership discovery, and it needs Bari Digital's approval before it can be agreed.",
    },
    {
      question: "Can we sign an NDA?",
      answer:
        "Confidentiality terms, including whether an NDA is used, are discussed and agreed during partnership discovery. This page does not set those terms.",
    },
    {
      question: "How are client communications handled?",
      answer:
        "Who speaks to the client, and who does not, is agreed before work begins. This page does not promise a particular communication arrangement.",
    },
    {
      question: "How is project capacity determined?",
      answer:
        "Capacity is discussed against the projects and the people available at the time. Nothing here is a standing availability promise or a reserved team.",
    },
    {
      question: "Can we establish a recurring partnership?",
      answer:
        "A recurring arrangement can be explored after a scoped project, and only when the collaboration and the available resources justify it. It does not follow automatically.",
    },
    {
      question: "How are deliverables and quality assessed?",
      answer:
        "Deliverables, review cycles, and how quality is checked are written into the proposal for that project. This page does not set a universal standard.",
    },
  ],
  proof: [],
  whatsappMessage:
    "Hi Bari Digital, I run an agency and would like to discuss a development, creative or project delivery partnership.",
  mockup: {
    variant: "partnership",
    kicker: "Proposed split",
    title: "Agency relationship, agreed delivery",
    rows: [
      { label: "Agency", value: "Strategy and the client relationship" },
      { label: "Delivery", value: "The work named in a proposal" },
      { label: "Shared", value: "Brief, reviews, and handover" },
    ],
  },
  midCta: {
    title: "Bring one project the team cannot staff.",
    body: "The strategy call looks at that brief. It does not open a standing delivery team.",
  },
  finalCta: {
    title: "Make Delivery Capacity a Growth Opportunity. Not a Reason to Turn Business Away.",
    body: "Let's discuss your agency's project pipeline and explore whether a structured delivery partnership could help you take on the right opportunities.",
  },
};
