import { bilingual as b } from "./learning-modules";

const company = (id: string, en: string, zh: string) => ({ id, role: b(en, zh) });

export const supplySectors = [
  {
    id: "components-equipment", category: "technology",
    illustrationAlt: b("Turbines, floating platforms, mooring hardware, subsea cables, electrical equipment and anchors.", "风机、浮式平台、系泊设备、海缆、电气设备与锚。"),
    title: b("Components & Equipment", "部件与设备"),
    question: b("Who supplies the main equipment?", "谁提供主要设备？"),
    activities: [
      b("Supply turbines and the floating platforms that support them.", "供应风机及支撑风机的浮式平台。"),
      b("Supply mooring lines, connectors and anchors to hold the platform in position.", "供应系泊线、连接件和锚，使平台保持在预定区域。"),
      b("Supply subsea cables and electrical equipment to collect and export power.", "供应海缆和电气设备，用于集电与送电。"),
    ],
    companies: [company("vestas", "Wind turbines", "风机"), company("principle-power", "WindFloat platform technology", "WindFloat 平台技术"), company("vicinay-marine", "Mooring chains and accessories", "系泊链及配件"), company("prysmian", "Submarine power cables", "海底电力电缆"), company("hitachi-energy", "Grid connection and power conversion equipment", "并网与电力转换设备")],
  },
  {
    id: "manufacturing-fabrication", category: "supply_chain",
    illustrationAlt: b("Steel structures, concrete fabrication yards, turbine assembly, cable factories and quality testing.", "钢结构、混凝土制造场地、风机组装、电缆工厂与质量检测。"),
    title: b("Manufacturing & Fabrication", "制造与组装"),
    question: b("Who builds and assembles the equipment?", "谁负责制造与组装？"),
    activities: [
      b("Manufacture components in factories from materials such as steel, copper and polymers.", "在工厂将钢、铜和聚合物等材料加工成部件。"),
      b("Build hull sections in fabrication yards and shipyards, then join them into a platform.", "在制造场地和船厂建造船体分段，并组装成平台。"),
      b("Assemble and inspect equipment at the quayside before tow-out.", "在拖航前完成码头设备组装和检查。"),
    ],
    companies: [company("navantia-windar", "Fabrication for Hywind Scotland and Kincardine", "Hywind Scotland 和 Kincardine 项目制造"), company("aker-solutions", "Substructures for Hywind Tampen", "Hywind Tampen 项目基础结构"), company("ferrovial", "Fabrication for DemoSATH", "DemoSATH 项目制造")],
  },
  {
    id: "engineering-services", category: "policy",
    illustrationAlt: b("Concept design, engineering analysis, certification, digital simulation and physical testing.", "概念设计、工程分析、认证、数字仿真与物理试验。"),
    title: b("Engineering & Services", "工程与技术服务"),
    question: b("Who designs, verifies and supports the system?", "谁负责设计、验证和技术支持？"),
    activities: [
      b("Design the floating system and advise on the connections between equipment packages.", "设计浮式系统，为设备包之间的连接提供咨询。"),
      b("Model loads and motions, then compare predictions with test results.", "模拟载荷和运动，并以试验结果检验预测。"),
      b("Review designs and test evidence for independent verification and certification.", "审查设计和试验证据，开展独立验证与认证。"),
    ],
    companies: [company("ramboll", "Offshore wind design and engineering consultancy", "海上风电设计与工程咨询"), company("orcina", "Offshore system simulation software", "海洋工程系统仿真软件"), company("dnv", "Technical advice, verification and certification", "技术咨询、验证与认证")],
  },
  {
    id: "installation-logistics", category: "standards",
    illustrationAlt: b("Port handling, marine transport, installation vessels, tow-out and offshore installation.", "港口装卸、海上运输、安装船、拖航与海上安装。"),
    title: b("Installation & Logistics", "安装与物流"),
    question: b("Who handles transport and offshore installation?", "谁负责运输与海上施工？"),
    activities: [
      b("Coordinate port space, lifting equipment and vessel availability.", "协调港口场地、起重设备和船舶档期。"),
      b("Transport components and tow assembled floating units to the site.", "运输部件，并将组装完成的浮式机组拖航至场址。"),
      b("Install anchors and moorings, connect the platform and lay subsea cables.", "安装锚和系泊系统，连接平台并敷设海缆。"),
    ],
    companies: [company("boskalis", "Marine transport and offshore installation", "海上运输与安装"), company("deme", "Foundation and cable installation", "基础安装与海缆敷设"), company("subsea7-seaway7", "Offshore engineering and installation services", "海上工程与安装服务")],
  },
  {
    id: "development-operations", category: "project",
    illustrationAlt: b("Site selection and permits, project development, investment decisions, wind farm operations and maintenance.", "选址与许可、项目开发、投资决策、风电场运营与维护。"),
    title: b("Development & Operations", "开发与运营"),
    question: b("Who develops, invests in and operates the project?", "谁负责开发、投资和运营？"),
    activities: [
      b("Develop the site, secure permits and arrange the grid connection.", "开发场址、取得许可并落实并网安排。"),
      b("Arrange investment, ownership and contracts for project delivery.", "落实投资、所有权安排和项目交付合同。"),
      b("Operate the wind farm and plan inspections, maintenance and repairs.", "运营风电场，并安排巡检、维护与维修。"),
    ],
    companies: [company("ocean-winds", "Developer active in WindFloat Atlantic and EFGL", "参与 WindFloat Atlantic 和 EFGL 的开发商"), company("cip", "Infrastructure investment and project development", "基础设施投资与项目开发"), company("equinor", "Developer and operator of Hywind projects", "Hywind 项目开发商与运营商")],
  },
];
