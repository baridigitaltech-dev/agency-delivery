import type { FunnelConfig } from "../../lib/types";

export const contentGrowth: FunnelConfig = {
  slug: "content-growth",
  trackingId: "content_growth",
  theme: "content-growth",
  name: "Content Growth",
  services: ["Video Editing", "Social Media Growth"],
  primaryService: "Social Media Growth",
  seoTitle: "Video Editing & Social Media Growth | Bari Digital",
  seoDescription:
    "Build a consistent professional online presence with video editing, strategic content production and social media growth services. Book a strategy call.",
  hero: {
    eyebrow: "Turn expertise into authority",
    headline: "Be Known for What You Do.\nNot Just by the People Who Already Know You.",
    lede: "Turn your expertise, ideas and raw footage into consistent, professional content that helps the right audience discover, understand and trust your business.",
    note: "Build a content workflow around your business without making content production another full-time responsibility.",
    points: ["Professional Video Editing", "Consistent Brand Communication", "Strategic Content Workflows"],
  },
  problemsTitle: "Being Good at What You Do Isn't Enough If Your Audience Never Gets to See It.",
  problemsLede:
    "Many businesses and experts have valuable ideas, experience and insights but struggle to communicate them consistently because content production takes too much time.",
  problems: [
    {
      title: "Inconsistent Publishing",
      body: "Content happens whenever time allows rather than through a repeatable schedule.",
    },
    {
      title: "Unused Raw Footage",
      body: "Valuable recordings remain on your phone or hard drive.",
    },
    {
      title: "Editing Bottlenecks",
      body: "Producing a single video consumes time better spent serving customers or growing the business.",
    },
    {
      title: "Generic Content",
      body: "Your posts look similar to everyone else's and don't communicate your unique perspective.",
    },
    {
      title: "Disconnected Brand Identity",
      body: "Different posts, videos and platforms lack a consistent professional appearance.",
    },
    {
      title: "Attention Without Business Opportunities",
      body: "Your content may receive views without giving relevant prospects a meaningful next step.",
    },
  ],
  outcomesTitle: "Build a Brand People Can Recognize, Remember and Trust.",
  outcomes: [
    {
      title: "Show Up Consistently",
      body: "Create a repeatable workflow that supports regular publishing.",
    },
    {
      title: "Look as Professional as Your Work",
      body: "Use brand-aligned editing, visual design and presentation.",
    },
    {
      title: "Get More Value From Your Ideas",
      body: "Repurpose useful content into multiple relevant formats.",
    },
    {
      title: "Build Relevant Authority",
      body: "Communicate your expertise to the audience you want your business to attract.",
    },
    {
      title: "Create a Path From Content to Enquiry",
      body: "Give interested viewers a clear and relevant next action.",
    },
  ],
  solution: {
    eyebrow: "The system",
    title: "Your Expertise Is the Raw Material. A Content System Turns It Into Assets.",
    lede: "One recording can be shaped into several formats. The example below is an illustrative workflow, not a fixed number of posts.",
    journey: ["Your Ideas", "Content Planning", "Source Footage", "Editing & Design", "Publishing", "Performance Review"],
    points: [
      { title: "Short-form reels", body: "A tighter cut of the point that can stand on its own." },
      { title: "Educational clips", body: "One idea from the longer recording, kept clear from the start." },
      { title: "Social media carousels", body: "The same explanation, paced across a few frames." },
      { title: "Quote graphics", body: "A line worth keeping, set in the brand's type and color." },
      { title: "Platform-specific content", body: "The format and caption adjusted for where it will actually be published." },
    ],
  },
  packagesTitle: "Content Packages Built Around Your Growth Stage.",
  packagesLede: "Start with editing the footage you already have, a regular publishing workflow, or a system that covers more than one platform.",
  packageFootnote:
    "Content volumes, turnaround, footage sourcing, publishing responsibilities and revision allowances are agreed before the engagement begins.",
  footerNote:
    "We edit and plan content so your expertise can be published on a rhythm you can keep. Scope is confirmed in your proposal before work begins.",
  packages: [
    {
      id: "video-editing-essentials",
      category: "01 / Consistency",
      name: "Video Editing Essentials",
      service: "Video Editing",
      description: "Turn your existing footage into professional, publish-ready videos.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Video Editing Essentials package.",
      features: [
        "Short-form video editing",
        "Captions and subtitles",
        "Clean transitions and pacing",
        "Brand-aligned visual elements",
        "Platform-specific formatting",
        "Agreed revision cycles",
        "Organized asset delivery",
      ],
    },
    {
      id: "social-authority",
      category: "02 / Authority",
      name: "Social Media Authority System",
      service: "Social Media Growth",
      recommended: true,
      description: "Create a structured content workflow that helps your business communicate consistently and professionally.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Social Media Authority System.",
      features: [
        "Content and audience strategy",
        "Content calendar planning",
        "Short-form video editing",
        "Static posts and carousel designs",
        "Hook and caption development",
        "Brand-aligned content presentation",
        "Content repurposing",
        "Publishing coordination",
        "Performance review",
      ],
    },
    {
      id: "content-engine",
      category: "03 / Scale",
      name: "Multi-Platform Content Engine",
      service: "Social Media Growth",
      description: "Build a broader content production system around multiple platforms and business objectives.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Multi-Platform Content Engine package.",
      features: [
        "Multi-platform content strategy",
        "Short-form and long-form editing",
        "Advanced motion graphics where scoped",
        "Content campaign planning",
        "Brand identity consistency",
        "Structured review workflows",
        "Content repurposing system",
        "Content-to-enquiry journey",
        "Reporting and optimization planning",
      ],
    },
  ],
  comparison: {
    title: "Same Expertise. Better Presentation.",
    eyebrow: "Illustrative edit",
    note: "This shows the kind of change an edit is aimed at. It is not a client video, and it is not a view, follower, or enquiry result.",
    beforeLabel: "Before",
    afterLabel: "After",
    before: ["Unedited footage", "Unclear opening", "Inconsistent formatting", "No supporting captions"],
    after: ["Clear opening hook", "Intentional pacing", "Brand-aligned visuals", "Readable captions", "Relevant call to action"],
  },
  processTitle: "A Content Workflow That Doesn't Depend on Last-Minute Ideas.",
  processLede: "A delivery rhythm is written in the proposal, after the formats and review process are agreed. It is not printed here.",
  process: [
    {
      title: "Understand Your Brand",
      body: "Discuss your audience, offer, positioning and voice.",
    },
    {
      title: "Plan the Content",
      body: "Define content themes, formats and publishing priorities.",
    },
    {
      title: "Produce and Refine",
      body: "Edit and design agreed content assets around your brand.",
    },
    {
      title: "Review and Improve",
      body: "Assess relevant performance and identify opportunities to improve future content.",
    },
  ],
  strategyOffer: {
    title: "Let's Find the Content System That Fits Your Business.",
    body: "Use the call to match the workflow to the footage, the audience, and the time you can actually give it. It is not a promise of reach.",
    points: [
      "Your current social media presence",
      "The audience you want to attract",
      "Your brand positioning and content goals",
      "Your existing content production bottlenecks",
      "Editing, design and publishing requirements",
      "A suitable content production approach",
    ],
  },
  faqs: [
    {
      question: "Do I need to provide the raw footage?",
      answer:
        "Yes. Editing starts from footage you have the right to use. If a shoot is needed, that is a separate scope and is not assumed by these packages.",
    },
    {
      question: "Can you edit both short-form and long-form videos?",
      answer:
        "Short-form editing is part of the first two packages. Long-form editing belongs in the Multi-Platform Content Engine when it is named in the proposal. The proposal says which formats are included.",
    },
    {
      question: "Can you manage my social media content?",
      answer:
        "Planning, design, and publishing coordination can be part of the Social Media Authority System or the Multi-Platform Content Engine when they are written into the proposal. Who has account access, and who presses publish, is agreed before work starts.",
    },
    {
      question: "Which platforms can you support?",
      answer:
        "The platforms are agreed for your audience. This page does not assume every network. The proposal names the ones included.",
    },
    {
      question: "Can you follow my existing brand guidelines?",
      answer:
        "Yes, when you can share them. If guidelines are not ready, the visual choices are agreed in the scope before design starts.",
    },
    {
      question: "How are revisions handled?",
      answer:
        "Revision cycles are written into the proposal before the engagement begins. This page does not set an unlimited number of changes.",
    },
    {
      question: "Can you help me generate content ideas?",
      answer:
        "Yes. Themes and planning are part of the Social Media Authority System and the Multi-Platform Content Engine. Video Editing Essentials starts from footage you already have.",
    },
    {
      question: "Will you guarantee followers or viral videos?",
      answer:
        "No. Clearer, more consistent content can help the right people understand your work. Followers, reach, engagement, enquiries, and virality are not guaranteed.",
    },
    {
      question: "Can content be connected to a lead generation funnel?",
      answer:
        "A piece of content can point to an enquiry step when that path is part of the agreed scope. The enquiry system itself is a separate scope unless the proposal includes it.",
    },
  ],
  proof: [],
  whatsappMessage:
    "Hi Bari Digital, I'm interested in video editing and social media growth services. I'd like to discuss a content package for my business.",
  mockup: {
    variant: "editorial",
    kicker: "Illustrative layout",
    title: "Video, posts, and a calendar",
    rows: [
      { label: "Video", value: "A short cut with a clear opening" },
      { label: "Posts", value: "Carousels and still frames" },
      { label: "Calendar", value: "A rhythm, not a last-minute pile" },
    ],
  },
  midCta: {
    title: "Agree the workflow before you agree a volume.",
    body: "Book a strategy call to talk through your footage, your audience, and a publishing rhythm you can keep.",
  },
  finalCta: {
    title: "Let Your Content Reflect the Quality of Your Business.",
    body: "Stop allowing inconsistent content production to limit how you communicate your expertise. Let's discuss a more practical way to build your online presence.",
  },
};
