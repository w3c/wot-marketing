/**
 * English dictionary. It is the source of truth: `Dictionary` is derived from it, so every other language must
 * provide exactly the same keys.
 *
 * Tags such as <a0>...</a0> mark text that is rendered as a link or a component, see lib/i18n/rich.tsx.
 */

/**
 * Translations of the data in lib/*.ts, keyed by the English name of each entry. They are empty in English and
 * optional in the other languages: entries without a translation are shown in English.
 */
type Overlay<T> = Record<string, T>;

export interface CardText {
  title: string;
  description: string;
}

export interface TaskForceText {
  title: string;
  description: string;
  /** Same order as the deliverables in lib/taskForces.ts */
  deliverables: { name: string; description: string }[];
  tasks?: { description: string; taskList: { name: string; subTasks: string[] }[] }[];
  /** Labels in the same order as the resources in lib/taskForces.ts */
  resources: string[];
}

export interface CommunityGroupText {
  title: string;
  description: string[];
  list?: string[];
  afterListDescription?: string[];
}

const en = {
  metadata: {
    title: 'Web of Things',
    description: 'Official W3C Web of Things Website',
  },
  languageSwitcher: {
    label: 'Select language',
  },
  nav: {
    title: 'Navigation',
    menu: 'Menu',
    logoAlt: 'W3C WoT Logo',
    w3cLogoAlt: 'W3C Logo',
    home: 'Home',
    useCases: 'Use Cases',
    videos: 'Videos',
    developers: {
      label: 'Developers',
      description: 'Discover useful resources for developers building WoT applications',
      tools: {
        label: 'Tools',
        description: 'List of applications, libraries, services and more for WoT development',
      },
      documentation: {
        label: 'Documentation',
        description: 'Tutorials, specifications, standardizations and other documentation for WoT',
      },
    },
    participate: {
      label: 'Participate',
      description: 'The W3C Web of Things is shaped by global experts. Join to drive standards or to incubate ideas.',
      workingGroup: {
        label: 'Working Group (WG)',
        description: 'Develops normative specifications, creates test suites, and coordinates all Task Forces',
      },
      communityGroups: {
        label: 'Community Groups (CG)',
        description:
          'Open forums to accelerate WoT adoption, gather use cases, and discuss specific domains and regions',
      },
    },
    about: {
      label: 'About',
      description: 'Find more important information about WoT',
      contact: {
        label: 'Contact',
        description: 'Get in touch with us for any questions or inquiries',
      },
      articles: {
        label: 'Articles',
        description: 'Latest articles and news about WoT',
      },
      history: {
        label: 'History',
        description: 'Historical overview of WoT development',
      },
    },
  },
  /** Labels of the URL segments shown in the breadcrumbs */
  breadcrumbs: {
    participate: 'Participate',
    'working-group': 'Working Group',
    'task-forces': 'Task Forces',
  } as Record<string, string>,
  footer: {
    copyright: 'Copyright © 2026 World Wide Web Consortium',
    w3cName: 'World Wide Web Consortium',
    rules: '<w3c>W3C®</w3c> liability, trademark and permissive license rules apply',
    hostedOn: 'Hosted on <a>Netlify</a>',
  },
  common: {
    returnHome: 'Return to Home',
    seeAll: 'See All',
  },
  notFound: {
    title: '404 - Not Found',
    subtitle: "The page you are looking for doesn't exist or has been moved",
  },
  error: {
    title: 'Error',
    subtitle: 'Something went wrong while loading the page. Please try again later.',
    refresh: 'Refresh Page',
  },
  home: {
    title: 'W3C Web of Things',
    subtitle:
      'The mission of the W3C Web of Things (WoT) is to define a universal application layer for the Internet of Things (IoT) built on web technologies, to counter fragmentation and enable seamless integration across IoT platforms and application domains',
    featured: {
      ariaLabel: 'Web of Things highlights',
      videoTitle: 'Web of Things featured video',
      title: 'Web of Things Working Group Charter 2026-2028',
      text: 'The new charter advances IoT interoperability with Thing Description 2.0, a WoT Binding Registry, and developer guidance, including emerging physical AI use cases.',
      cta: 'Read the charter',
    },
    nutshell: {
      title: 'WoT in a Nutshell',
      problem:
        'In typical IoT projects, developers face a fragmented landscape of proprietary systems, incompatible communication protocols, differing data models, and varying security requirements. Applications built this way demand high effort for narrow use cases and become difficult to extend, maintain, or reuse over time.',
      solution:
        'WoT provides standardized building blocks that simplify IoT application development by applying the well-established Web paradigm. This approach boosts flexibility and interoperability, especially for cross-domain scenarios, while enabling reuse of proven standards and tooling. WoT unlocks the commercial potential held back by IoT fragmentation.',
      imageAlt: 'section image',
    },
    useCases: {
      title: 'Use Cases',
      intro:
        'The Web of Things technologies apply to a variety of domains and unlock use cases. Whether it be industrial automation, smart home, infrastructure or agentic systems, you can use WoT for your solution. Find out below how the properties, actions, events abstraction over multitude of protocols and domains work.',
      testimonialsIntro:
        'Read testimonials from industry leaders and W3C members to see how they are adopting the Web of Things standard to drive interoperability and innovation.',
      cta: 'Explore WoT Use Cases',
      testimonials: 'Testimonials',
    },
    members: {
      title: 'Members',
      text: 'Many organizations are involved in the Web of Things ecosystem across various groups. Click below to explore its active participants.',
      organizations: 'Organizations',
      modalTitle: 'Member Organizations',
      groups: {} as Overlay<string>,
    },
    liaisons: {
      title: 'Liaisons',
      text: 'Liaisons systematically coordinate efforts between the core WoT group and external bodies governing specific protocols, semantics, or domains',
    },
    whyJoin: {
      title: 'Why join?',
      standards:
        'We develop the Web of Things standards and guidelines to ensure long-term IoT interoperability. By joining, you drive W3C standards that shape future device integration and build a cohesive connected ecosystem.',
      openness:
        'Our standardization work happens in the open on GitHub. While formal contributions to the specifications require W3C and Working Group membership, anyone can follow the latest developments, raise issues, and share their use cases. We welcome your input.',
      participate: 'Participate in W3C WoT',
      discuss: 'Join the discussion',
      github: 'Follow us on GitHub',
    },
    recent: {
      title: 'Recent Activities',
      latestArticles: 'Latest Articles',
      latestEvents: 'Latest Events',
      upcoming: 'Upcoming',
    },
    mastodon: {
      title: 'Latest on Mastodon',
      linkText: 'WoT in Mastodon',
    },
  },
  useCases: {
    title: 'WoT Use Cases',
    subtitle:
      'Explore how the Web of Things is applied across industries, from smart manufacturing and energy management to connected buildings and beyond',
    constructionTitle: 'This page is under construction',
    constructionText:
      'We are actively expanding this section. In the meantime, check out the resources below for comprehensive information about WoT use cases.',
    resourcesTitle: 'Resources & References',
    domainsTitle: 'Domains and Technology Trends',
    domainsIntro:
      'WoT technologies are designed to be domain-agnostic. The following domains and technology trends represent areas where WoT provides significant value through standardized integration of heterogeneous devices and services.',
    applicationDomains: 'Application Domains',
    technologyTrends: 'Technology Trends',
    testimonialsTitle: 'Testimonials',
    testimonialsIntro:
      'Leading technology companies and organizations endorse the Web of Things standard. Click on each to read their testimonial.',
    w3cMembers: 'W3C Members',
    liaisonPartners: 'Liaison Partners',
    resources: {} as Overlay<CardText>,
    domains: {} as Overlay<CardText>,
    trends: {} as Overlay<CardText>,
  },
  tools: {
    title: 'WoT Tools',
    subtitle:
      'Various resources for building Web of Things applications, including libraries, ready-to-use software, services, and SDKs tailored for different development stages, are grouped below',
    showing: 'Showing <count></count> matching tools',
    filters: {
      category: 'Category',
      platform: 'Platform',
      language: 'Language',
      obsolete: 'Obsolete*',
      all: 'All',
      show: 'Show',
      hide: 'Hide',
    },
    details: {
      homepage: 'Homepage',
      repository: 'Repository',
      license: 'License',
      affiliation: 'Affiliation',
      platforms: 'Platforms',
      lastUpdated: 'Last Updated',
    },
    table: {
      name: 'Name',
      description: 'Description',
    },
    obsoleteNote: '* Tools with developer activity older than 2 years are marked as obsolete',
    categories: {} as Overlay<string>,
    subCategories: {} as Overlay<CardText>,
  },
  documentation: {
    title: 'Documentation',
    subtitle: 'Explore the Web of Things (WoT) specifications, tutorials, and resources',
    foundationsTitle: 'Foundations',
    foundationsText:
      "New to the Web of Things? These beginner-friendly community-based tutorials will help you understand the core concepts behind WoT and get you up to speed quickly. Whether you're a developer, researcher, or just curious, these are the best places to start.",
    tutorials: {
      whatIsWot: {
        title: 'What is WoT?',
        description:
          'A gentle introduction to the Web of Things. Learn what WoT is all about, why it matters, and how it connects everyday devices to the Web using open standards.',
        cta: 'Start the Tutorial »',
      },
      tdExplainer: {
        title: 'Thing Description 1.1 Explainer',
        description:
          'Understand the Thing Description (TD), the cornerstone of WoT. This explainer walks you through how TDs describe the capabilities, interfaces, and metadata of connected devices in a machine-readable format.',
        cta: 'Read the Explainer »',
      },
      discoveryExplainer: {
        title: 'WoT Discovery Explainer',
        description:
          'Learn how devices and services find each other on the Web of Things. This explainer covers the WoT Discovery mechanism, which makes it easy to search for and locate Thing Descriptions across networks.',
        cta: 'Read the Explainer »',
      },
    },
    deliverablesTitle: 'Deliverables',
    deliverablesText:
      'The W3C WoT Working Group publishes and maintains a suite of documents that define the Web of Things. These are categorized into normative specifications and informative deliverables. The tables below provide an overview of our current deliverables and their publication status.',
    normative: 'Normative Deliverables',
    informative: 'Informative Deliverables',
    table: {
      deliverable: 'Deliverable',
      status: 'Status',
      lastPublication: 'Last Publication',
    },
    statuses: {} as Overlay<string>,
  },
  videos: {
    title: 'WoT Videos',
    subtitle:
      'A collection of videos related to the Web of Things (WoT) with useful insights on tutorials, specifications, and real-world applications',
    alternativeLink: 'Alternative Link',
    sections: {
      introduction: 'Introduction',
      tutorials: 'Tutorials',
      talks: 'Interviews, Meetings, Conferences',
    },
    tutorialsDescription:
      'A step-by-step tutorial can be found on the <a0>"What is WoT?" page</a0> of the W3C WoT Community Group and the corresponding <a1>YouTube playlist</a1>',
  },
  workingGroup: {
    title: 'Working Group',
    subtitle:
      'The W3C WoT Working Group (WG) is tasked to create standards-track specifications and test suites. To ensure royalty-free Web standards, participants must be W3C and WoT WG Members and acknowledge the <a0>W3C Patent Policy.</a0>',
    resourcesTitle: 'Important Resources',
    coChairs: 'Co-Chairs:',
    and: 'and',
    teamContact: 'Team Contact:',
    cards: {} as Overlay<{ label: string; description: string }>,
    meetingsTitle: 'Web Conference Meetings',
    meetingsText:
      'We have grouped our weekly meetings in the table below. We also recommend you to use <a0>the W3C calendar</a0> system in order to download ICS files for all our meetings.',
    selectTimezone: 'Select Timezone:',
    browserTimezone: 'Timezone of Browser',
  },
  taskForces: {
    title: 'Task Forces',
    subtitle:
      'The Web of Things (WoT) Working Group conducts some of its work via task forces and uses a main wiki & call to provide an opportunity to summarize and coordinate the activities of the various task forces. See each task force page for details about specific work.',
    table: {
      active: 'Active',
      name: 'Name',
      deliverables: 'Deliverables',
      leads: 'Task Force Leads',
    },
    status: {
      active: 'Active',
      suspended: 'Suspended',
    },
    deliverableTypes: {
      'Normative Deliverable': 'Normative Deliverable',
      'Informative Deliverable': 'Informative Deliverable',
      Deliverable: 'Deliverable',
    },
    tasks: 'Tasks',
    people: 'People',
    resources: 'Resources',
    roles: {} as Overlay<string>,
    items: {} as Overlay<TaskForceText>,
  },
  events: {
    title: 'Events',
    subtitle:
      'Web of Things (WoT) groups convene at the W3C annual Technical Plenary and hold biannual face-to-face meetings. Work items are prototyped and tested at WoT IG PlugFests, which occur the week or weekend immediately preceding the face-to-face sessions.',
    table: {
      event: 'Event',
      date: 'Date',
    },
    cancelled: 'Cancelled',
  },
  communityGroups: {
    title: 'Community Groups',
    subtitle: 'The following Community Groups support the WoT activities',
    chair: 'Chair',
    chairs: 'Chairs',
    website: 'Website',
    groups: {} as Overlay<CommunityGroupText>,
  },
  contact: {
    title: 'Contact',
    subtitle: 'Get in touch with us for any questions or inquiries',
    linksTitle: 'Important Links',
    items: {} as Overlay<CardText>,
  },
  articles: {
    title: 'Publications',
    subtitle:
      'This page collects publications about the W3C Web of Things. See our <a0>policy document</a0> for curation details.',
    articlesTitle: 'Articles and Press Releases',
    articlesNote:
      'Note that the W3C does not guarantee the validity of the publications. When searching for other publications, include the "W3C" keyword to find content related to our standardization work. See also <a0>Wikipedia</a0>.',
    researchTitle: 'Research Papers',
    researchNote:
      'All research papers related to the WoT with a DOI number are accepted to this list. Please <a0>create an issue</a0> to add your paper.',
    table: {
      publication: 'Publication',
      title: 'Title',
      authors: 'Authors',
      type: 'Type',
      publisher: 'Publisher',
      date: 'Date',
      link: 'Link',
    },
    types: {} as Overlay<string>,
  },
  history: {
    title: 'History',
    subtitle:
      'Web of Things has reached its place at W3C after many years of discussions and work by different parties',
    banner:
      'The journey of the Web of Things at the W3C began with initial discussions to bridge the gap between the Web and the physical world. Since then, it has evolved through various community efforts, workshops, and working groups to establish formal standards that enable interoperability across IoT ecosystems.',
    /** Newest first, in the same order as the links in lib/history.ts */
    items: [
      {
        date: 'April 2026',
        event: 'Conclusion of the Interest Group',
        description:
          'The Web of Things Interest Group concludes its operations after successful transition to standardization at the Working Group.',
      },
      {
        date: '2020-Present',
        event: 'Ongoing Development',
        description:
          'The Working Group continues work on new specifications including WoT Profiles and WoT Discovery, while maintaining newer versions of existing standards.',
      },
      {
        date: 'April 2020',
        event: 'First Recommendations Published',
        description:
          '<a0>WoT Thing Description</a0> and <a1>WoT Architecture</a1> are published as W3C Recommendations, marking major milestones.',
      },
      {
        date: 'June 2019',
        event: 'Second WoT Workshop',
        description:
          "<a0>The Second WoT Workshop</a0> is held in Munich to celebrate the finalization of the first charter's deliverables.",
      },
      {
        date: 'December 2016',
        event: 'Working Group Launched',
        description:
          'The W3C WoT Working Group begins with its first charter, aiming to produce Thing Description and Architecture as normative specifications, plus Scripting API and Binding Templates as informative specifications.',
      },
      {
        date: 'October 2015',
        event: 'First WoT PlugFest',
        description:
          '<a0>The first WoT PlugFest in Sapporo</a0>, Japan demonstrates interoperability between implementations from Siemens, FOKUS, KDDI, ETRI, ACCESS, and Fujitsu.',
      },
      {
        date: 'April 2015',
        event: 'First Face-to-Face Meeting',
        description:
          '<a0>The first Face-to-Face meeting</a0> in Munich establishes task forces for Thing Description, Architecture, and Scripting API.',
      },
      {
        date: 'November 2014',
        event: 'Interest Group Formed',
        description:
          'At the <a0>W3C TPAC in November 2014</a0> in Silicon Valley, the <a1>next steps for the Web of Things</a1> are discussed and the WoT Interest Group is established to identify use cases and requirements for web standards.',
      },
      {
        date: 'June 2014',
        event: 'First WoT Workshop',
        description:
          '<a0>The first W3C WoT workshop</a0> in Berlin, Germany attracts over 100 participants and generates significant interest. <a1>Positions and interests are formally submitted</a1>.',
      },
      {
        date: '2013',
        event: 'WoT Community Group Created',
        description:
          'The <a0>creation of the WoT Community Group in 2013</a0> marks the beginning of standardization discussions.',
      },
    ],
  },
};

export type Dictionary = typeof en;

export default en;
