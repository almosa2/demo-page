export type CategoryId =
  | 'marketing'
  | 'change-management'
  | 'business-administration'
  | 'innovation'
  | 'finance';

export type DiagramId =
  | 'product-life-cycle'
  | 'aida-model'
  | 'ansoff-matrix'
  | 'market-segmentation'
  | 'change-curve'
  | 'lewins-change-model'
  | 'change-management-process'
  | 'organizational-development'
  | 'swot-analysis'
  | 'business-model-canvas'
  | 'business-growth'
  | 'organizational-structures'
  | 'innovation-s-curve'
  | 'diffusion-of-innovations'
  | 'innovation-process'
  | 'technology-adoption'
  | 'compound-interest'
  | 'cash-flow-development'
  | 'investment-growth'
  | 'financial-planning-models';

export interface ModelPhase {
  code: string;
  label: string;
  summary: string;
  timestamp: string;
}

export interface KnowledgeModel {
  id: string;
  figureNumber: string;
  title: string;
  categoryId: CategoryId;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  diagramId: DiagramId;
  featuredRank: number;
  videoTitle: string;
  videoDuration: string;
  videoSummary: string;
  isFeaturedInCategory: boolean;
  phases: ModelPhase[];
  relatedIds: string[];
}

export interface KnowledgeCategory {
  id: CategoryId;
  number: string;
  title: string;
  description: string;
  trajectoryVariant: 'ascending' | 'inflection' | 'structural' | 'exponential' | 'compounding';
}

export interface LearningPath {
  id: string;
  number: string;
  title: string;
  description: string;
  modelIds: string[];
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  {
    id: 'marketing',
    number: '01',
    title: 'Marketing',
    description:
      'Understand markets, products, consumer behavior, and the strategic decisions behind marketing.',
    trajectoryVariant: 'inflection',
  },
  {
    id: 'change-management',
    number: '02',
    title: 'Change Management',
    description:
      'Explore the processes and dynamics behind organizational transformation.',
    trajectoryVariant: 'ascending',
  },
  {
    id: 'business-administration',
    number: '03',
    title: 'Business Administration',
    description:
      'Discover the frameworks and models that explain business structures, strategies, and development.',
    trajectoryVariant: 'structural',
  },
  {
    id: 'innovation',
    number: '04',
    title: 'Innovation',
    description:
      'Explore how new ideas emerge, develop, spread, and shape different industries.',
    trajectoryVariant: 'exponential',
  },
  {
    id: 'finance',
    number: '05',
    title: 'Finance',
    description:
      'Understand financial processes, investment relationships, and models of financial development.',
    trajectoryVariant: 'compounding',
  },
];

