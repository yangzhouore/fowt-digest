import { bilingual as b } from "./learning-modules";

const activity = (title: ReturnType<typeof b>, description: ReturnType<typeof b>) => ({ title, description });
const example = (href: string, label: ReturnType<typeof b>, description: ReturnType<typeof b>) => ({ href, label, description });
const reference = (href: string, label: ReturnType<typeof b>) => ({ href, label });

export const lifecycleSectors = [
  {
    id: "development",
    illustration: {
      file: "project-lifecycle-development-and-consenting",
      width: 1672,
      height: 941,
      alt: b("Site selection, wind assessment, seabed surveys, environmental assessment and permitting lead to site rights, survey data and approvals.", "示意图涵盖选址、风资源评估、海床调查、环境评估及许可，主要成果包括场址权利、调查数据和审批。"),
    },
    title: b("Development & Consenting", "开发与许可"),
    overview: b(
      "The developer checks whether a site can support a wind farm and how the project could connect to the grid. Survey results help refine the layout and explain potential effects to communities and authorities. Seabed rights and permission to build are separate decisions.",
      "开发商评估场址是否适合建设风电场，并研究可行的并网方式。调查结果用于优化布局，也帮助向社区和主管机构说明潜在影响。海床使用权与建设许可需要分别取得。",
    ),
    activities: [
      activity(b("Site selection", "场址选择"), b("Compare wind, water depth, other sea users and possible cable routes.", "比较风况、水深、其他海域使用情况及可能的海缆路由。")),
      activity(b("Wind resource assessment", "风资源评估"), b("Estimate the site's winds and how much electricity the turbines could produce.", "评估场址风况并估算风机的潜在发电量。")),
      activity(b("Metocean & seabed surveys", "海洋气象与海床调查"), b("Measure waves and currents and investigate seabed conditions for anchors and cables.", "测量波浪和海流，并调查锚固及敷缆所需的海床条件。")),
      activity(b("Environmental assessment", "环境影响评估"), b("Assess potential effects and propose ways to reduce them.", "评估潜在影响并提出减缓措施。")),
      activity(b("Leasing, permits & consents", "租赁、许可与审批"), b("Secure seabed rights and apply for the required approvals.", "取得海床使用权，并申请所需许可。")),
    ],
    participants: b("Developers, survey and environmental teams, seabed authorities, consenting bodies and grid operators.", "开发商、勘测与环境团队、海床权利机构、审批机构及电网运营商。"),
    deliverables: b("Site rights, survey data, environmental assessments and relevant approvals, with the grid connection route and dependencies understood.", "场址权利、调查数据、环境影响评估和相关许可，并明确并网路径与依赖条件。"),
    rows: [0, 1, 4, 5],
    examples: [
      example("/companies/flotation-energy", b("Flotation Energy", "Flotation Energy"), b("Joint developer of Green Volt.", "Green Volt 的联合开发商。")),
      example("/projects/green-volt#timeline-heading", b("Green Volt", "Green Volt"), b("The project record includes Scottish offshore consent and a nearshore survey milestone.", "项目记录包括苏格兰海上许可和近岸调查里程碑。")),
    ],
    references: [
      reference("/industry/uk#uk-topic-04", b("UK guide · Seabed rights and permissions", "英国指南 · 海床权利与许可")),
      reference("/industry/germany#germany-topic-04", b("Germany guide · Site awards and approvals", "德国指南 · 场址分配与审批")),
    ],
  },
  {
    id: "investment",
    illustration: {
      file: "project-lifecycle-commercial-and-investment",
      width: 1672,
      height: 941,
      alt: b("Business case, revenue strategy, contracting and financing inform the final investment decision.", "示意图展示商业论证、收入策略、采购合同和项目融资如何支持最终投资决策。"),
    },
    title: b("Commercial & Investment", "商业与投资"),
    overview: b(
      "The project team brings together expected revenue, delivery costs and risks to decide whether the project can be funded. The investment decision commits capital when sponsors judge that the project and its outstanding conditions are manageable.",
      "项目团队汇总预期收入、交付成本与风险，判断项目能否获得资金支持。发起方在确认项目及尚未解决的条件可控后作出投资决定，承诺投入资本。",
    ),
    activities: [
      activity(b("Business case", "商业论证"), b("Compare expected income, costs and delivery risks, including less favourable outcomes.", "比较预期收入、成本与交付风险，并考虑不利情景。")),
      activity(b("Revenue strategy", "收入策略"), b("Determine how electricity will be sold and assess any available revenue support.", "确定售电方式并评估可能适用的收入支持。")),
      activity(b("Procurement & contracts", "采购与合同"), b("Agree package scope, price, schedule and responsibility for delivery risks.", "商定各设备包或服务包的范围、价格、进度及风险责任。")),
      activity(b("Project financing", "项目融资"), b("Arrange funding with sponsors and, where used, lenders.", "与发起方及参与融资的贷款机构落实资金。")),
      activity(b("Final investment decision (FID)", "最终投资决策（FID）"), b("Seek formal authorisation to commit investment.", "取得正式批准，承诺投入项目资金。")),
    ],
    participants: b("Developers, power buyers, suppliers, investors, lenders and their advisers.", "开发商、购电方、供应商、投资者、贷款机构及其顾问。"),
    deliverables: b("Commercial agreements, financing arrangements and a documented investment decision, with remaining conditions tracked.", "商业协议、融资安排及有记录的投资决策，并持续跟踪尚未满足的条件。"),
    rows: [6, 7, 8, 9],
    examples: [
      example("/companies/equinor", b("Equinor", "Equinor"), b("Announced the Hywind Tampen partners’ investment decision.", "发布了 Hywind Tampen 合作伙伴的投资决定。")),
      example("/projects/hywind-tampen#timeline-heading", b("Hywind Tampen", "Hywind Tampen"), b("The project timeline records the partners’ 2019 final investment decision.", "项目时间线记录了合作伙伴在 2019 年作出的最终投资决策。")),
    ],
    references: [
      reference("/industry/uk#uk-topic-14", b("UK guide · Financing and FID", "英国指南 · 融资与最终投资决策")),
      reference("/industry/learn/power-market-finance", b("Power, Market & Finance", "电力、市场与融资")),
    ],
  },
  {
    id: "manufacturing",
    illustration: {
      file: "project-lifecycle-engineering-and-manufacturing",
      width: 1672,
      height: 941,
      alt: b("Concept selection, engineering, procurement and fabrication produce approved designs, manufactured equipment and compliance records.", "示意图涵盖概念选择、工程设计、采购和制造，成果包括获批设计、制成设备及合规记录。"),
    },
    title: b("Engineering & Manufacturing", "工程与制造"),
    overview: b(
      "Engineers turn a preferred concept into designs that suppliers can build and inspect. They coordinate the connections between the turbine, floating platform, moorings and electrical systems so the equipment can be assembled and delivered together.",
      "工程团队将优选概念深化为供应商可以制造和检验的设计。他们协调风机、浮体、系泊和电气系统之间的接口，使设备能够顺利组装和交付。",
    ),
    activities: [
      activity(b("Concept selection", "概念选型"), b("Compare system options against site conditions, port constraints and overall cost.", "按场址条件、港口限制和总体成本比较系统方案。")),
      activity(b("Front-end engineering design (FEED)", "前端工程设计（FEED）"), b("Define interfaces, design scope and the basis for supplier bids.", "明确接口、设计范围及供应商投标依据。")),
      activity(b("Detailed engineering", "详细设计"), b("Complete drawings and specifications for manufacturing and verification.", "完成用于制造和验证的图纸与技术规范。")),
      activity(b("Procurement", "采购"), b("Order qualified equipment and agree how suppliers demonstrate compliance.", "订购符合要求的设备并约定供应商如何证明符合规范。")),
      activity(b("Fabrication & assembly", "制造与组装"), b("Build equipment, assemble components and perform factory checks.", "制造设备、组装部件并完成出厂检验。")),
    ],
    participants: b("Engineers, equipment manufacturers, fabricators and independent assurance teams.", "工程师、设备制造商、制造厂及独立验证团队。"),
    deliverables: b("Approved engineering packages, manufactured equipment and records showing that components meet their requirements.", "经批准的工程设计包、制造完成的设备，以及证明部件符合要求的记录。"),
    rows: [2, 3, 10],
    examples: [
      example("/companies/worley", b("Worley", "Worley"), b("Awarded FEED for Green Volt’s onshore substation.", "获授 Green Volt 陆上变电站的前端工程设计合同。")),
      example("/projects/green-volt#timeline-heading", b("Green Volt", "Green Volt"), b("Its timeline records the onshore substation FEED award.", "项目时间线记录了陆上变电站的前端工程设计授标。")),
      example("/companies/aker-solutions", b("Aker Solutions", "Aker Solutions"), b("The project record credits Kvaerner / Aker Solutions with the concrete substructure package for Hywind Tampen.", "Hywind Tampen 项目将混凝土基础结构包的工作记录在 Kvaerner／Aker Solutions 名下。")),
    ],
    references: [
      reference("/industry/norway#norway-topic-15", b("Norway guide · Fabrication and port integration", "挪威指南 · 制造与港口集成")),
      reference("/industry/learn/technology", b("Technology & System", "技术与系统")),
    ],
  },
  {
    id: "installation",
    illustration: {
      file: "project-lifecycle-installation-and-commissioning",
      width: 1672,
      height: 941,
      alt: b("Port integration, mooring and cable installation, tow-out, hook-up and testing prepare the floating units for handover.", "示意图涵盖港口集成、系泊和海缆安装、拖航、连接及调试，最终完成机组移交检查。"),
    },
    title: b("Installation & Commissioning", "安装与调试"),
    overview: b(
      "Teams assemble and check the floating units at port while marine contractors prepare the offshore site. After tow-out and connection, commissioning tests show whether the equipment can be energised safely and handed over for operation.",
      "团队在港口组装并检查浮式机组，海工承包商同时准备海上场址。机组拖航就位并连接后，通过调试验证设备是否可以安全送电和移交运营。",
    ),
    activities: [
      activity(b("Port integration", "港口集成"), b("Assemble the turbine and platform and check the unit is ready for tow-out.", "组装风机和浮体并检查机组是否具备拖航条件。")),
      activity(b("Mooring & anchor installation", "系泊与锚固安装"), b("Install seabed anchors and prepare the mooring lines for connection.", "安装海床锚并准备连接系泊线。")),
      activity(b("Tow-out & hook-up", "拖航与连接"), b("Tow the floating unit to site within a suitable weather window and connect its moorings.", "在适合的天气窗口将浮式机组拖至场址并连接系泊。")),
      activity(b("Subsea cable installation", "海缆安装"), b("Lay, connect and inspect the cables that carry electricity.", "敷设、连接并检查输电海缆。")),
      activity(b("Testing & commissioning", "测试与调试"), b("Check equipment, protection and communications before energisation.", "送电前检查设备、保护及通信功能。")),
    ],
    participants: b("Port teams, marine and cable contractors, commissioning engineers and the network operator.", "港口团队、海工及海缆承包商、调试工程师和电网运营商。"),
    deliverables: b("Installed floating turbines, connected electrical systems, test records and handover checks.", "完成安装的浮式风机、已连接的电气系统、调试记录及移交检查记录。"),
    rows: [11, 12, 13],
    examples: [
      example("/companies/bourbon-subsea-services", b("Bourbon Subsea Services", "Bourbon Subsea Services"), b("Its recorded WindFloat Atlantic work included mooring installation, tow-out and offshore connection.", "其在 WindFloat Atlantic 的有记录工作包括系泊安装、拖航及海上连接。")),
      example("/projects/windfloat-atlantic", b("WindFloat Atlantic", "WindFloat Atlantic"), b("Project evidence records the marine installation and subsea cable scopes.", "项目证据记录了海上安装和海缆的工作范围。")),
    ],
    references: [
      reference("/industry/uk#uk-topic-16", b("UK guide · Parallel offshore work", "英国指南 · 并行海上作业")),
      reference("/industry/china#china-topic-15", b("China guide · Port assembly examples", "中国指南 · 港口组装案例")),
      reference("/industry/learn/supply-chain#installation-logistics", b("Supply Chain · Installation & Logistics", "产业与供应链 · 安装与物流")),
    ],
  },
  {
    id: "operations",
    illustration: {
      file: "project-lifecycle-operations-and-decommissioning",
      width: 1672,
      height: 941,
      alt: b("Condition monitoring, maintenance, repairs and asset management support operation through to decommissioning, recycling and site restoration.", "示意图涵盖状态监测、维护、维修及资产管理，并延伸至退役、回收与场址恢复。"),
    },
    title: b("Operations & Decommissioning", "运营与退役"),
    overview: b(
      "Once in service, the wind farm exports electricity while the operator keeps the turbines and offshore systems safe and available. End-of-life planning begins during development and guides eventual removal, recycling and any site obligations.",
      "投运后，风电场向外送电，运营商持续保障风机和海上系统的安全及可用性。退役规划从开发阶段开始，为最终拆除、回收以及场址义务的履行提供依据。",
    ),
    activities: [
      activity(b("Condition monitoring", "状态监测"), b("Track turbine performance and equipment signals to detect emerging problems.", "跟踪风机性能及设备信号，及早发现问题。")),
      activity(b("Inspection & maintenance", "检查与维护"), b("Inspect and maintain the turbine, platform, moorings and cables.", "检查和维护风机、浮体、系泊及海缆。")),
      activity(b("Repairs & replacement", "维修与更换"), b("Plan repairs offshore or return equipment to port when appropriate.", "安排海上维修，或在适合时将设备拖回港口处理。")),
      activity(b("Asset management", "资产管理"), b("Track energy generation, downtime, work records and operating costs.", "跟踪发电量、停机时间、作业记录和运营成本。")),
      activity(b("Decommissioning & recycling", "退役与回收"), b("Plan for the required removal, material recovery and site restoration.", "规划所需拆除、材料回收及场址恢复工作。")),
    ],
    participants: b("Owners, operators, maintenance teams, marine contractors and relevant authorities.", "业主、运营商、维护团队、海工承包商及有关主管机构。"),
    deliverables: b("Operating assets, inspection and maintenance records, and plans for removal or restoration at end of life.", "在运资产、检查与维护记录，以及寿命结束后的拆除或恢复计划。"),
    rows: [14, 15, 16],
    examples: [
      example("/companies/equinor", b("Equinor", "Equinor"), b("Recorded operator of Hywind Scotland.", "Hywind Scotland 的有记录运营商。")),
      example("/projects/hywind-scotland#timeline-heading", b("Hywind Scotland", "Hywind Scotland"), b("The project timeline records first power in 2017.", "项目时间线记录了 2017 年的首次发电。")),
    ],
    references: [
      reference("/industry/uk#uk-topic-17", b("UK guide · Operations, maintenance and end of life", "英国指南 · 运营、维护与退役")),
    ],
  },
] as const;
