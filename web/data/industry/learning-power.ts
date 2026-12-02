import { bilingual as b } from "./learning-modules";

export const powerFlows = [
  {
    title: b("Physical electricity flow", "电力的物理流向"),
    steps: [b("Turbines", "风机"), b("Array cables", "阵列电缆"), b("Offshore substation", "海上变电站"), b("Export system", "送出系统"), b("Onshore grid", "陆上电网")],
    note: b("A typical route for a large array. Some projects connect directly to an onshore substation.", "这是大型阵列的典型路径。部分项目直接接入陆上变电站。"),
  },
  {
    title: b("Commercial relationships", "商业关系"),
    steps: [b("Developers / owners", "开发商／业主"), b("Buyers / market", "购电方／市场"), b("Project revenue", "项目收入"), b("Investors / lenders", "投资者／贷款机构")],
    note: b("The project sells electricity. Revenue pays operating costs and can support debt service and investor returns.", "项目通过售电取得收入，用于支付运营成本，并可用于偿债和向投资者分配回报。"),
  },
];

export const powerTopics = [
  { title: b("Electricity Transmission", "电力输送"), text: b("Array cables gather turbine output. The export system carries power to the grid after any required voltage transformation or conversion.", "阵列电缆汇集风机输出。电力经所需的变压或变流处理后，由送出系统输往电网。"), topic: 8 },
  { title: b("Grid & Ownership", "电网与资产所有权"), text: b("Generation, offshore transmission and the onshore grid can have different owners. The connection agreement and local framework define the boundaries.", "发电、海上输电和陆上电网资产可由不同主体持有。并网协议和当地制度规定其边界。"), topic: 10 },
  { title: b("Electricity Market", "电力市场"), text: b("A project may sell power through a market, a contract with a buyer, or a combination. Prices and settlement depend on the arrangement.", "项目可通过市场、购电合同或两者结合售电。价格和结算方式取决于具体安排。"), topic: 12 },
  { title: b("Revenue Support", "收入支持"), text: b("Where available, a support mechanism can reduce exposure to price changes. Its design and eligibility depend on the jurisdiction.", "在设有支持机制的地区，项目可借此减少电价波动风险。机制设计和资格条件因辖区而异。"), topic: 13 },
  { title: b("Project Economics", "项目经济性"), text: b("Expected generation and revenue must justify construction, operation and end-of-life costs over the life of the project.", "在项目全生命周期内，预期发电量和收入需能够支撑建设、运营和退役成本。"), topic: 14 },
  { title: b("Finance & Investment", "融资与投资"), text: b("Owners assess risk, arrange capital and decide whether to commit to construction. Equity and debt can share the funding burden.", "业主评估风险、筹集资金并决定是否承诺建设。股权资金和债务资金可以共同承担融资需求。"), topic: 14 },
];

export const powerGlossary = [
  { term: "PPA", text: b("Power purchase agreement. A contract setting the terms for selling electricity to a buyer.", "购电协议，规定项目向买方出售电力的条件。") },
  { term: "CfD", text: b("Contract for difference. A payment mechanism linked to the difference between an agreed price and a reference price.", "差价合约，按约定价格与参考价格之差进行结算的机制。") },
  { term: "CAPEX", text: b("Capital expenditure. Upfront investment in developing and building the project.", "资本支出，指开发和建设项目的前期投资。") },
  { term: "OPEX", text: b("Operating expenditure. The costs of running and maintaining the project.", "运营支出，指运行和维护项目的费用。") },
  { term: "LCOE", text: b("Levelised cost of electricity. Discounted lifetime costs divided by discounted lifetime electricity generation.", "平准化度电成本，即折现后的全寿命成本除以折现后的全寿命发电量。") },
  { term: "Equity", text: b("Money invested for an ownership stake and a share of the project's risk and returns.", "投资者为取得所有权份额而投入的资金，并承担相应风险、分享回报。") },
  { term: "Debt", text: b("Borrowed money repaid under agreed terms, generally with interest.", "按约定条款偿还的借款，通常需要支付利息。") },
  { term: "FID", text: b("Final investment decision. The owners' decision to commit capital and proceed with the project.", "最终投资决策，指业主决定投入资金并推进项目。") },
];
