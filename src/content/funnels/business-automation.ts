import type { FunnelConfig } from "../../lib/types";

export const businessAutomation: FunnelConfig = {
  slug: "business-automation",
  trackingId: "business_automation",
  theme: "business-automation",
  name: "Business Automation",
  services: ["Software Development", "Custom CRM and ERP"],
  primaryService: "Custom CRM and ERP",
  seoTitle: "Custom CRM, ERP & Business Automation | Bari Digital",
  seoDescription:
    "Explore custom CRM, ERP and software solutions designed around your business processes. Discuss workflow automation with Bari Digital.",
  hero: {
    eyebrow: "Build systems that support growth",
    headline: "Your Business Has Grown.\nWhy Are Your Operations Still Running on Spreadsheets?",
    lede: "Connect your people, processes and business data through custom CRM, ERP and software solutions designed around the way your business actually works.",
    note: "Discuss your existing workflows, operational bottlenecks and opportunities to simplify how your business runs.",
    points: ["Connected Business Workflows", "Centralized Operational Visibility", "Custom Business Software"],
  },
  problemsTitle: "Growth Shouldn't Mean More Manual Work, More Confusion, and More Follow-ups.",
  problemsLede:
    "As businesses grow, processes that once worked well can become difficult to manage. Information becomes scattered, employees repeat tasks, and management decisions depend on reports assembled from multiple sources.",
  problems: [
    {
      title: "Spreadsheet Dependency",
      body: "Important business information is stored across files that are difficult to reconcile.",
    },
    {
      title: "Repetitive Manual Tasks",
      body: "Employees repeatedly enter, transfer, or update the same data.",
    },
    {
      title: "Disconnected Departments",
      body: "Sales, operations, and management work with inconsistent information.",
    },
    {
      title: "Limited Management Visibility",
      body: "It takes too much effort to understand what is happening across the business.",
    },
    {
      title: "Software That Doesn't Fit",
      body: "Existing tools force your team into workflows that do not match real operational requirements.",
    },
    {
      title: "Growth Through Additional Headcount",
      body: "Every increase in workload creates pressure to hire instead of improving the underlying process.",
    },
  ],
  outcomesTitle: "Make Your Business Easier to Manage as It Grows.",
  outcomes: [
    {
      title: "Connect Your Business Information",
      body: "Bring relevant customer and operational data into a more structured environment.",
    },
    {
      title: "Reduce Repetitive Work",
      body: "Identify opportunities to replace manual steps with defined workflows.",
    },
    {
      title: "Improve Management Visibility",
      body: "Create reporting views based on meaningful business data.",
    },
    {
      title: "Make Responsibilities Clear",
      body: "Define process owners, task status, and operational handoffs.",
    },
    {
      title: "Build Around Your Actual Processes",
      body: "Choose software capabilities based on documented business requirements.",
    },
  ],
  solution: {
    eyebrow: "The system",
    title: "Technology Should Adapt to Your Business. Not the Other Way Around.",
    lede: "A CRM, an ERP, and a custom application solve different operational problems. The right starting point is the process you can describe, not a software catalogue.",
    note: "All of these modules are subject to discovery, feasibility, and agreed requirements. Nothing on this page is included until the proposal names it.",
    points: [
      {
        label: "Custom CRM",
        title: "Manage Customer Relationships With Greater Clarity.",
        body: "Organize leads, customer records, sales activities, and follow-up responsibilities around your sales process.",
        capabilities: [
          "Lead and contact management",
          "Sales pipelines",
          "Task management",
          "Follow-up workflows",
          "Reporting dashboards",
        ],
      },
      {
        label: "Custom ERP",
        title: "Connect the Processes Behind Your Business.",
        body: "Bring relevant operational functions together where a coordinated system makes practical sense.",
        capabilities: [
          "Inventory management",
          "Order management",
          "Purchasing workflows",
          "Departmental coordination",
          "Operational reporting",
        ],
      },
      {
        label: "Custom software",
        title: "Solve Problems Generic Software Wasn't Built For.",
        body: "Design a tailored application around a specific workflow or operational requirement when existing products cannot meet the need effectively.",
        capabilities: [
          "Internal business applications",
          "Approval workflows",
          "Customer or employee portals",
          "System integrations",
          "Custom management tools",
        ],
      },
    ],
  },
  packagesTitle: "Choose the Right Level of Business Automation.",
  packagesLede:
    "Start with one workflow, a structured customer system, or a broader operational build. The recommended scope is the one that fits when customer records and daily work need to live together.",
  packageFootnote:
    "Final functionality, integrations, security requirements, hosting, migration, and support are determined through technical and business-process discovery.",
  footerNote:
    "We map how the business already runs, then recommend a workflow, a CRM, or a wider system. Scope is confirmed in your proposal before work begins.",
  packages: [
    {
      id: "workflow-automation",
      category: "01 / Organize",
      name: "Workflow & Automation System",
      service: "Software Development",
      description: "Improve a focused business process before committing to a larger software implementation.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Workflow & Automation System.",
      features: [
        "Existing workflow assessment",
        "Process mapping",
        "Bottleneck identification",
        "Automation opportunity review",
        "Scoped workflow implementation",
        "Relevant tool integrations",
        "Testing and handover",
      ],
    },
    {
      id: "custom-crm",
      category: "02 / Connect",
      name: "Custom CRM & Business System",
      service: "Custom CRM and ERP",
      recommended: true,
      description: "Build a more structured environment for customer information, sales activities, and business workflows.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Custom CRM & Business System.",
      features: [
        "Business requirements discovery",
        "Custom CRM architecture",
        "Lead and customer management",
        "Sales pipeline configuration",
        "Workflow automation",
        "Role-based access where required",
        "Management reporting",
        "Agreed system integrations",
        "Testing and documentation",
      ],
    },
    {
      id: "custom-erp",
      category: "03 / Scale",
      name: "Custom ERP & Enterprise Software",
      service: "Custom CRM and ERP",
      description: "Connect broader operational processes through a software system designed around agreed requirements.",
      whatsappMessage: "Hello Bari Digital, I would like to talk about the Custom ERP & Enterprise Software package.",
      features: [
        "Detailed operational discovery",
        "Custom system architecture",
        "Scoped ERP modules",
        "Interdepartmental workflows",
        "Database and API integrations",
        "Management dashboards",
        "Permissions and access planning",
        "Data migration assessment",
        "User training and rollout planning",
      ],
    },
  ],
  comparison: {
    title: "From Disconnected Tasks to Connected Business Processes.",
    eyebrow: "Illustrative future state",
    note: "This comparison shows an illustrative future-state workflow. It is not a guaranteed result, and it is not a client case.",
    beforeLabel: "Before",
    afterLabel: "After",
    animated: true,
    before: [
      "Separate spreadsheets",
      "Repeated manual data entry",
      "Unclear process ownership",
      "Manual report preparation",
      "Disconnected software",
    ],
    after: [
      "Structured information",
      "Defined workflow automation",
      "Clear responsibilities",
      "Coordinated reporting",
      "Relevant system integrations",
    ],
  },
  processTitle: "Understand the Process Before Building the Software.",
  processLede: "Milestones are written in the proposal after the process and the requirements are agreed. They are not printed here.",
  process: [
    {
      title: "Map Your Current Operations",
      body: "Identify tools, users, manual steps, and recurring issues.",
    },
    {
      title: "Define the Requirements",
      body: "Determine where existing software, integration, or custom development makes the most sense.",
    },
    {
      title: "Build a Focused Solution",
      body: "Implement the agreed functionality through defined technical milestones.",
    },
    {
      title: "Test and Roll Out",
      body: "Review usability, data handling, and operational requirements before rollout.",
    },
    {
      title: "Improve With Real Usage",
      body: "Evaluate adoption and agree on future improvements.",
    },
  ],
  strategyOffer: {
    title: "Identify Which Business Processes Deserve Your Next Technology Investment.",
    body: "You may not need a completely new ERP or another software subscription. You need to understand which processes are causing friction and the most appropriate way to address them.",
    points: [
      "Your existing software and tools",
      "Repetitive tasks and manual handoffs",
      "Departmental coordination",
      "Reporting and data visibility",
      "CRM, ERP, or custom software requirements",
      "Suitable next steps for technical discovery",
    ],
  },
  faqs: [
    {
      question: "Do I need a CRM, ERP, or custom software?",
      answer:
        "Not every business needs all three. On the strategy call we look at the process that is creating friction. A focused workflow, a CRM, or a wider system is recommended only when the requirements support it. The proposal names what is in scope.",
    },
    {
      question: "Can you integrate our existing tools?",
      answer:
        "Integration is possible when the other system has a usable connection and the data to be shared is agreed. Which tools are included, and what happens if a tool cannot connect, is written into the proposal. This page does not assume every product can be integrated.",
    },
    {
      question: "Can existing spreadsheets be migrated?",
      answer:
        "Spreadsheets can be assessed for migration. Whether the data is clean enough to move, which columns are kept, and who prepares the file is decided during discovery. A migration is not assumed to run without interruption, and it does not start before the plan is agreed.",
    },
    {
      question: "Will a new system disrupt our business?",
      answer:
        "A rollout is planned around the people who use the process. We review usability and data handling before a wider release. Some change in daily work is expected. We do not promise that operations will continue without interruption.",
    },
    {
      question: "How is data security addressed?",
      answer:
        "Access, storage, and who can see which records are discussed before customer or operational data is moved. Security requirements are part of discovery. This page does not claim a named security standard or an audit badge.",
    },
    {
      question: "Can different employees have different permissions?",
      answer:
        "Yes, when role-based access is part of the agreed scope. Who can view, edit, or approve is planned with you. Permissions are included only when the proposal names them.",
    },
    {
      question: "Can the system grow with our business?",
      answer:
        "The first build covers the requirements that are agreed. Later modules can be considered after the first process is in use. Further growth of the software is a later scope, not an open-ended commitment.",
    },
    {
      question: "Is training and maintenance available?",
      answer:
        "Training and a rollout plan can be included when they are written into the proposal. Ongoing maintenance is a separate agreement. It is not assumed by the package name.",
    },
    {
      question: "How is development cost determined?",
      answer:
        "Cost follows the agreed requirements: the modules, integrations, migration, hosting, and support that discovery confirms. There is no price on this page. The proposal is where cost is set.",
    },
  ],
  proof: [],
  whatsappMessage:
    "Hi Bari Digital, I'd like to discuss improving my business operations using custom CRM, ERP or workflow automation.",
  mockup: {
    variant: "operations",
    kicker: "Illustrative dashboard",
    title: "Customers, sales, inventory, tasks, reporting",
    rows: [
      { label: "Customers", value: "Records and follow-ups" },
      { label: "Sales", value: "Pipeline stages" },
      { label: "Inventory", value: "Stock and orders" },
      { label: "Tasks", value: "Owners and status" },
      { label: "Reporting", value: "Views for management" },
    ],
  },
  midCta: {
    title: "Map the process before you choose the software.",
    body: "Book a strategy call to look at the tools you already use and the handoffs that still depend on people.",
  },
  finalCta: {
    title: "Build a Business That Runs on Systems. Not Constant Manual Follow-ups.",
    body: "Let's discuss how your existing workflows can become clearer, better connected, and easier to manage.",
  },
};
