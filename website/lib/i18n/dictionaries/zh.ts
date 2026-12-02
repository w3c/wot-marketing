import type { Dictionary } from './en';

const zh: Dictionary = {
  metadata: {
    title: 'Web of Things',
    description: 'W3C Web of Things（万维物联网）官方网站',
  },
  languageSwitcher: {
    label: '选择语言',
  },
  nav: {
    title: '导航',
    menu: '菜单',
    logoAlt: 'W3C WoT 标志',
    w3cLogoAlt: 'W3C 标志',
    home: '首页',
    useCases: '应用场景',
    videos: '视频',
    developers: {
      label: '开发者',
      description: '为构建 WoT 应用的开发者提供实用资源',
      tools: {
        label: '工具',
        description: '用于 WoT 开发的应用、库、服务等资源列表',
      },
      documentation: {
        label: '文档',
        description: 'WoT 的教程、规范、标准及其他文档',
      },
    },
    participate: {
      label: '参与',
      description: 'W3C Web of Things 由全球专家共同塑造。欢迎加入，一起推动标准制定或孵化新想法。',
      workingGroup: {
        label: '工作组（WG）',
        description: '制定规范性技术规范、编写测试套件，并协调各任务组的工作',
      },
      communityGroups: {
        label: '社区组（CG）',
        description: '开放的交流平台，旨在加速 WoT 的普及、收集应用场景，并探讨特定领域和地区的议题',
      },
    },
    about: {
      label: '关于',
      description: '了解更多有关 WoT 的重要信息',
      contact: {
        label: '联系我们',
        description: '如有任何问题或咨询，欢迎与我们联系',
      },
      articles: {
        label: '文章',
        description: '有关 WoT 的最新文章和新闻',
      },
      history: {
        label: '历史',
        description: 'WoT 发展历程概览',
      },
    },
  },
  breadcrumbs: {
    participate: '参与',
    'working-group': '工作组',
    'task-forces': '任务组',
  },
  footer: {
    copyright: '版权所有 © 2026 万维网联盟（World Wide Web Consortium）',
    w3cName: '万维网联盟（World Wide Web Consortium）',
    rules: '适用 <w3c>W3C®</w3c> 的责任、商标及宽松许可规则',
    hostedOn: '托管于 <a>Netlify</a>',
  },
  common: {
    returnHome: '返回首页',
    seeAll: '查看全部',
  },
  notFound: {
    title: '404 - 页面未找到',
    subtitle: '您访问的页面不存在或已被移动',
  },
  error: {
    title: '出错了',
    subtitle: '加载页面时出现问题，请稍后重试。',
    refresh: '刷新页面',
  },
  home: {
    title: 'W3C Web of Things',
    subtitle:
      'W3C Web of Things（WoT，万维物联网）的使命，是基于 Web 技术为物联网（IoT）定义一个通用的应用层，以应对碎片化问题，实现跨物联网平台和应用领域的无缝集成',
    featured: {
      ariaLabel: 'Web of Things 重点动态',
      videoTitle: 'Web of Things 精选视频',
      title: 'Web of Things 工作组章程（2026-2028）',
      text: '新章程通过 Thing Description 2.0、WoT Binding Registry（绑定注册表）和开发者指南推进物联网互操作性，并涵盖新兴的物理 AI 应用场景。',
      cta: '阅读章程',
    },
    nutshell: {
      title: 'WoT 概览',
      problem:
        '在典型的物联网项目中，开发者面对的是一个碎片化的环境：专有系统、互不兼容的通信协议、各不相同的数据模型以及参差不齐的安全要求。以这种方式构建的应用往往投入巨大却只能服务于狭窄的场景，日后也难以扩展、维护或复用。',
      solution:
        'WoT 借鉴成熟的 Web 范式，提供标准化的构建模块，简化物联网应用的开发。这种方式提升了灵活性和互操作性（在跨领域场景中尤为明显），同时可以复用久经验证的标准和工具。WoT 释放了因物联网碎片化而受到抑制的商业潜力。',
      imageAlt: '章节配图',
    },
    useCases: {
      title: '应用场景',
      intro:
        'Web of Things 技术适用于众多领域，并能催生新的应用场景。无论是工业自动化、智能家居、基础设施还是智能体系统，您都可以在解决方案中使用 WoT。请在下方了解由属性（Property）、动作（Action）和事件（Event）构成的抽象如何跨越众多协议和领域发挥作用。',
      testimonialsIntro: '阅读行业领军企业和 W3C 会员的评价，了解他们如何采用 Web of Things 标准来推动互操作与创新。',
      cta: '探索 WoT 应用场景',
      testimonials: '业界评价',
    },
    members: {
      title: '成员',
      text: '众多组织通过不同的小组参与到 Web of Things 生态系统中。点击下方即可了解活跃的参与者。',
      organizations: '个组织',
      modalTitle: '成员组织',
      groups: {
        'Web of Things Working Group': 'Web of Things 工作组',
        'Web of Things Community Group': 'Web of Things 社区组',
        'Web Thing Protocol Community Group': 'Web Thing Protocol 社区组',
        'Web of Things Japanese Community Group': 'Web of Things 日本社区组',
      },
    },
    liaisons: {
      title: '联络合作',
      text: '通过联络合作，WoT 核心小组与负责特定协议、语义或领域的外部组织系统地协调工作',
    },
    whyJoin: {
      title: '为什么加入？',
      standards:
        '我们制定 Web of Things 标准和指南，以确保物联网的长期互操作性。加入我们，您将推动塑造未来设备集成方式的 W3C 标准，共同构建一个协调一致的互联生态系统。',
      openness:
        '我们的标准化工作在 GitHub 上公开进行。向规范正式贡献内容需要具备 W3C 会员和工作组成员身份，但任何人都可以关注最新进展、提出问题（issue）并分享自己的应用场景。我们欢迎您的意见。',
      participate: '参与 W3C WoT',
      discuss: '加入讨论',
      github: '在 GitHub 上关注我们',
    },
    recent: {
      title: '近期动态',
      latestArticles: '最新文章',
      latestEvents: '最新活动',
      upcoming: '即将举行',
    },
    mastodon: {
      title: 'Mastodon 最新动态',
      linkText: 'Mastodon 上的 WoT',
    },
  },
  useCases: {
    title: 'WoT 应用场景',
    subtitle: '了解 Web of Things 如何应用于各行各业：从智能制造、能源管理到互联建筑等诸多领域',
    constructionTitle: '本页面正在建设中',
    constructionText: '我们正在积极扩充这一部分的内容。在此期间，您可以通过以下资源全面了解 WoT 的应用场景。',
    resourcesTitle: '资源与参考资料',
    domainsTitle: '应用领域与技术趋势',
    domainsIntro:
      'WoT 技术在设计上不依赖于特定领域。以下应用领域和技术趋势代表了 WoT 通过对异构设备和服务进行标准化集成而发挥重要价值的方向。',
    applicationDomains: '应用领域',
    technologyTrends: '技术趋势',
    testimonialsTitle: '业界评价',
    testimonialsIntro: '领先的科技企业和组织支持 Web of Things 标准。点击各条目即可阅读其评价。',
    w3cMembers: 'W3C 会员',
    liaisonPartners: '联络合作伙伴',
    resources: {
      'WoT Community Group Case Studies': {
        title: 'WoT 社区组案例研究',
        description: 'WoT 采用者在 WoT 社区组所做的报告，展示了 WoT 在工业界、学术界和爱好者群体中的实际应用案例。',
      },
      'WoT Use Cases & Requirements': {
        title: 'WoT Use Cases & Requirements（用例与需求）',
        description: 'W3C 官方文档，详细记录了从 WoT 利益相关方收集的用例，包括功能需求和技术需求。',
      },
      'WoT Architecture: Application Domains': {
        title: 'WoT Architecture：应用领域',
        description: 'WoT Architecture 1.1 规范中的一节，介绍了应用 WoT 技术的主要领域。',
      },
    },
    domains: {
      'Smart Manufacturing': {
        title: '智能制造',
        description:
          '借助标准化的 Thing Description，连接工厂车间中的 PLC、机器人、传感器等各类工业资产，实现无缝集成。',
      },
      'Energy & Utilities': {
        title: '能源与公用事业',
        description: '通过可互操作的设备接口，实现智能电网管理、可再生能源并网和能耗优化。',
      },
      'Smart Buildings': {
        title: '智能建筑',
        description: '在商业和住宅建筑中，统一控制来自不同厂商的暖通空调、照明、门禁和监控系统。',
      },
      'Smart Cities': {
        title: '智慧城市',
        description: '基于开放标准，将交通、垃圾处理、环境监测等城市基础设施整合为协调一致的全市级平台。',
      },
      'Healthcare & Well-being': {
        title: '医疗与健康',
        description: '连接医疗设备、可穿戴设备和院内设施系统，改善患者护理、远程监护和临床工作流程。',
      },
      Agriculture: {
        title: '农业',
        description: '利用可互操作的土壤传感器、气象站和灌溉控制器实现精准农业，以数据驱动作物管理。',
      },
      'Transportation & Logistics': {
        title: '交通与物流',
        description: '通过标准化的物联网描述与发现机制，实现车队追踪、供应链可视化和车联网系统。',
      },
      'Consumer & Smart Home': {
        title: '消费电子与智能家居',
        description: '跨厂商集成智能家居设备，借助 WoT 抽象打通 Matter、Zigbee、Z-Wave 等生态系统。',
      },
      'Environment Monitoring': {
        title: '环境监测',
        description: '通过可经由 Web 协议访问的标准化传感器网络，监测空气质量、水质和生态状况。',
      },
    },
    trends: {
      'Digital Twins': {
        title: '数字孪生',
        description:
          'WoT Thing Description 提供了一种标准化方式来描述物理资产的数字化表示并与之交互，从而支撑可互操作的数字孪生生态系统。',
      },
      'EU Cyber Resiliency Act': {
        title: '欧盟《网络弹性法案》',
        description:
          'WoT 的机器可读安全元数据和标准化漏洞报告机制，契合《网络弹性法案》（CRA）对联网产品透明、“设计即安全”的要求。',
      },
      'Digital Product Passport': {
        title: '数字产品护照',
        description:
          'Thing Description 可以作为机器可读的产品护照，承载联网产品的生命周期数据、材料成分和可持续性信息。',
      },
      'Agentic Systems': {
        title: '智能体系统',
        description:
          '自主 AI 智能体可以利用 WoT 标准化的交互示能（affordance）和发现机制，在无需人工干预的情况下查找、理解并编排物联网设备。',
      },
      'Neurosymbolic AI': {
        title: '神经符号 AI',
        description:
          '将神经网络与 WoT 中语义化、兼容知识图谱的 Thing Description 相结合，可使 AI 系统既能对设备进行符号推理，又能从传感器数据中学习。',
      },
      'Edge Computing': {
        title: '边缘计算',
        description: 'WoT 支持发现网络边缘的计算资源并与之交互，为对时延敏感、带宽受限的物联网部署带来标准化接口。',
      },
      'Zero Trust Architecture': {
        title: '零信任架构',
        description: 'WoT 细粒度的安全描述使设备的认证、授权和访问策略变得明确且可由机器验证，从而支持零信任模型。',
      },
      'Semantic Interoperability': {
        title: '语义互操作',
        description:
          'WoT 采用关联数据（Linked Data）和语义标注，支持跨领域的数据集成，使物联网数据从设计之初就符合 FAIR 原则（可发现、可访问、可互操作、可重用）。',
      },
      'Sustainability & Green IoT': {
        title: '可持续发展与绿色物联网',
        description: '标准化的设备描述有助于在互联基础设施中实现能耗感知的编排、碳足迹追踪和资源使用优化。',
      },
    },
  },
  tools: {
    title: 'WoT 工具',
    subtitle:
      '下方分类列出了用于构建 Web of Things 应用的各类资源，包括面向不同开发阶段的库、开箱即用的软件、服务和 SDK',
    showing: '共显示 <count></count> 个符合条件的工具',
    filters: {
      category: '类别',
      platform: '平台',
      language: '编程语言',
      obsolete: '已过时的工具*',
      all: '全部',
      show: '显示',
      hide: '隐藏',
    },
    details: {
      homepage: '主页',
      repository: '代码仓库',
      license: '许可证',
      affiliation: '所属机构',
      platforms: '平台',
      lastUpdated: '最近更新',
    },
    table: {
      name: '名称',
      description: '描述',
    },
    obsoleteNote: '* 超过 2 年没有开发活动的工具会被标记为已过时',
    categories: {
      'Thing Description': 'Thing Description',
      'WoT Development': 'WoT 开发',
      Others: '其他',
    },
    subCategories: {
      'Editing and Validation': {
        title: '编辑与校验',
        description: '用于在各种编程环境中编辑、校验和解析 Thing Description 的工具',
      },
      'Runtimes for TD Exposers': {
        title: '面向 TD 暴露方（Exposer）的运行时',
        description: '实现了 WoT Runtime 的库，用于按照 WoT 范式构建 Thing',
      },
      'Runtimes for TD Consumers': {
        title: '面向 TD 消费方（Consumer）的运行时',
        description: '实现了 WoT Runtime 的库，用于消费 Thing 并构建自定义应用',
      },
      'TD Directories': {
        title: 'TD 目录',
        description: '托管 Thing Description Directory 的服务，实现了 W3C WoT Discovery 规范',
      },
      'Development Environments and UIs': {
        title: '开发环境与用户界面',
        description: '通过用户界面及其他实用功能辅助 WoT 应用开发的工具',
      },
      'WoT Software and Middleware': {
        title: 'WoT 软件与中间件',
        description: '可直接部署的软件，提供网关、代理、仿真和测试等功能',
      },
      'Online Things': {
        title: '在线 Thing',
        description: '可公开访问的 Thing，用于测试 Consumer 应用和学习基于 TD 的通信',
      },
      'Other Tooling': {
        title: '其他工具',
        description: '',
      },
    },
  },
  documentation: {
    title: '文档',
    subtitle: '探索 Web of Things（WoT）的规范、教程和资源',
    foundationsTitle: '基础知识',
    foundationsText:
      '刚接触 Web of Things？这些由社区编写、适合初学者的教程将帮助您理解 WoT 背后的核心概念并快速上手。无论您是开发者、研究人员还是单纯感到好奇，这里都是最佳的起点。',
    tutorials: {
      whatIsWot: {
        title: '什么是 WoT？',
        description:
          'Web of Things 的入门介绍。了解 WoT 是什么、为什么重要，以及它如何利用开放标准将日常设备连接到 Web。',
        cta: '开始学习教程 »',
      },
      tdExplainer: {
        title: 'Thing Description 1.1 说明文档',
        description:
          '了解 WoT 的基石——Thing Description（TD，物描述）。这份说明文档将带您了解 TD 如何以机器可读的格式描述联网设备的能力、接口和元数据。',
        cta: '阅读说明文档 »',
      },
      discoveryExplainer: {
        title: 'WoT Discovery 说明文档',
        description:
          '了解设备和服务如何在 Web of Things 中发现彼此。这份说明文档介绍 WoT Discovery 机制，它让跨网络搜索和定位 Thing Description 变得简单。',
        cta: '阅读说明文档 »',
      },
    },
    deliverablesTitle: '交付成果',
    deliverablesText:
      'W3C WoT 工作组发布并维护一系列定义 Web of Things 的文档。这些文档分为规范性技术规范和资料性交付成果。下表概述了我们当前的交付成果及其发布状态。',
    normative: '规范性交付成果',
    informative: '资料性交付成果',
    table: {
      deliverable: '交付成果',
      status: '状态',
      lastPublication: '最近发布',
    },
    statuses: {
      'W3C Recommendation': 'W3C 推荐标准',
      'W3C First Public Working Draft': 'W3C 首个公开工作草案',
      'W3C Third Public Working Draft': 'W3C 第三版公开工作草案',
      'W3C Draft Registry': 'W3C 注册表草案',
    },
  },
  videos: {
    title: 'WoT 视频',
    subtitle: '与 Web of Things（WoT）相关的视频合集，涵盖教程、规范和实际应用等方面的实用内容',
    alternativeLink: '备用链接',
    sections: {
      introduction: '入门介绍',
      tutorials: '教程',
      talks: '访谈、会议与大会',
    },
    tutorialsDescription:
      '分步教程请参见 W3C WoT 社区组的<a0>“What is WoT?”页面</a0>以及配套的 <a1>YouTube 播放列表</a1>',
  },
  workingGroup: {
    title: '工作组',
    subtitle:
      'W3C WoT 工作组（Working Group，WG）负责制定进入标准化流程的技术规范和测试套件。为确保 Web 标准免专利费，参与者必须是 W3C 会员和 WoT 工作组成员，并认可 <a0>W3C 专利政策（Patent Policy）</a0>。',
    resourcesTitle: '重要资源',
    coChairs: '联合主席：',
    and: '和',
    teamContact: 'W3C 团队联系人：',
    cards: {
      Join: {
        label: '加入',
        description: '参与工作组的分步说明',
      },
      'WG Charter': {
        label: '工作组章程',
        description: '工作组的正式职责范围和时间表',
      },
      'Mailing List': {
        label: '邮件列表',
        description: '工作组正式讨论的存档',
      },
      Participants: {
        label: '参与者',
        description: '活跃成员和参与组织名录',
      },
      'Task Forces': {
        label: '任务组',
        description: '专注于特定标准化方向的小组',
      },
      Events: {
        label: '活动',
        description: '线下会议、测试活动和全球性大会',
      },
    },
    meetingsTitle: '网络电话会议',
    meetingsText: '我们的每周例会汇总在下方的日历中。我们还建议您使用 <a0>W3C 日历</a0>系统下载所有会议的 ICS 文件。',
    selectTimezone: '选择时区：',
    browserTimezone: '浏览器时区',
  },
  taskForces: {
    title: '任务组',
    subtitle:
      'Web of Things（WoT）工作组的部分工作由各任务组（Task Force）承担，并通过主 Wiki 和主电话会议来汇总和协调各任务组的活动。具体工作详情请参见各任务组的页面。',
    table: {
      active: '活跃',
      name: '名称',
      deliverables: '交付成果',
      leads: '任务组负责人',
    },
    status: {
      active: '活跃',
      suspended: '已暂停',
    },
    deliverableTypes: {
      'Normative Deliverable': '规范性交付成果',
      'Informative Deliverable': '资料性交付成果',
      Deliverable: '交付成果',
    },
    tasks: '任务',
    people: '人员',
    resources: '资源',
    roles: {
      'TF-Leads': '任务组负责人',
      'WoT Thing Description Co-Editors': 'WoT Thing Description 联合编辑',
      'WoT Binding Templates': 'WoT Binding Templates',
      'WoT Profiles Co-Editors': 'WoT Profiles 联合编辑',
      'WoT Scripting API Co-Editors': 'WoT Scripting API 联合编辑',
      'WoT Use Cases Co-Editors': 'WoT Use Cases 联合编辑',
      'Previous Editors': '前任编辑',
      'WoT Architecture Co-Editors': 'WoT Architecture 联合编辑',
      'WoT Discovery Co-Editors': 'WoT Discovery 联合编辑',
      'WoT Security and Privacy Guidelines Co-Editors': 'WoT Security and Privacy Guidelines 联合编辑',
    },
    items: {
      'tf-td': {
        title: 'Thing Description',
        description:
          'WoT Thing Description 任务组负责定义 WoT Thing 元数据的信息模型、其解释方式及其通用表示形式。此外，该任务组还负责 WoT Binding Templates 相关议题，定义如何将 Thing Description 元数据所用的抽象交互模型映射到具体的物联网协议和负载编码。',
        deliverables: [
          {
            name: 'WoT Thing Description 1.1',
            description:
              '本文档描述的是 Thing Description 1.0 所定义特性的超集。总体而言，本文档描述了 Thing 的形式化模型及其基于 JSON-LD 1.1 的通用表示形式。它引入了由属性（Property）、动作（Action）和事件（Event）组成的简单交互模型，用于描述 Thing 的能力，包括其数据模型、所用的通信协议、安全机制以及其他语义元数据。一个 WoT Thing Description 定义的是 Thing 的一个具体实例。WoT Thing Description 1.1 还正式引入了用于描述一类 Thing 的 Thing Model 概念。与 Thing Description 相比，它的限制更少，且不包含任何实例特定的信息。',
          },
          {
            name: 'WoT Binding Templates',
            description:
              '本文档描述了构成 Binding Templates 的一组 WoT Thing Description 词汇扩展。借助 Binding Templates，Thing Description 可以适配不同标准中特定协议或数据负载的用法。这是通过在 Thing Description 中使用额外的描述性词汇来实现的。',
          },
        ],
        resources: [
          'WoT Thing Description 任务组 Wiki（含会议安排信息）',
          'WoT Thing Description GitHub 仓库',
          'Web of Things (WoT) Thing Description 1.1',
          'WoT Binding Templates GitHub 仓库',
          'WoT Binding Templates 工作组说明（Note）',
        ],
      },
      'tf-marketing': {
        title: '市场推广',
        description:
          'WoT 市场推广任务组负责与社区联络和协作，以促进 WoT 的普及。该任务组通过网站、社交媒体等多种方式推广 W3C Web of Things。',
        deliverables: [
          {
            name: 'WoT 网站',
            description:
              'WoT 网站是 W3C Web of Things 的主要线上门户。它集中提供资源、最新动态和学习材料，旨在触达并支持广大的 Web of Things 社区。该网站确立了 WoT 的品牌形象，是推动该标准普及的重要工具。',
          },
        ],
        tasks: [
          {
            description:
              '市场推广任务组旨在触达并支持广大的 Web of Things 社区。我们的章程规定了特定时期内的目标。任务组的总体任务包括：',
            taskList: [
              { name: '维护网站', subTasks: [] },
              {
                name: '制作视觉材料，例如：',
                subTasks: ['PowerPoint 模板', '插图', '动画', '视频'],
              },
              {
                name: '在以下渠道建立类似品牌形象的 WoT 统一形象：',
                subTasks: ['WoT 代码仓库', 'WoT 网站', 'WoT Wiki 页面', 'WoT Twitter 账号及其他可能的社交渠道'],
              },
              {
                name: '通过以下方式触达广大社区：',
                subTasks: ['社交媒体', '网页', '博客文章', '宣传文案和视频', '讲解文案和视频', '教程文案和视频'],
              },
              { name: '确保以上各项的风格保持一致', subTasks: [] },
            ],
          },
        ],
        resources: ['WoT 市场推广任务组 Wiki（含会议安排信息）', 'WoT Marketing GitHub 仓库'],
      },
      'tf-plugfest': {
        title: 'Plugfest/测试',
        description:
          'WoT Plugfest/测试任务组负责组织 Web of Things（WoT）Plugfest 活动，并负责组织面向 WoT 交付成果的通用测试流程、数据收集以及实现报告工具',
        deliverables: [
          {
            name: 'WoT Plugfest',
            description:
              'WoT Plugfest 是为测试 Web of Things（WoT）各实现之间的互操作性而定期举办的活动。它为开发者提供了一个实践环境，用于测试工具、收集数据并为 WoT 交付成果编写实现报告，从而确保规范稳健且可实现。',
          },
        ],
        resources: ['WoT Plugfest/测试任务组 Wiki（含会议安排信息）', 'WoT Testing GitHub 仓库'],
      },
      'tf-profiles': {
        title: 'Profiles',
        description: 'WoT Profiles 任务组负责 Web of Things 的互操作性配置集（Profile）',
        deliverables: [
          {
            name: 'WoT Profiles',
            description:
              'WoT Profiles 规范定义了一种配置集机制和一组 WoT 配置集（Profile），使 Thing 与设备之间能够实现开箱即用的互操作。开箱即用的互操作意味着设备无需深度适配即可集成到各种应用场景中。通常只需进行少量配置操作（例如输入网络密钥或 IP 地址），就能在特定场景中使用设备。这些操作无需专门培训，任何人都可以完成。',
          },
        ],
        resources: ['WoT Profile 任务组 Wiki（含会议安排信息）', 'WoT Profile GitHub 仓库'],
      },
      'tf-scripting': {
        title: 'Scripting API',
        description:
          'WoT Scripting API 任务组负责定义一套体现 WoT Interface 的应用程序编程接口（API），使脚本能够发现 Thing、调用与 Thing 的交互，并暴露本地定义的 Thing 的交互',
        deliverables: [
          {
            name: 'WoT Scripting API',
            description:
              '脚本编程是 WoT 中的一个可选构建模块，通常用于能够运行 WoT Runtime 和脚本管理的网关、集线器或浏览器。它提供了一种便捷的方式来定义所暴露 Thing 的行为、将 WoT 支持扩展到新类型的端点、编排多个 Thing 之间的交互以及实现 WoT 应用。',
          },
        ],
        resources: [
          'Web of Things (WoT) Scripting API 工作组说明（Note）',
          'WoT Scripting API 任务组 Wiki（含会议安排信息）',
          'WoT Scripting API GitHub 仓库',
        ],
      },
      'tf-usecases': {
        title: '用例',
        description:
          'WoT 用例任务组负责收集 WoT 的用例并从中提炼需求。用例既可以包括具体的垂直行业应用，也可以包括相关的横向技术或其他横向使用模式。我们明确邀请虽非 WoT 成员、但对特定垂直应用领域、技术或使用模式感兴趣的嘉宾参与该任务组并提供意见。',
        deliverables: [
          {
            name: 'WoT Use Cases and Requirements',
            description:
              'WoT Use Cases and Requirements（用例与需求）文档包含用例的目录和分类体系，以及通过分析这些用例提炼出的一组通用需求。这些需求随后用于推动其他规范性 WoT 规范的制定。',
          },
        ],
        resources: ['WoT 用例任务组 Wiki（含会议安排信息）', 'WoT Use Cases GitHub 仓库'],
      },
      'tf-architecture': {
        title: 'Architecture',
        description: 'WoT Architecture 任务组负责 Web of Things 的抽象架构',
        deliverables: [
          {
            name: 'WoT Architecture',
            description:
              'WoT Architecture 规范描述了 W3C Web of Things 的抽象架构。它定义了所有其他 WoT 构建模块所使用的术语，并定义了一个可映射到多种具体部署场景的概念框架。',
          },
        ],
        resources: ['WoT Architecture 任务组 Wiki（含会议安排信息）', 'WoT Architecture GitHub 仓库'],
      },
      'tf-discovery': {
        title: 'Discovery',
        description:
          'WoT Discovery 任务组负责定义 WoT Thing Description 的分发机制，在保障安全和隐私的同时，便于访问 WoT Thing 和服务',
        deliverables: [
          {
            name: 'WoT Discovery',
            description:
              'WoT Discovery 规范定义了一种在本地和全局环境中获取 WoT Thing Description 的机制。它采用两阶段方式：利用现有的发现机制完成“首次接触”，再由经过认证的 Web 服务实际提供元数据，以满足安全和隐私方面的目标。WoT Thing Description 既可以从运行在 Thing 自身上的服务获取（即直接来自自描述对象），也可以从提供可搜索 WoT Thing Description 数据库的目录服务获取。',
          },
        ],
        resources: ['WoT Discovery 任务组 Wiki（含会议安排信息）', 'WoT Discovery GitHub 仓库'],
      },
      'tf-security': {
        title: 'Security',
        description:
          'WoT Security 任务组负责识别和分析 WoT 的安全与隐私考量，并提出建议，以支持采用合适的安全技术、降低安全和隐私风险',
        deliverables: [
          {
            name: 'WoT Security and Privacy Guidelines',
            description:
              'WoT Security and Privacy Guidelines（安全与隐私指南）文档定义了 W3C Web of Things 通用的安全与隐私概念和术语，梳理了利益相关方和威胁，并就缓解这些威胁的最佳实践提供了一般性指导。',
          },
        ],
        resources: ['WoT Security 任务组 Wiki（含会议安排信息）', 'WoT Security GitHub 仓库'],
      },
    },
  },
  events: {
    title: '活动',
    subtitle:
      'Web of Things（WoT）各小组在 W3C 年度技术全会（TPAC）上会面，并每年举行两次面对面会议。工作项会在 WoT IG PlugFest 上进行原型开发和测试，PlugFest 在面对面会议之前的一周或周末举行。',
    table: {
      event: '活动',
      date: '日期',
    },
    cancelled: '已取消',
  },
  communityGroups: {
    title: '社区组',
    subtitle: '以下社区组为 WoT 的各项活动提供支持',
    chair: '主席',
    chairs: '主席',
    website: '网站',
    groups: {
      wotcg: {
        title: 'Web of Things 社区组',
        description: [
          'Web of Things 社区组（CG）的目标是加速 Web 技术的普及，使其成为相关服务的基础，这些服务将物联网与对物及其使用情境的丰富描述结合起来。',
        ],
        afterListDescription: ['本组不发布任何规范。'],
      },
      wotjpcg: {
        title: 'Web of Things 日本社区组',
        description: ['Web of Things 日本社区组的使命包括：'],
        list: [
          '促进以日语围绕 Web of Things 规范及相关规范开展有针对性的讨论；',
          '收集以日语提出的关于这些规范的意见和问题；',
          '收集以日语整理的、关于这些规范所定义技术的具体用例信息；以及',
          '将本组的活动成果反馈给 Web of Things 工作组/兴趣组、W3C 会员以及 Web 社区。',
        ],
        afterListDescription: ['本组不发布任何规范。'],
      },
      webthingcg: {
        title: 'Web Thing Protocol 社区组',
        description: [
          '本组的使命是定义一种通过 Web 与联网设备通信的通用协议，以便在 Web of Things 上实现即时（ad-hoc）互操作。',
        ],
        afterListDescription: ['本组的交付成果可能包括用例、需求和规范。'],
      },
      webagents: {
        title: 'Autonomous Agents on the Web（Web 自主智能体）社区组',
        description: [
          '本社区组专注于基于 Web 的多智能体系统（MAS）的设计，以部署由人和人工智能体组成的全球性混合社区。其目标是开发一类与 Web 架构相契合的新型“超媒体多智能体系统”（hMAS），利用关联数据（Linked Data）和语义网标准，使人、设备、数字服务和知识库等异构实体之间能够以统一的方式交互。',
        ],
      },
    },
  },
  contact: {
    title: '联系我们',
    subtitle: '如有任何问题或咨询，欢迎与我们联系',
    linksTitle: '重要链接',
    items: {
      GitHub: {
        title: 'GitHub',
        description: '创建 issue，讨论与 WoT 整体相关的话题',
      },
      'W3C Website': {
        title: 'W3C 网站',
        description: '有关万维网的综合信息',
      },
      StackOverflow: {
        title: 'StackOverflow',
        description: '技术问题',
      },
      'WoT Working Group': {
        title: 'WoT 工作组',
        description: '公开邮件列表',
      },
      Discord: {
        title: 'Discord',
        description:
          '加入我们的社区，参与一般性讨论并获得帮助。该空间由 WoT 社区组管理，并非 W3C 的服务，也未获得 W3C 的官方认可。',
      },
      'Edit this Website': {
        title: '编辑本网站',
        description: '直接编辑本网站或报告问题，帮助我们改进',
      },
    },
  },
  articles: {
    title: '出版物',
    subtitle: '本页面收录有关 W3C Web of Things 的出版物。收录标准详见我们的<a0>政策文档</a0>。',
    articlesTitle: '文章与新闻稿',
    articlesNote:
      '请注意，W3C 不保证这些出版物内容的准确性。搜索其他出版物时，请加上关键词“W3C”，以便找到与我们标准化工作相关的内容。另请参见 <a0>Wikipedia</a0>。',
    researchTitle: '研究论文',
    researchNote: '所有与 WoT 相关且带有 DOI 编号的研究论文均可收录到此列表。如需添加您的论文，请<a0>创建 issue</a0>。',
    table: {
      publication: '出版物',
      title: '标题',
      authors: '作者',
      type: '类型',
      publisher: '发布方',
      date: '日期',
      link: '链接',
    },
    types: {
      Article: '文章',
      'Blog Post': '博客文章',
      News: '新闻',
      'Press Release': '新闻稿',
      'Social Media Post': '社交媒体帖子',
      'Journal Article': '期刊论文',
      'Proceedings Article': '会议论文',
    },
  },
  history: {
    title: '历史',
    subtitle: '经过各方多年的讨论和努力，Web of Things 在 W3C 确立了自己的位置',
    banner:
      'Web of Things 在 W3C 的历程始于关于如何弥合 Web 与物理世界之间鸿沟的最初讨论。此后，经过社区的多方努力、多次研讨会以及多个工作组的推进，它逐步形成了正式标准，实现了跨物联网生态系统的互操作。',
    items: [
      {
        date: '2026年4月',
        event: '兴趣组结束工作',
        description: '在标准化工作顺利转交工作组之后，Web of Things 兴趣组（Interest Group）结束运作。',
      },
      {
        date: '2020年至今',
        event: '持续发展',
        description: '工作组继续制定 WoT Profiles、WoT Discovery 等新规范，同时维护现有标准的新版本。',
      },
      {
        date: '2020年4月',
        event: '首批推荐标准发布',
        description:
          '<a0>WoT Thing Description</a0> 和 <a1>WoT Architecture</a1> 作为 W3C 推荐标准（Recommendation）发布，成为重要的里程碑。',
      },
      {
        date: '2019年6月',
        event: '第二届 WoT 研讨会',
        description: '<a0>第二届 WoT 研讨会</a0>在慕尼黑举行，庆祝第一期章程的交付成果全部完成。',
      },
      {
        date: '2016年12月',
        event: '工作组成立',
        description:
          'W3C WoT 工作组依据其第一期章程开始工作，目标是产出 Thing Description 和 Architecture 两项规范性规范，以及 Scripting API 和 Binding Templates 两项资料性规范。',
      },
      {
        date: '2015年10月',
        event: '首届 WoT PlugFest',
        description:
          '<a0>首届 WoT PlugFest 在日本札幌举行</a0>，展示了 Siemens、FOKUS、KDDI、ETRI、ACCESS 和 Fujitsu 等各方实现之间的互操作性。',
      },
      {
        date: '2015年4月',
        event: '首次面对面会议',
        description:
          '在慕尼黑举行的<a0>首次面对面会议</a0>上，成立了 Thing Description、Architecture 和 Scripting API 任务组。',
      },
      {
        date: '2014年11月',
        event: '兴趣组成立',
        description:
          '在硅谷举行的 <a0>2014 年 11 月 W3C TPAC</a0> 上，与会者讨论了 <a1>Web of Things 的下一步工作</a1>，并成立了 WoT 兴趣组（Interest Group），以梳理面向 Web 标准的用例和需求。',
      },
      {
        date: '2014年6月',
        event: '首届 WoT 研讨会',
        description:
          '在德国柏林举行的<a0>首届 W3C WoT 研讨会</a0>吸引了 100 多名与会者，引起了广泛关注。<a1>各方正式提交了立场文件和关注方向</a1>。',
      },
      {
        date: '2013年',
        event: 'WoT 社区组成立',
        description: '<a0>WoT 社区组于 2013 年成立</a0>，标志着标准化讨论的开始。',
      },
    ],
  },
};

export default zh;
