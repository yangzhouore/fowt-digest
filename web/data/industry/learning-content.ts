import { bilingual as b } from "./learning-modules";

export const systemTopics = [
  {
    title: b("Wind Turbine", "风机"),
    what: b("A rotor, generator and tower built to operate offshore.", "由转子、发电机和塔架组成，可在海上运行。"),
    purpose: b("The rotor turns in the wind and drives a generator to produce electricity.", "转子在风中旋转，驱动发电机产生电力。"),
    types: b("Geared drive · Direct drive", "齿轮传动 · 直驱"),
    roles: ["wind_turbine_oem"], projects: ["hywind-scotland", "eolmed"], topic: 5,
  },
  {
    title: b("Floating Platform", "浮式平台"),
    what: b("A buoyant structure beneath the turbine.", "位于风机下方、依靠浮力支撑的结构。"),
    purpose: b("It carries the turbine and provides stability as wind and waves move the system.", "它承载风机，并在风浪引起系统运动时保持稳定。"),
    types: b("Semi-submersible · Spar · TLP · Barge", "半潜式 · 单柱式 · 张力腿平台 · 驳船式"),
    roles: ["floating_platform_technology_provider"], projects: ["hywind-scotland", "windfloat-atlantic", "eolmed"], topic: 5,
  },
  {
    title: b("Mooring & Anchoring", "系泊与锚固"),
    what: b("Mooring lines and seabed anchors connect the floater to the seabed.", "系泊缆和海床锚将浮体与海床相连。"),
    purpose: b("They keep the platform near its intended position while allowing for motion.", "它们允许平台运动，同时将其限制在预定位置附近。"),
    types: b("Catenary · Taut · Semi-taut · Tension legs", "悬链线 · 张紧式 · 半张紧式 · 张力腿"),
    roles: ["mooring", "anchoring"], projects: ["hywind-tampen", "windfloat-atlantic"], topic: 5,
  },
  {
    title: b("Power Cables", "电力海缆"),
    what: b("Insulated cables connect turbines to the wider electricity network.", "绝缘海缆将风机接入更广泛的电力网络。"),
    purpose: b("Dynamic sections flex with a floater, while array and export circuits gather and carry the power.", "动态段随浮体运动，阵列和送出回路汇集并输送电力。"),
    types: b("Dynamic cable sections · Array circuits · Export circuits", "动态海缆段 · 阵列回路 · 送出回路"),
    roles: ["dynamic_cable", "export_cable"], projects: ["hywind-tampen", "windfloat-atlantic"], topic: 7,
  },
  {
    title: b("Electrical Systems", "电气系统"),
    what: b("Transformers, switchgear, protection and conversion equipment form the electricity system.", "变压器、开关设备、保护和变流设备组成电气系统。"),
    purpose: b("They collect, protect and condition the power for export and grid connection.", "它们汇集电力、提供保护并调整电能，以便送出和并网。"),
    types: b("AC transmission · DC transmission · Offshore or onshore substations", "交流输电 · 直流输电 · 海上或陆上变电站"),
    roles: ["grid_connection", "offshore_electrical"], projects: ["eolmed"], topic: 9,
  },
  {
    title: b("System Integration", "系统集成"),
    what: b("Integration is the design and coordination of interfaces between packages.", "系统集成是各设备包之间接口的设计和协调。"),
    purpose: b("It makes the turbine, floater, moorings and cables work together through installation and operation.", "它使风机、浮体、系泊和海缆在安装与运行期间协同工作。"),
    types: b("Coupled engineering · Port assembly · Offshore hook-up", "耦合工程 · 港口总装 · 海上连接"),
    roles: ["marine_installation"], projects: ["hywind-tampen", "hywind-scotland"], topic: 20,
  },
];

export const supplyTiers = [
  { title: b("Tier 4 — Raw Materials", "第 4 层 · 原材料"), items: b("Steel · Concrete · Copper · Polymers", "钢材 · 混凝土 · 铜 · 聚合物") },
  { title: b("Tier 3 — Components", "第 3 层 · 部件"), items: b("Bearings · Chains · Ropes · Connectors", "轴承 · 链条 · 缆绳 · 连接件") },
  { title: b("Tier 2 — Subsystems", "第 2 层 · 子系统"), items: b("Turbines · Floaters · Mooring · Cables", "风机 · 浮体 · 系泊 · 海缆") },
  { title: b("Tier 1 — Packages & Integration", "第 1 层 · 设备包与集成"), items: b("Equipment manufacturers · EPCI · Fabrication · Ports · Installation", "设备制造商 · 工程采购建造安装 · 制造 · 港口 · 安装") },
  { title: b("Project Delivery & Ownership", "项目交付与所有权"), items: b("Developers · Owners · Operators · Utilities", "开发商 · 业主 · 运营商 · 公用事业企业") },
];

