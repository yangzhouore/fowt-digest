export const bilingual = (en: string, zh: string) => ({ en, zh });

const seaGrant = "https://seagrant.oregonstate.edu/ocean-renewable-energy/offshore-wind-energy/infrastructure";
const oreCatapult = "https://ore.catapult.org.uk/products-services/floating-offshore-wind/celtic-sea-cluster";

export const industryModules = [
  {
    slug: "technology",
    title: bilingual("Technology & System", "技术与系统"),
    intro: bilingual("See how a turbine, a floating platform and its offshore connections work together.", "了解风机、浮式平台和海上连接系统如何协同运行。"),
    topics: [bilingual("Turbines", "风机"), bilingual("Floaters", "浮体"), bilingual("Mooring", "系泊"), bilingual("Cables", "海缆")],
    reference: { title: bilingual("Floating wind system diagram", "浮式风电系统示意图"), credit: "Oregon Sea Grant · Oregon State University", url: seaGrant },
  },
  {
    slug: "supply-chain",
    title: bilingual("Industry & Supply Chain", "产业与供应链"),
    intro: bilingual("Follow who makes the parts, combines the equipment and delivers the wind farm.", "了解谁制造部件、集成设备并交付风电场。"),
    topics: [bilingual("Materials", "材料"), bilingual("Components", "部件"), bilingual("Integration", "集成"), bilingual("Ownership", "业主")],
    reference: { title: bilingual("WindFloat Atlantic project photo", "WindFloat Atlantic 项目照片"), credit: "Principle Power · ORE Catapult", url: oreCatapult },
  },
  {
    slug: "project-lifecycle",
    title: bilingual("Project Lifecycle", "项目全生命周期"),
    intro: bilingual("Trace the decisions and work that take a project from its first concept to operation and retirement.", "了解项目从最初构想到运行和退役所需的决策与工作。"),
    topics: [bilingual("Development", "开发"), bilingual("Investment", "投资"), bilingual("Installation", "安装"), bilingual("Operations", "运行")],
    reference: { title: bilingual("Offshore wind lifecycle infographic", "海上风电生命周期图解"), credit: "ABS Group", url: "https://www.abs-group.com/Knowledge-Center/Insights/Offshore-Wind-Lifecycle-What-You-Need-to-Know/" },
  },
  {
    slug: "power-market-finance",
    title: bilingual("Power, Market & Finance", "电力、市场与融资"),
    intro: bilingual("Follow the electricity to shore and see how a project earns revenue and pays for its costs.", "追踪电力如何送上岸，并了解项目如何取得收入并承担成本。"),
    topics: [bilingual("Transmission", "输电"), bilingual("Power sales", "售电"), bilingual("Revenue support", "收入支持"), bilingual("Finance", "融资")],
    reference: { title: bilingual("Offshore array and transmission diagram", "海上风电阵列与输电示意图"), credit: "Oregon Sea Grant · Oregon State University", url: seaGrant },
  },
  {
    slug: "country-ecosystems",
    title: bilingual("Country Ecosystems", "国家产业生态"),
    intro: bilingual("Compare how the UK, Germany, Norway and China organise offshore wind development.", "比较英国、德国、挪威和中国如何组织海上风电开发。"),
    topics: [bilingual("Policy", "政策"), bilingual("Industry", "产业"), bilingual("Infrastructure", "基础设施"), bilingual("Markets", "市场")],
    reference: { title: bilingual("Hywind Tampen project photo", "Hywind Tampen 项目照片"), credit: "Ole Jørgen Bratland · Equinor", url: "https://www.equinor.com/energy/offshore-wind-in-norway" },
  },
] as const;

export const countryEcosystemsPath = "/industry/learn/country-ecosystems";