export const MODELS_CATALOG: KnowledgeModel[] = [
  // 01. Marketing
  {
    id: 'product-life-cycle',
    figureNumber: 'Fig. 01',
    title: 'Product Life Cycle',
    categoryId: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'How a product evolves across introduction, growth, maturity, and decline.',
    overview:
      'Tracks market adoption, sales momentum, and competitive pressure across four distinct stages so strategic decisions align with market reality.',
    diagramId: 'product-life-cycle',
    featuredRank: 1,
    videoTitle: 'Understanding the Product Life Cycle',
    videoDuration: '08:24',
    videoSummary:
      'Discover how a product develops through different stages and how its position changes over time.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Introduction',
        summary: 'Slow adoption, high educational effort, and initial market testing.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Growth',
        summary: 'Accelerating demand, rising market awareness, and emerging competition.',
        timestamp: '02:35',
      },
      {
        code: '03',
        label: 'Maturity',
        summary: 'Peak market saturation, margin defense, and product differentiation.',
        timestamp: '04:50',
      },
      {
        code: '04',
        label: 'Decline',
        summary: 'Shifting customer preferences, substitution, or deliberate renewal.',
        timestamp: '06:40',
      },
    ],
    relatedIds: ['aida-model', 'innovation-s-curve', 'business-growth'],
  },
  {
    id: 'aida-model',
    figureNumber: 'Fig. 02',
    title: 'AIDA Model',
    categoryId: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Tracing how attention narrows into interest, desire, and concrete action.',
    overview:
      'Maps the cognitive sequence from first visual contact to committed decision, helping communicators spot drop-off points along the line.',
    diagramId: 'aida-model',
    featuredRank: 6,
    videoTitle: 'From Attention to Action: The AIDA Line',
    videoDuration: '06:48',
    videoSummary:
      'See how clear communication guides curious observers step by step from first impression to decision.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Attention',
        summary: 'Breaking through noise with a clear, recognizable signal.',
        timestamp: '00:35',
      },
      {
        code: '02',
        label: 'Interest',
        summary: 'Connecting relevance to an active question or need.',
        timestamp: '02:10',
      },
      {
        code: '03',
        label: 'Desire',
        summary: 'Transforming abstract features into tangible personal value.',
        timestamp: '03:55',
      },
      {
        code: '04',
        label: 'Action',
        summary: 'Removing friction so the intended next step feels natural.',
        timestamp: '05:25',
      },
    ],
    relatedIds: ['product-life-cycle', 'market-segmentation'],
  },
  {
    id: 'ansoff-matrix',
    figureNumber: 'Fig. 03',
    title: 'Ansoff Matrix',
    categoryId: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Four growth directions balancing existing vs. new markets and products.',
    overview:
      'Organizes strategic expansion into four risk-adjusted vectors—penetration, market development, product development, and diversification.',
    diagramId: 'ansoff-matrix',
    featuredRank: 11,
    videoTitle: 'Mapping Strategic Growth with Ansoff',
    videoDuration: '07:15',
    videoSummary:
      'Compare risk and strategic stretch across four fundamental growth pathways.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Market Penetration',
        summary: 'Deepening reach with current products in familiar markets.',
        timestamp: '00:50',
      },
      {
        code: '02',
        label: 'Market Development',
        summary: 'Bringing proven offerings into adjacent segments or regions.',
        timestamp: '02:20',
      },
      {
        code: '03',
        label: 'Product Development',
        summary: 'Creating new value for an existing customer base.',
        timestamp: '04:05',
      },
      {
        code: '04',
        label: 'Diversification',
        summary: 'Entering new arenas with unfamiliar capabilities and higher risk.',
        timestamp: '05:45',
      },
    ],
    relatedIds: ['swot-analysis', 'business-growth'],
  },
  {
    id: 'market-segmentation',
    figureNumber: 'Fig. 04',
    title: 'Market Segmentation',
    categoryId: 'marketing',
    categoryLabel: 'Marketing',
    shortDescription: 'Dividing broad audiences into coherent groups with shared decision drivers.',
    overview:
      'Replaces broad averages with distinct behavioral, demographic, and need-based clusters so value propositions stay focused.',
    diagramId: 'market-segmentation',
    featuredRank: 16,
    videoTitle: 'Why Averages Mislead: Market Segmentation',
    videoDuration: '06:12',
    videoSummary:
      'Learn how structured segmentation turns vague markets into clear, addressable cohorts.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Observe Differences',
        summary: 'Identify meaningful variations in needs and purchasing behavior.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Cluster Cohorts',
        summary: 'Group shared criteria into distinct, measurable segments.',
        timestamp: '02:05',
      },
      {
        code: '03',
        label: 'Target Focus',
        summary: 'Select segments where strengths match real unmet demand.',
        timestamp: '03:35',
      },
      {
        code: '04',
        label: 'Position Clearly',
        summary: 'Align messaging and offering around each chosen group.',
        timestamp: '04:55',
      },
    ],
    relatedIds: ['aida-model', 'business-model-canvas'],
  },

  // 02. Change Management
  {
    id: 'change-curve',
    figureNumber: 'Fig. 05',
    title: 'Change Curve',
    categoryId: 'change-management',
    categoryLabel: 'Change Management',
    shortDescription: 'Visualizing emotional and performance shifts during organizational transition.',
    overview:
      'Illustrates why capability often dips before rising after disruption, helping leaders support teams through uncertainty.',
    diagramId: 'change-curve',
    featuredRank: 2,
    videoTitle: 'Navigating the Valley of Change',
    videoDuration: '07:42',
    videoSummary:
      'Understand why productivity initially drops during change and what stabilizes the upward trajectory.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Shock & Denial',
        summary: 'Initial surprise as established routines are questioned.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Resistance',
        summary: 'Friction and uncertainty as familiar patterns lose traction.',
        timestamp: '02:15',
      },
      {
        code: '03',
        label: 'Exploration',
        summary: 'Active experimentation with new workflows and shared clarity.',
        timestamp: '04:20',
      },
      {
        code: '04',
        label: 'Commitment',
        summary: 'Integration of new habits into confident, sustained performance.',
        timestamp: '06:05',
      },
    ],
    relatedIds: ['lewins-change-model', 'change-management-process'],
  },
  {
    id: 'lewins-change-model',
    figureNumber: 'Fig. 06',
    title: "Lewin's Change Model",
    categoryId: 'change-management',
    categoryLabel: 'Change Management',
    shortDescription: 'Three structural states: unfreezing habits, moving systems, and refreezing.',
    overview:
      'Breaks lasting transformation into three deliberate phases so new behaviors hold instead of snapping back to old equilibrium.',
    diagramId: 'lewins-change-model',
    featuredRank: 7,
    videoTitle: "Unfreeze, Move, Refreeze: Lewin's Logic",
    videoDuration: '06:30',
    videoSummary:
      'Explore why sustainable change requires preparing the ground before building new habits.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Unfreeze',
        summary: 'Surface why the current equilibrium no longer serves the goal.',
        timestamp: '00:35',
      },
      {
        code: '02',
        label: 'Move',
        summary: 'Shift structures, behaviors, and communication toward the new state.',
        timestamp: '02:25',
      },
      {
        code: '03',
        label: 'Refreeze',
        summary: 'Anchor the new practices into culture, tools, and feedback loops.',
        timestamp: '04:40',
      },
      {
        code: '04',
        label: 'Review',
        summary: 'Monitor stability while staying open to the next cycle.',
        timestamp: '05:50',
      },
    ],
    relatedIds: ['change-curve', 'organizational-development'],
  },
  {
    id: 'change-management-process',
    figureNumber: 'Fig. 07',
    title: 'Change Management Process',
    categoryId: 'change-management',
    categoryLabel: 'Change Management',
    shortDescription: 'A structured sequence from diagnosis and alignment to execution and review.',
    overview:
      'Connects strategic intent with operational reality through transparent milestones, stakeholder alignment, and feedback loops.',
    diagramId: 'change-management-process',
    featuredRank: 12,
    videoTitle: 'Structuring Change Step by Step',
    videoDuration: '08:05',
    videoSummary:
      'Follow a practical operational sequence for guiding teams from vision to durable habits.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Diagnose',
        summary: 'Clarify scope, tension points, and readiness across teams.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Align',
        summary: 'Build shared understanding around purpose and trade-offs.',
        timestamp: '02:30',
      },
      {
        code: '03',
        label: 'Implement',
        summary: 'Roll out changes in clear increments with active support.',
        timestamp: '04:50',
      },
      {
        code: '04',
        label: 'Consolidate',
        summary: 'Measure outcomes and reinforce lasting behaviors.',
        timestamp: '06:35',
      },
    ],
    relatedIds: ['change-curve', 'organizational-structures'],
  },
  {
    id: 'organizational-development',
    figureNumber: 'Fig. 08',
    title: 'Organizational Development',
    categoryId: 'change-management',
    categoryLabel: 'Change Management',
    shortDescription: 'Long-term alignment of culture, capability, and adaptive learning cycles.',
    overview:
      'Treats an organization as a learning system where iterative reflection strengthens adaptability over time.',
    diagramId: 'organizational-development',
    featuredRank: 17,
    videoTitle: 'Building Adaptive Organizations',
    videoDuration: '07:20',
    videoSummary:
      'See how continuous feedback loops turn isolated projects into lasting institutional learning.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Sense',
        summary: 'Gather candid signals from teams, customers, and operations.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Reflect',
        summary: 'Examine underlying assumptions rather than surface symptoms.',
        timestamp: '02:15',
      },
      {
        code: '03',
        label: 'Redesign',
        summary: 'Adjust roles, workflows, and incentives collaboratively.',
        timestamp: '04:10',
      },
      {
        code: '04',
        label: 'Sustain',
        summary: 'Embed learning rhythms into everyday leadership.',
        timestamp: '05:55',
      },
    ],
    relatedIds: ['lewins-change-model', 'organizational-structures'],
  },

  // 03. Business Administration
  {
    id: 'swot-analysis',
    figureNumber: 'Fig. 09',
    title: 'SWOT Analysis',
    categoryId: 'business-administration',
    categoryLabel: 'Business Administration',
    shortDescription: 'Balancing internal capabilities against external market forces in four quadrants.',
    overview:
      'Contrasts internal strengths and weaknesses with external opportunities and threats to sharpen strategic judgment.',
    diagramId: 'swot-analysis',
    featuredRank: 3,
    videoTitle: 'Seeing Clearly with SWOT Analysis',
    videoDuration: '07:08',
    videoSummary:
      'Learn how separating internal factors from external forces turns lists into real strategic decisions.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Strengths',
        summary: 'Internal advantages that create dependable leverage.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Weaknesses',
        summary: 'Internal constraints that limit speed or resilience.',
        timestamp: '02:05',
      },
      {
        code: '03',
        label: 'Opportunities',
        summary: 'External shifts that open room for growth or renewal.',
        timestamp: '03:45',
      },
      {
        code: '04',
        label: 'Threats',
        summary: 'External pressures requiring proactive mitigation.',
        timestamp: '05:25',
      },
    ],
    relatedIds: ['business-model-canvas', 'ansoff-matrix'],
  },
  {
    id: 'business-model-canvas',
    figureNumber: 'Fig. 10',
    title: 'Business Model Canvas',
    categoryId: 'business-administration',
    categoryLabel: 'Business Administration',
    shortDescription: 'Nine interconnected building blocks showing how value is created and captured.',
    overview:
      'Connects customer needs, value propositions, operations, and financial viability on a single structured grid.',
    diagramId: 'business-model-canvas',
    featuredRank: 8,
    videoTitle: 'The Architecture of a Business Model',
    videoDuration: '09:10',
    videoSummary:
      'Trace how every operational decision links directly to customer value and financial sustainability.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Value & Customers',
        summary: 'Define who is served and what distinct problem is solved.',
        timestamp: '00:50',
      },
      {
        code: '02',
        label: 'Channels & Trust',
        summary: 'Connect delivery pathways with ongoing relationships.',
        timestamp: '02:55',
      },
      {
        code: '03',
        label: 'Infrastructure',
        summary: 'Map key activities, resources, and external partners.',
        timestamp: '05:10',
      },
      {
        code: '04',
        label: 'Viability',
        summary: 'Balance cost structure against resilient revenue streams.',
        timestamp: '07:15',
      },
    ],
    relatedIds: ['swot-analysis', 'business-growth'],
  },
  {
    id: 'business-growth',
    figureNumber: 'Fig. 11',
    title: 'Business Growth',
    categoryId: 'business-administration',
    categoryLabel: 'Business Administration',
    shortDescription: 'Understanding inflection points where scaling requires new management structures.',
    overview:
      'Shows how organizations transition from founder-led agility through formal coordination and renewal crises.',
    diagramId: 'business-growth',
    featuredRank: 13,
    videoTitle: 'Why Growth Changes How Companies Work',
    videoDuration: '07:50',
    videoSummary:
      'Discover the predictable tension points that appear as an organization scales.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Creativity',
        summary: 'Early momentum driven by direct communication and speed.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Direction',
        summary: 'Introducing clarity, roles, and repeatable systems.',
        timestamp: '02:35',
      },
      {
        code: '03',
        label: 'Delegation',
        summary: 'Distributing ownership without losing strategic coherence.',
        timestamp: '04:30',
      },
      {
        code: '04',
        label: 'Collaboration',
        summary: 'Aligning cross-functional teams around shared outcomes.',
        timestamp: '06:20',
      },
    ],
    relatedIds: ['organizational-structures', 'product-life-cycle'],
  },
  {
    id: 'organizational-structures',
    figureNumber: 'Fig. 12',
    title: 'Organizational Structures',
    categoryId: 'business-administration',
    categoryLabel: 'Business Administration',
    shortDescription: 'Comparing functional, divisional, and matrix lines of decision-making.',
    overview:
      'Visualizes how authority, information flow, and accountability shift across structural archetypes.',
    diagramId: 'organizational-structures',
    featuredRank: 18,
    videoTitle: 'How Structure Shapes Decisions',
    videoDuration: '06:55',
    videoSummary:
      'Compare hierarchy, autonomy, and coordination across three classic organizational designs.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Functional',
        summary: 'Deep specialization grouped by shared discipline.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Divisional',
        summary: 'Autonomous units organized around markets or products.',
        timestamp: '02:20',
      },
      {
        code: '03',
        label: 'Matrix',
        summary: 'Dual reporting lines balancing expertise with product focus.',
        timestamp: '04:05',
      },
      {
        code: '04',
        label: 'Network',
        summary: 'Modular teams connected through shared goals and standards.',
        timestamp: '05:35',
      },
    ],
    relatedIds: ['business-growth', 'organizational-development'],
  },

  // 04. Innovation
  {
    id: 'innovation-s-curve',
    figureNumber: 'Fig. 13',
    title: 'Innovation S-Curve',
    categoryId: 'innovation',
    categoryLabel: 'Innovation',
    shortDescription: 'Tracking performance acceleration, physical limits, and the leap to a new curve.',
    overview:
      'Explains why technologies improve slowly at first, surge rapidly, flatten near limits, and get displaced by emerging curves.',
    diagramId: 'innovation-s-curve',
    featuredRank: 4,
    videoTitle: 'Mastering the Innovation S-Curve',
    videoDuration: '08:12',
    videoSummary:
      'See when incremental optimization reaches diminishing returns and when a new curve begins.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Emergence',
        summary: 'Early experimentation with modest gains and high uncertainty.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Acceleration',
        summary: 'Rapid performance breakthroughs per unit of effort.',
        timestamp: '02:40',
      },
      {
        code: '03',
        label: 'Maturity Limit',
        summary: 'Flattening returns as core constraints are approached.',
        timestamp: '04:55',
      },
      {
        code: '04',
        label: 'Curve Jump',
        summary: 'Shifting early onto the next foundational paradigm.',
        timestamp: '06:45',
      },
    ],
    relatedIds: ['diffusion-of-innovations', 'technology-adoption'],
  },
  {
    id: 'diffusion-of-innovations',
    figureNumber: 'Fig. 14',
    title: 'Diffusion of Innovations',
    categoryId: 'innovation',
    categoryLabel: 'Innovation',
    shortDescription: 'How new ideas spread across innovators, early adopters, and the majority.',
    overview:
      'Combines the bell curve of adopter groups with cumulative adoption, highlighting the critical transition into mainstream trust.',
    diagramId: 'diffusion-of-innovations',
    featuredRank: 9,
    videoTitle: 'How Ideas Spread Through Society',
    videoDuration: '08:38',
    videoSummary:
      'Follow the social dynamics that carry a new concept from pioneers to everyday adoption.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Innovators',
        summary: 'Curious builders willing to test unfinished ideas.',
        timestamp: '00:50',
      },
      {
        code: '02',
        label: 'Early Adopters',
        summary: 'Credible voices who translate novelty into practical value.',
        timestamp: '02:45',
      },
      {
        code: '03',
        label: 'Early Majority',
        summary: 'Pragmatic adopters seeking proven reliability.',
        timestamp: '05:00',
      },
      {
        code: '04',
        label: 'Late Majority',
        summary: 'Widespread normalization once friction disappears.',
        timestamp: '06:55',
      },
    ],
    relatedIds: ['innovation-s-curve', 'product-life-cycle'],
  },
  {
    id: 'innovation-process',
    figureNumber: 'Fig. 15',
    title: 'Innovation Process',
    categoryId: 'innovation',
    categoryLabel: 'Innovation',
    shortDescription: 'Converging broad exploration into tested prototypes and viable solutions.',
    overview:
      'Frames innovation as disciplined oscillation between divergent discovery and convergent validation.',
    diagramId: 'innovation-process',
    featuredRank: 14,
    videoTitle: 'From Open Questions to Validated Ideas',
    videoDuration: '07:02',
    videoSummary:
      'Understand how structured filtering turns raw curiosity into usable solutions.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Explore',
        summary: 'Frame the real problem through observation and inquiry.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Generate',
        summary: 'Develop contrasting directions without premature filtering.',
        timestamp: '02:15',
      },
      {
        code: '03',
        label: 'Prototype',
        summary: 'Test core assumptions quickly with concrete artifacts.',
        timestamp: '04:00',
      },
      {
        code: '04',
        label: 'Deliver',
        summary: 'Refine and integrate validated solutions into practice.',
        timestamp: '05:40',
      },
    ],
    relatedIds: ['innovation-s-curve', 'business-model-canvas'],
  },
  {
    id: 'technology-adoption',
    figureNumber: 'Fig. 16',
    title: 'Technology Adoption',
    categoryId: 'innovation',
    categoryLabel: 'Innovation',
    shortDescription: 'Bridging the gap between visionary enthusiasm and pragmatic everyday use.',
    overview:
      'Highlights the structural chasm separating early experimentation from dependable mainstream adoption.',
    diagramId: 'technology-adoption',
    featuredRank: 19,
    videoTitle: 'Crossing the Adoption Gap',
    videoDuration: '06:58',
    videoSummary:
      'Examine what changes when a promising tool must prove itself to practical buyers.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Visionaries',
        summary: 'Driven by breakthrough potential over polish.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'The Chasm',
        summary: 'Where novelty fades and proof of reliability becomes essential.',
        timestamp: '02:20',
      },
      {
        code: '03',
        label: 'Pragmatists',
        summary: 'Demand clear references, integration, and dependable outcomes.',
        timestamp: '04:05',
      },
      {
        code: '04',
        label: 'Standard',
        summary: 'Technology becomes invisible infrastructure.',
        timestamp: '05:40',
      },
    ],
    relatedIds: ['diffusion-of-innovations', 'market-segmentation'],
  },

  // 05. Finance
  {
    id: 'compound-interest',
    figureNumber: 'Fig. 17',
    title: 'Compound Interest',
    categoryId: 'finance',
    categoryLabel: 'Finance',
    shortDescription: 'Why linear contributions diverge sharply from exponential growth over time.',
    overview:
      'Demonstrates how reinvested returns accelerate later-stage growth far beyond initial principal contributions.',
    diagramId: 'compound-interest',
    featuredRank: 5,
    videoTitle: 'The Quiet Power of Compounding',
    videoDuration: '07:34',
    videoSummary:
      'See visually why time horizon matters more than early intensity in exponential growth.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Principal Base',
        summary: 'Initial capital lays the foundation for early returns.',
        timestamp: '00:40',
      },
      {
        code: '02',
        label: 'Linear Illusion',
        summary: 'Early years look deceptively flat compared to linear savings.',
        timestamp: '02:15',
      },
      {
        code: '03',
        label: 'Inflection Point',
        summary: 'Generated returns begin outpacing new periodic deposits.',
        timestamp: '04:15',
      },
      {
        code: '04',
        label: 'Exponential Curve',
        summary: 'Sustained time turns steady rates into steep separation.',
        timestamp: '05:55',
      },
    ],
    relatedIds: ['investment-growth', 'cash-flow-development'],
  },
  {
    id: 'cash-flow-development',
    figureNumber: 'Fig. 18',
    title: 'Cash Flow Development',
    categoryId: 'finance',
    categoryLabel: 'Finance',
    shortDescription: 'Tracking inflows, outflows, and the break-even inflection point over time.',
    overview:
      'Separates accounting profit from real liquidity timing so decisions protect solvency during growth.',
    diagramId: 'cash-flow-development',
    featuredRank: 10,
    videoTitle: 'Reading Cash Flow Beyond Profit',
    videoDuration: '07:18',
    videoSummary:
      'Visualize how timing gaps between expenses and inflows shape financial resilience.',
    isFeaturedInCategory: true,
    phases: [
      {
        code: '01',
        label: 'Initial Outlay',
        summary: 'Upfront investment creates a predictable negative trough.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Operating Ramp',
        summary: 'Recurring inflows gradually offset fixed and variable costs.',
        timestamp: '02:30',
      },
      {
        code: '03',
        label: 'Break-Even',
        summary: 'Cumulative inflows cross cumulative outflows into positive territory.',
        timestamp: '04:20',
      },
      {
        code: '04',
        label: 'Free Cash Surplus',
        summary: 'Positive net liquidity funds reinvestment and stability.',
        timestamp: '05:50',
      },
    ],
    relatedIds: ['compound-interest', 'financial-planning-models'],
  },
  {
    id: 'investment-growth',
    figureNumber: 'Fig. 19',
    title: 'Investment Growth',
    categoryId: 'finance',
    categoryLabel: 'Finance',
    shortDescription: 'Comparing risk, volatility corridors, and long-term capital trajectories.',
    overview:
      'Illustrates how expected return, time horizon, and volatility bands interact across asset strategies.',
    diagramId: 'investment-growth',
    featuredRank: 15,
    videoTitle: 'Risk, Horizon, and Capital Trajectories',
    videoDuration: '08:02',
    videoSummary:
      'Understand why short-term noise narrows when viewed across multi-year investment lines.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Allocation',
        summary: 'Balancing stability and growth exposure before committing capital.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Volatility Band',
        summary: 'Short-term swings stay wide without invalidating long-term structure.',
        timestamp: '02:35',
      },
      {
        code: '03',
        label: 'Rebalancing',
        summary: 'Restoring target weights removes emotional timing bias.',
        timestamp: '04:40',
      },
      {
        code: '04',
        label: 'Horizon Clarity',
        summary: 'Longer time horizons widen the advantage of disciplined strategy.',
        timestamp: '06:25',
      },
    ],
    relatedIds: ['compound-interest', 'financial-planning-models'],
  },
  {
    id: 'financial-planning-models',
    figureNumber: 'Fig. 20',
    title: 'Financial Planning Models',
    categoryId: 'finance',
    categoryLabel: 'Finance',
    shortDescription: 'Scenario trajectories linking assumptions, buffers, and long-term solvency.',
    overview:
      'Models base, optimistic, and conservative financial scenarios to test resilience before commitments are locked.',
    diagramId: 'financial-planning-models',
    featuredRank: 20,
    videoTitle: 'Thinking in Financial Scenarios',
    videoDuration: '07:45',
    videoSummary:
      'Learn how scenario lines reveal sensitivity and margin of safety.',
    isFeaturedInCategory: false,
    phases: [
      {
        code: '01',
        label: 'Core Drivers',
        summary: 'Isolate the few variables that truly move outcomes.',
        timestamp: '00:45',
      },
      {
        code: '02',
        label: 'Base Trajectory',
        summary: 'Establish realistic expectations grounded in historical evidence.',
        timestamp: '02:30',
      },
      {
        code: '03',
        label: 'Stress Scenarios',
        summary: 'Test downside curves to size liquidity buffers wisely.',
        timestamp: '04:35',
      },
      {
        code: '04',
        label: 'Steering',
        summary: 'Update plans continuously as real numbers arrive.',
        timestamp: '06:15',
      },
    ],
    relatedIds: ['cash-flow-development', 'investment-growth'],
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'marketing-foundations',
    number: '01',
    title: 'Marketing Foundations',
    description:
      'Follow how a product moves through its market lifecycle while clear communication turns attention into action.',
    modelIds: ['product-life-cycle', 'aida-model', 'market-segmentation'],
  },
  {
    id: 'business-thinking',
    number: '02',
    title: 'Business Thinking',
    description:
      'Connect internal capabilities, business architecture, and technological S-curves to see how strategy holds together.',
    modelIds: ['swot-analysis', 'business-model-canvas', 'innovation-s-curve'],
  },
  {
    id: 'navigating-change',
    number: '03',
    title: 'Navigating Change',
    description:
      'Combine human transition curves with structural change models to guide teams through transformation calmly.',
    modelIds: ['change-curve', 'lewins-change-model', 'organizational-development'],
  },
];

export const PLATFORM_STATS = {
  totalPlannedModels: '50+',
  currentPreviewModels: MODELS_CATALOG.length,
  disciplinesCount: KNOWLEDGE_CATEGORIES.length,
  teachingYears: 20,
};