export const crossCutting = [
  b("Engineering & Consultancy", "工程与咨询"), b("Certification & Assurance", "认证与保障"),
  b("Digital & Simulation", "数字化与仿真"), b("Research & Testing", "研究与测试"),
];

export const categoryLabelsZh: Record<string, string> = {
  "developers-owners-utilities": "开发商／业主／公用事业企业",
  "wind-turbine-oem": "风机整机厂",
  "floating-foundation-platform": "浮式基础／平台",
  "mooring-anchoring": "系泊与锚固",
  "dynamic-export-cable": "动态／送出海缆",
  "offshore-electrical-substation": "海上电气／变电站",
  "epci-subsea-engineering": "工程采购建造安装／水下工程",
  fabrication: "制造",
  "marine-installation-vessels": "海上安装／船舶",
  "grid-technology": "电网技术",
  "certification-assurance": "认证与保障",
  "research-public-body": "研究机构／公共机构",
  "engineering-simulation-software": "工程／仿真／软件",
};

export const lifecycleStages = [
  {
    id: "development", title: b("Development", "开发"), rows: [0, 3], topic: 4,
    what: b("Secure a site, investigate conditions and choose a feasible concept.", "取得场址权利、调查场址条件并选择可行概念。"),
    who: b("Developer, seabed authority and survey teams.", "开发商、海床权利机构和勘测团队。"),
    output: b("Site rights, survey findings and a preferred concept.", "场址权利、勘测成果和优选概念。"),
  },
  {
    id: "engineering", title: b("Engineering & Consenting", "工程与许可"), rows: [3, 6], topic: 4,
    what: b("Develop the design, seek permits and agree a grid connection route.", "深化设计、申请许可并明确并网路径。"),
    who: b("Developer, engineers, consent authorities and grid operator.", "开发商、工程师、审批机构和电网运营商。"),
    output: b("Engineering design basis, consent documents and grid terms.", "设计依据、许可文件和并网条款。"),
  },
  {
    id: "investment", title: b("Commercial & Investment", "商业与投资"), rows: [6, 10], topic: 14,
    what: b("Plan revenue, negotiate supply contracts and arrange funding for the investment decision.", "规划收入、谈判供应合同并筹措投资决策所需资金。"),
    who: b("Developer, buyers, suppliers, investors and lenders.", "开发商、购电方、供应商、投资者和贷款机构。"),
    output: b("Revenue arrangements, procurement terms, financing and an investment decision.", "收入安排、采购条款、融资和投资决定。"),
  },
  {
    id: "manufacturing", title: b("Manufacturing & Integration", "制造与集成"), rows: [10, 12], topic: 15,
    what: b("Make the equipment and assemble the turbine and floater at a port.", "制造设备，并在港口组装风机和浮体。"),
    who: b("Equipment manufacturers, fabricators, port teams and integrators.", "设备制造商、制造厂、港口团队和集成方。"),
    output: b("Inspected equipment and a unit ready for tow-out.", "通过检验的设备及可拖航的浮式机组。"),
  },
  {
    id: "installation", title: b("Installation & Commissioning", "安装与调试"), rows: [12, 14], topic: 16,
    what: b("Install or connect the offshore equipment and test the system before handover.", "安装或连接海上设备，并在移交前测试系统。"),
    who: b("Marine contractors, cable and mooring teams, and commissioning engineers.", "海工承包商、海缆与系泊团队及调试工程师。"),
    output: b("Connected systems, commissioning records and handover checks.", "完成连接的系统、调试记录和移交检查。"),
  },
  {
    id: "operations", title: b("Operations & Maintenance", "运行与维护"), rows: [14, 16], topic: 17,
    what: b("Export electricity, monitor equipment and plan inspections and repairs.", "送出电力、监测设备并安排检查与维修。"),
    who: b("Asset operator, maintenance crews and grid operator.", "资产运营商、维护团队和电网运营商。"),
    output: b("Generation, inspection, maintenance and availability records.", "发电、检查、维护和可利用率记录。"),
  },
  {
    id: "decommissioning", title: b("Decommissioning", "退役"), rows: [16, 17], topic: 17,
    what: b("Retire the plant and carry out agreed removal and site obligations.", "停止运营，并履行约定的拆除和场址义务。"),
    who: b("Owner, authorities and decommissioning contractors.", "业主、主管机构和退役承包商。"),
    output: b("Decommissioning plan and evidence of completed obligations.", "退役计划及履约证明。"),
  },
] as const;
