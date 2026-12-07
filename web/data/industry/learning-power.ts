import { bilingual as b, countryEcosystemsPath } from "./learning-modules";

const link = (href: string, en: string, zh: string) => ({ href, label: b(en, zh) });

export const powerSectors = [
  {
    id: "power-transmission-grid",
    illustrationAlt: b("Array cables gather power from floating turbines. An offshore substation feeds an export cable connected to the onshore grid.", "阵列电缆汇集浮式风机电力，经海上变电站和送出海缆接入陆上电网。"),
    title: b("Power Transmission & Grid", "电力输送与电网"),
    overview: b(
      "Turbines generate offshore, while most customers draw electricity from the onshore grid. The connection must carry the wind farm's output and meet the grid operator's requirements.",
      "风机在海上发电，而大多数用户从陆上电网用电。并网设施需要输送风电场的全部预期输出，并满足电网运营商的要求。",
    ),
    mechanism: b(
      "Array cables collect turbine output. Larger projects often use an offshore substation before export. Some projects connect directly to an onshore substation. The connection agreement and local rules determine who owns and operates each part.",
      "阵列电缆汇集风机输出。较大项目通常经海上变电站送出，部分项目则直接接入陆上变电站。并网协议和当地规则决定各部分的所有权和运行责任。",
    ),
    concepts: [
      [b("Electricity generation", "发电"), b("A turbine's generator converts rotor motion into electricity.", "发电机将风轮的转动转换为电能。")],
      [b("Array cables", "阵列电缆"), b("Connect turbines and gather their output.", "连接各台风机并汇集电力。")],
      [b("Offshore substation", "海上变电站"), b("Collects circuits and typically steps up voltage for export.", "汇集回路，通常升压后送出。")],
      [b("Export transmission", "送出输电"), b("Carries power to the onshore connection point.", "将电力输送至陆上并网点。")],
      [b("Grid connection and ownership", "并网与资产所有权"), b("Connection terms set technical duties. Asset ownership varies by market and project.", "并网条款明确技术责任，资产归属因市场和项目而异。")],
    ],
    participants: b("Wind farm owners, electrical contractors, grid operators and transmission asset owners.", "风电场业主、电气承包商、电网运营商和输电资产所有者。"),
    outcome: b("Electricity delivered through an agreed grid connection.", "电力通过约定的并网设施送入电网。"),
    projects: [
      { ...link("/projects/eolmed#timeline-heading", "Eolmed", "Eolmed"), note: b("The project record documents export cable installation.", "项目记录记载了送出海缆安装。") },
      { ...link("/companies/prysmian", "Prysmian", "Prysmian"), note: b("Recorded export cable supplier for Eolmed.", "Eolmed 项目的有记录送出海缆供应商。") },
    ],
    references: [
      link("/industry/uk#uk-topic-08", "UK guide · Array and export architecture", "英国指南 · 阵列与送出网络"),
      link("/industry/uk#uk-topic-09", "UK guide · What substations do", "英国指南 · 变电站的功能"),
      link("/industry/uk#uk-topic-10", "UK guide · Offshore transmission ownership", "英国指南 · 海上输电资产归属"),
      link("/industry/learn/technology#electrical-systems", "Technology & System · Electrical systems", "技术与系统 · 电气系统"),
    ],
  },
  {
    id: "electricity-market-ppa",
    illustrationAlt: b("Two paths compare electricity flowing through the grid with a generator selling power to an offtaker under a PPA or through a wholesale market.", "两条路径对比电力经电网输送，以及发电商通过购电协议或批发市场向承购方售电。"),
    title: b("Electricity Market & PPA", "电力市场与购电协议"),
    overview: b(
      "Electricity enters a shared network while buyers and generators agree commercial terms separately. A wind farm may sell through the wholesale market, through an agreement with a buyer, or through both.",
      "电力进入共享电网，买方和发电商另行约定商业条件。风电场可通过批发市场、购电协议或两者结合的方式售电。",
    ),
    mechanism: b(
      "Meters record generation. Market rules and contracts determine payments and assign responsibility when scheduled volumes differ from metered amounts. An agreement with a buyer determines commercial obligations while power flows through the shared grid.",
      "电表记录发电量。市场规则和合同决定付款方式，以及计划电量与实测电量不符时由谁承担责任。购电协议约定商业义务，电力仍通过共享电网流动。",
    ),
    concepts: [
      [b("Wholesale electricity market", "电力批发市场"), b("Where market participants buy and sell energy for delivery periods.", "市场参与方按交付时段买卖电量的场所。")],
      [b("Buyer or offtaker", "买方或承购方"), b("An organisation that buys power under agreed terms.", "按约定条件购电的机构。")],
      [b("Power purchase agreement (PPA)", "购电协议（PPA）"), b("A contract setting the terms for selling electricity to a buyer.", "规定项目向买方出售电力的条件。")],
      [b("Electricity trading", "电力交易"), b("Buying or selling energy positions ahead of delivery.", "在交付前买卖电量头寸。")],
      [b("Price exposure and imbalance", "价格风险与偏差结算"), b("Prices may move, and differences between scheduled and metered volumes are settled separately.", "电价可能波动，计划与计量电量的差异另行结算。")],
    ],
    participants: b("Generators, offtakers, suppliers, traders and market operators.", "发电商、承购方、售电商、交易商和市场运营机构。"),
    outcome: b("A defined arrangement for selling electricity and settling payments.", "形成明确的售电与结算安排。"),
    projects: [
      { ...link("/projects/hywind-tampen", "Hywind Tampen", "Hywind Tampen"), note: b("Its output serves offshore petroleum facilities, illustrating a different arrangement from sales to the public grid.", "其电力供应海上油气设施，展示了与公共电网售电不同的安排。") },
    ],
    references: [
      link("/industry/uk#uk-topic-12", "UK guide · Physical and financial flows", "英国指南 · 电力实物流与资金流"),
      link("/industry/germany#germany-topic-12", "Germany guide · Trading and imbalance", "德国指南 · 交易与偏差结算"),
      link("/industry/norway#norway-topic-12", "Norway guide · Market and offshore demand", "挪威指南 · 电力市场与海上负荷"),
      link("#revenue-support-policy", "Revenue Support & Policy", "收入支持与政策"),
    ],
  },
  {
    id: "revenue-support-policy",
    illustrationAlt: b("A two-way CfD graph shows top-up payments when the reference price is below the strike price and payback when it is above.", "双向差价合约示意图显示，参考价格低于执行价格时补足差额，高于执行价格时返还差额。"),
    title: b("Revenue Support & Policy", "收入支持与政策"),
    overview: b(
      "Some markets offer eligible projects support to reduce exposure to changing electricity prices. A power purchase agreement sets sale terms with a buyer. A support contract can settle a separate payment under scheme rules.",
      "部分市场向符合条件的项目提供支持，以降低电价波动风险。购电协议约定与买方的售电条件，支持合约则可按机制规则另行结算。",
    ),
    mechanism: b(
      "Under a two-way contract for difference, the counterparty pays the generator when the reference price is below the strike price. When the reference price is above the strike price, the generator pays back the difference for eligible output.",
      "双向差价合约下，参考价格低于执行价格时，合约对手方向发电商补足差额；参考价格高于执行价格时，发电商就符合条件的发电量返还差额。",
    ),
    concepts: [
      [b("Contract for difference (CfD)", "差价合约（CfD）"), b("A contract that settles the gap between two defined prices.", "按两个约定价格之差进行结算的合约。")],
      [b("Strike price", "执行价格"), b("The agreed benchmark in the support contract.", "支持合约约定的基准价格。")],
      [b("Reference price", "参考价格"), b("The market benchmark used for settlement.", "用于结算的市场基准价格。")],
      [b("Other support mechanisms", "其他支持机制"), b("Some markets use premiums or investment aid instead.", "部分市场采用溢价补贴或投资补助。")],
      [b("Revenue stability", "收入稳定性"), b("Support can reduce some price risk. Generation, costs and contract terms still matter for profitability.", "支持可降低部分电价风险，盈利仍取决于发电量、成本和合约条件。")],
    ],
    participants: b("Developers, generators, scheme counterparties, regulators and public authorities.", "开发商、发电商、机制合约对手方、监管机构和公共部门。"),
    outcome: b("Lower market-price exposure for eligible output where scheme terms provide it.", "在机制条款适用时，降低符合条件电量的市场电价风险。"),
    projects: [
      { ...link("/projects/green-volt#timeline-heading", "Green Volt", "Green Volt"), note: b("Its public evidence records a UK allocation-round CfD award.", "其公开证据记录了英国一轮差价合约授予结果。") },
    ],
    references: [
      link("/industry/uk#uk-topic-13", "UK guide · Two-way CfD settlement", "英国指南 · 双向差价合约结算"),
      link("/industry/china#china-topic-13", "China guide · Market sales and separate settlement", "中国指南 · 市场售电与独立结算"),
      link("/industry/norway#norway-topic-13", "Norway guide · Investment support", "挪威指南 · 投资补助"),
      link("#investment-financing", "Investment & Financing", "投资与融资"),
    ],
  },
  {
    id: "project-economics",
    illustrationAlt: b("Diagram showing how capital spending, operating costs, generation and financing inform LCOE, alongside an illustrative cost and revenue comparison.", "示意图展示资本支出、运营成本、发电量与融资如何影响平准化度电成本，并示意比较成本与收入。"),
    title: b("Project Economics", "项目经济性"),
    overview: b(
      "A floating wind farm spends money before construction and during operations. The amount of electricity it generates and the price it earns determine how much revenue is available to cover costs.",
      "浮式风电场在建设前和运营期都需要支出。发电量和实现电价决定可用于覆盖成本的收入。",
    ),
    mechanism: b(
      "Analysts compare projected sales with construction, operating and end-of-life costs, and separately assess the cost of obtaining capital. LCOE expresses lifetime cost per unit of electricity. Investors assess returns using cash flows and test what happens if costs rise or production falls.",
      "分析人员比较预期销售收入与建设、运营及退役成本，并单独评估融资成本。平准化度电成本表示单位电量的全寿命成本。投资者根据现金流评估回报，并测试成本上涨或发电减少时的结果。",
    ),
    concepts: [
      [b("Capital expenditure (CAPEX)", "资本支出（CAPEX）"), b("Upfront development and construction spending.", "开发和建设项目的前期支出。")],
      [b("Operating expenditure (OPEX)", "运营支出（OPEX）"), b("Recurring costs of running and maintaining the wind farm.", "运行和维护风电场的经常性支出。")],
      [b("Energy production", "发电量"), b("Output depends on wind conditions, equipment availability and other losses.", "发电量取决于风况、设备可利用率及其他损耗。")],
      [b("Levelised cost of electricity (LCOE)", "平准化度电成本（LCOE）"), b("Discounted lifetime costs divided by discounted lifetime generation, expressed as a cost per unit.", "折现后的全寿命成本除以折现后的全寿命发电量，表示单位电量成本。")],
      [b("Returns and risks", "回报与风险"), b("Profitability depends on actual sales income and costs, including financing terms.", "盈利取决于实际售电收入及成本，也受融资条件影响。")],
    ],
    participants: b("Developers, cost engineers, financial analysts and operators.", "开发商、造价工程师、财务分析人员和运营商。"),
    outcome: b("A view of project costs and how changes in costs or energy output affect viability.", "了解项目成本及成本或发电量变化对可行性的影响。"),
    projects: [
      { ...link("/projects/hywind-scotland#timeline-heading", "Hywind Scotland", "Hywind Scotland"), note: b("Its timeline records early operating performance, an example of evidence about energy production.", "项目时间线记录了早期运行表现，说明如何利用公开证据了解发电情况。") },
    ],
    references: [
      link("/industry/uk#uk-topic-14", "UK guide · Costs, risk and financing", "英国指南 · 成本、风险与融资"),
      link("/industry/learn/project-lifecycle#operations", "Project Lifecycle · Operations & decommissioning", "项目生命周期 · 运营与退役"),
    ],
  },
  {
    id: "investment-financing",
    illustrationAlt: b("An example project company receives equity from sponsors and debt from lenders. The diagram shows the investment decision, construction funding, equity returns and debt repayment.", "示例项目公司接受发起方的股权资金和贷款机构的债务资金。示意图展示投资决策、建设资金、股权回报和债务偿还。"),
    title: b("Investment & Financing", "投资与融资"),
    overview: b(
      "Building a wind farm requires funding before it earns revenue. Sponsors arrange capital and decide whether the expected project and its risks justify committing funds.",
      "风电场在取得收入前就需要建设资金。发起方筹集资金，并判断项目预期收益及风险是否值得投入。",
    ),
    mechanism: b(
      "Equity investors own a stake and bear ownership risk. Lenders provide funds under repayment terms and assess whether cash flow can service the debt. Some projects use sponsor funding or a mix of equity and debt. A final investment decision authorises spending to proceed.",
      "股权投资者持有项目份额并承担所有权风险。贷款机构按偿还条款提供资金，并评估现金流能否偿债。项目可由发起方出资，也可组合使用股权和债务融资。最终投资决策批准资金投入并推进项目。",
    ),
    concepts: [
      [b("Equity investors", "股权投资者"), b("Provide capital for an ownership stake and share of potential returns.", "投入资金以取得所有权份额并分享潜在回报。")],
      [b("Debt financing", "债务融资"), b("Borrowed funds repaid under agreed terms, generally with interest.", "按约定条款偿还的借款，通常需支付利息。")],
      [b("Developers and sponsors", "开发商与发起方"), b("Advance the project, arrange capital and make key investment decisions.", "推进项目、组织融资并作出关键投资决策。")],
      [b("Financial risk allocation", "财务风险分配"), b("Contracts and insurance assign specified risks to the parties involved.", "通过合同和保险分配各参与方承担的特定风险。")],
      [b("Final investment decision (FID)", "最终投资决策（FID）"), b("A formal decision to commit capital and proceed with the project.", "正式批准投入资金并推进项目的决定。")],
    ],
    participants: b("Project sponsors, investors, lenders, insurers and financial advisers.", "项目发起方、投资者、贷款机构、保险机构和财务顾问。"),
    outcome: b("A financing plan and, when approved, a formal capital commitment.", "形成融资方案，并在获批后正式承诺资金投入。"),
    projects: [
      { ...link("/projects/hywind-tampen#timeline-heading", "Hywind Tampen", "Hywind Tampen"), note: b("The project timeline records the partners’ 2019 final investment decision.", "项目时间线记录了合作伙伴在 2019 年作出的最终投资决策。") },
      { ...link("/companies/equinor", "Equinor", "Equinor"), note: b("Announced the Hywind Tampen partners’ decision.", "发布了 Hywind Tampen 合作伙伴的投资决定。") },
    ],
    references: [
      link("/industry/uk#uk-topic-14", "UK guide · Financing and FID", "英国指南 · 融资与最终投资决策"),
      link("/industry/learn/project-lifecycle#investment", "Project Lifecycle · Commercial & investment", "项目生命周期 · 商业与投资"),
      link(`${countryEcosystemsPath}#country-comparison`, "Country Ecosystems · Compare market arrangements", "国家产业生态 · 比较各国市场安排"),
    ],
  },
] as const;
