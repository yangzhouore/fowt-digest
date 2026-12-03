import { bilingual as b } from "./learning-modules";

type Copy = ReturnType<typeof b>;
const term = (title: Copy, text: Copy) => ({ title, text });

export const technologyChapters = [
  {
    id: "wind-turbine",
    illustration: {
      file: "wind-turbine-components", width: 1536, height: 1024,
      alt: b("Cutaway showing the blade, rotor hub, nacelle with drivetrain and generator, control system, and tower.", "风机剖面图，标注叶片、转子轮毂、内含传动系统与发电机的机舱、控制系统和塔架。"),
    },
    title: b("Wind Turbine", "风机"),
    intro: b("The rotor turns in the wind and drives a generator to produce electricity.", "转子在风中旋转，驱动发电机产生电力。"),
    roles: ["wind_turbine_oem"], projects: ["hywind-scotland", "eolmed"], topic: 5,
    how: b(
      "Wind turns the blades, and the drivetrain transfers that rotation to a generator. The controller adjusts blade pitch and generator torque as the wind changes. On a floater, it also has to account for platform motion.",
      "风使叶片旋转，传动系统将转动传递给发电机。控制系统随风况变化调整叶片桨距和发电机扭矩。在浮式平台上，控制还须考虑平台运动。",
    ),
    components: [
      term(b("Rotor", "转子"), b("The blades and hub convert wind energy into rotation.", "叶片和轮毂把风能转换为转动。")),
      term(b("Geared drivetrain", "齿轮传动系统"), b("A gearbox increases the speed delivered to the generator.", "齿轮箱提高传递给发电机的转速。")),
      term(b("Direct drive", "直驱系统"), b("The rotor drives a low-speed generator without a gearbox.", "转子直接驱动低速发电机，无需齿轮箱。")),
      term(b("Nacelle and tower", "机舱与塔架"), b("The nacelle houses machinery, and the tower transfers loads down to the floater.", "机舱容纳机械设备，塔架向下把载荷传递至浮体。")),
    ],
    considerations: [
      term(b("Rotor loads", "转子载荷"), b("Uneven or changing winds vary the forces on the blades and hub as they rotate.", "风速分布不均或随时间变化时，旋转中的叶片和轮毂所受的力也会变化。")),
      term(b("Drivetrain", "传动系统"), b("The drivetrain transfers torque to the generator and must handle changes in speed and load.", "传动系统将转矩传给发电机，并需要适应转速和载荷的变化。")),
      term(b("Tower dynamics", "塔架动力响应"), b("How the tower bends and vibrates as wind, machinery and platform motion act on it.", "塔架在风、机械运转及平台运动共同作用下的弯曲与振动。")),
      term(b("Control", "控制"), b("The controller adjusts blade pitch and generator torque to regulate power and manage loads.", "控制器调整叶片桨距和发电机转矩，以调节功率和控制载荷。")),
      term(b("Platform motion", "平台运动"), b("As the floater tilts and moves, the rotor sees a different airflow, which changes turbine loads.", "浮体倾斜和运动会改变转子感受到的气流，从而改变风机载荷。")),
      term(b("Blade pitch", "叶片桨距"), b("The angle of a blade around its long axis, adjusted to control power and loads.", "叶片绕自身长轴的角度，可调节功率和载荷。")),
    ],
    visual: {
      label: b("See the floating turbine illustration", "查看浮式风机示意图"),
      publisher: "FOWT Digest", source: "https://www.rwe.com/en/our-energy/discover-renewables/floating-offshore-wind/floating-wind-education/", view: "#turbine-overview-heading",
    },
  },
  {
    id: "floating-platform",
    illustration: {
      file: "floating-platform-types", width: 1448, height: 1086,
      alt: b("Four floating foundations shown side by side: semi-submersible, spar, tension-leg platform, and barge.", "并排展示四种浮式基础：半潜式平台、立柱式平台、张力腿平台和驳船式平台。"),
    },
    title: b("Floating Platform", "浮式平台"),
    intro: b("It carries the turbine and provides stability as wind and waves move the system.", "它承载风机，并在风浪引起系统运动时保持稳定。"),
    roles: ["floating_platform_technology_provider"], projects: ["hywind-scotland", "windfloat-atlantic", "eolmed"], topic: 5,
    how: b(
      "The hull displaces water, creating buoyancy that supports the turbine and platform. Hull shape, ballast and, for tension-leg designs, tendon tension affect how the platform responds to wind and waves. Draft also affects where it can be assembled and towed.",
      "浮体排开海水，产生支撑风机和平台的浮力。浮体外形、压载，以及张力腿设计中的张力共同影响平台在风浪中的响应。吃水深度也影响平台的组装和拖航条件。",
    ),
    components: [
      term(b("Semi-submersible", "半潜式平台"), b("Widely spaced buoyant columns and connecting pontoons provide stability, often with a draft suitable for port assembly.", "分布较宽的浮力立柱与连接浮筒提供稳定性，吃水通常适合在港口组装。")),
      term(b("Spar", "单柱式平台"), b("A deep cylindrical hull uses ballast low in the structure to help it stay upright.", "深吃水的圆柱形浮体利用低位压载帮助保持直立。")),
      term(b("Tension-leg platform (TLP)", "张力腿平台（TLP）"), b("Tensioned tendons attach a buoyant hull to the seabed and restrain vertical motion.", "张紧的张力腿将浮体连接到海床，并限制垂向运动。")),
      term(b("Barge", "驳船式平台"), b("A broad, shallow-draft hull uses its wide waterplane for stability.", "宽而吃水浅的浮体利用较宽的水线面保持稳定。")),
    ],
    considerations: [
      term(b("Buoyancy", "浮力"), b("Water displaced by the hull pushes it upward, helping support the platform and turbine.", "浮体排开的海水产生向上的浮力，帮助支撑平台和风机。")),
      term(b("Stability", "稳定性"), b("Hull shape and ballast help the platform return toward its upright position after a tilt.", "浮体外形和压载有助于平台在倾斜后回正。")),
      term(b("Platform motions", "平台运动"), b("Wind and waves make the platform rise, shift and rotate, affecting the turbine, moorings and cable.", "风浪使平台升沉、平移和转动，进而影响风机、系泊和海缆。")),
      term(b("Structural loads", "结构载荷"), b("The hull and its connections carry forces from the turbine, waves and mooring lines.", "浮体及其连接部位承受来自风机、波浪和系泊线的作用力。")),
      term(b("Draft", "吃水"), b("The depth of the hull below the waterline.", "浮体在水线以下的深度。")),
      term(b("Fabrication", "制造"), b("The hull design affects how its sections can be built, moved and assembled at port.", "浮体设计影响各分段如何制造、搬运和在港口组装。")),
      term(b("Ballast", "压载"), b("Weight placed in the hull to adjust its draft, balance or stability.", "置于浮体内、用于调整吃水、平衡或稳定性的重量。")),
    ],
    visual: {
      label: b("Four floating foundation concepts compared", "四种浮式基础概念对比"),
      publisher: "Sumitomo Corporation", source: "https://www.sumitomocorp.com/en/jp/enrich/contents/0096", view: "https://www.sumitomocorp.com/jp/-/media/Images/hq/Enriching/0096/Float_EN.jpg?h=826&iar=0&w=1090",
    },
  },
  {
    id: "mooring-anchoring",
    illustration: {
      file: "mooring-and-anchoring-components", width: 1448, height: 1086,
      alt: b("A mooring line runs from a floating platform through connection hardware to an anchor on the seabed.", "系泊线从浮式平台经连接件延伸至海床锚。"),
    },
    title: b("Mooring & Anchoring", "系泊与锚固"),
    intro: b("They keep the platform near its intended position while allowing for motion.", "它们允许平台运动，同时将其限制在预定位置附近。"),
    roles: ["mooring", "anchoring"], projects: ["hywind-tampen", "windfloat-atlantic"], topic: 5,
    how: b(
      "Mooring lines connect the platform to anchors that resist loads in the seabed. The lines limit drift while allowing the motion the platform is designed for. Line geometry and anchor selection depend on water depth, loads and soil conditions.",
      "系泊线连接平台和锚，锚通过海床抵抗载荷。系泊线限制漂移，同时允许平台在设计范围内运动。线形和锚型取决于水深、载荷和海床土质。",
    ),
    components: [
      term(b("Catenary", "悬链线系泊"), b("A hanging line uses its weight, with part of it often resting on the seabed.", "下垂的系泊线依靠自重发挥作用，部分线段通常铺在海床上。")),
      term(b("Taut and semi-taut", "张紧式与半张紧式系泊"), b("Pre-tensioned lines reduce the seabed footprint compared with a typical catenary layout.", "预张紧的系泊线通常比悬链线布置占用更少的海床空间。")),
      term(b("Tension legs", "张力腿"), b("Near-vertical tendons resist uplift from a buoyant tension-leg platform.", "近乎垂直的张力腿抵抗张力腿平台的向上浮力。")),
      term(b("Anchors and connectors", "锚与连接件"), b("Anchors transfer loads to the soil, and connectors join line sections and attachment points.", "锚把载荷传给土体，连接件连接各段系泊线和连接点。")),
    ],
    considerations: [
      term(b("Station keeping", "定位"), b("Keeping a floating unit within its intended operating area.", "使浮式机组保持在预定运行范围内。")),
      term(b("Line tension", "系泊线张力"), b("The pull on each mooring line changes as the platform moves under wind, waves and current.", "平台在风、浪和海流作用下运动时，各根系泊线的张力随之变化。")),
      term(b("Anchor capacity", "锚固承载力"), b("An anchor and the soil around it must resist the pull transferred by the mooring line.", "锚及其周围土体须抵抗系泊线传来的拉力。")),
      term(b("Fatigue", "疲劳"), b("Damage that can build up when a part is loaded and unloaded repeatedly.", "部件在反复加载和卸载时可能累积的损伤。")),
      term(b("Seabed conditions", "海床条件"), b("Soil type and strength affect which anchors can be installed and how well they hold.", "土质和土体强度影响可安装的锚型及其持力能力。")),
    ],
    visual: {
      label: b("Mooring system components and their connections", "系泊系统部件及其连接方式"),
      publisher: "DNV", source: "https://www.dnv.com/energy/services/laboratories-test-facilities/article/cross-learning-between-oil-gas-and-floating-offshore-wind-optimizing-mooring-design-to-cut-cost-and-weight/", view: "https://www.dnv.com/siteassets/images/lab-article--out-of-plane-bending-opb---schematic-mooring-system-components-description---w1288xh511pxl.jpg",
    },
  },
  {
    id: "power-cables",
    illustration: {
      file: "power-cable-configurations", width: 1448, height: 1086,
      alt: b("Three floating turbines connected by array cables, with labels for a flexible dynamic section and an export cable.", "三台浮式风机通过阵列海缆相连，图中标注可随平台运动的动态段和送出海缆。"),
    },
    title: b("Power Cables", "电力海缆"),
    intro: b("Dynamic sections flex with a floater, while array and export circuits gather and carry the power.", "动态段随浮体运动，阵列和送出回路汇集并输送电力。"),
    roles: ["dynamic_cable", "export_cable"], projects: ["hywind-tampen", "windfloat-atlantic"], topic: 7,
    how: b(
      "Dynamic sections are designed for repeated flexing as the floater moves, while static sections typically lie on or under the seabed. Array circuits collect turbine power, and export circuits carry it toward shore. Hang-offs and bend protection manage loads where a cable leaves the floater.",
      "动态段可承受浮体运动引起的反复弯曲，静态段通常铺设在海床上或埋入海床。阵列回路汇集风机电力，送出回路将其输往岸上。悬挂装置和弯曲保护装置控制海缆离开浮体处的载荷。",
    ),
    components: [
      term(b("Dynamic cable section", "动态海缆段"), b("A suspended section accommodates motion, sometimes with buoyancy modules forming a lazy-wave shape.", "悬垂的线段可适应运动，有时使用浮力模块形成懒波形。")),
      term(b("Static seabed section", "海床静态段"), b("A supported or buried section carries power without the same repeated movement as a suspended cable.", "由海床支撑或埋入海床的线段负责输电，运动程度通常低于悬垂段。")),
      term(b("Array circuit", "阵列回路"), b("It gathers the output of one or more turbines for onward transmission.", "汇集一台或多台风机的输出，供后续输送。")),
      term(b("Export circuit", "送出回路"), b("It transfers collected power toward the onshore grid connection.", "将汇集的电力输往陆上并网点。")),
    ],
    considerations: [
      term(b("Dynamic motion", "动态运动"), b("Platform motion changes the shape and tension of the suspended cable section.", "平台运动会改变海缆悬垂段的形状和张力。")),
      term(b("Bend radius", "弯曲半径"), b("A measure of the tightness of a bend. A smaller radius means sharper bending.", "衡量弯曲程度的指标。半径越小，弯曲越急。")),
      term(b("Fatigue", "疲劳"), b("Repeated bending and tension changes can damage cable layers over time.", "反复弯曲和张力变化可能使海缆各结构层逐渐受损。")),
      term(b("Cable configuration", "海缆构型"), b("The suspended cable shape and any buoyancy modules help manage tension and bending as the platform moves.", "悬垂海缆的线形及所用浮力模块有助于控制平台运动引起的张力和弯曲。")),
      term(b("Touchdown", "触地点"), b("The area where a suspended cable meets the seabed and may move as the platform moves.", "悬垂海缆接触海床的位置，可能随平台运动而移动。")),
    ],
    visual: {
      label: b("Dynamic cables in TEPCO’s technology development project", "TEPCO 技术开发项目中的动态海缆"),
      publisher: "TEPCO Renewable Power", source: "https://www.tepco.co.jp/en/rp/ourbusiness/wind/effective_cost_pj/index-e.html", view: "https://www.tepco.co.jp/en/rp/ourbusiness/wind/effective_cost_pj/index-e.html",
      note: b("The TEPCO reference shows one project design.", "TEPCO 参考资料展示的是一个项目的具体设计。"),
    },
  },
  {
    id: "electrical-systems",
    illustration: {
      file: "offshore-wind-electrical-systems", width: 1448, height: 1086,
      alt: b("Power flows from a floating turbine to an offshore substation with switchgear and a transformer, then to an onshore substation and the grid.", "电力从浮式风机送至配有开关设备和变压器的海上升压站，再送至陆上变电站并接入电网。"),
    },
    title: b("Electrical Systems", "电气系统"),
    intro: b("They collect, protect and condition the power for export and grid connection.", "它们汇集电力、提供保护并调整电能，以便送出和并网。"),
    roles: ["grid_connection", "offshore_electrical"], projects: ["eolmed"], topic: 9,
    how: b(
      "The turbines feed a collection network. Transformers set the voltage for transmission, while switchgear and protection isolate faults. The export path carries power to the onshore grid, using AC or DC according to the project design.",
      "风机向汇集网络供电。变压器把电压调整到适合输电的水平，开关设备和保护系统用于隔离故障。送出系统根据项目设计，采用交流或直流方式把电力送到陆上电网。",
    ),
    components: [
      term(b("Collection network", "集电网络"), b("Array circuits bring turbine output to a common electrical connection.", "阵列回路将风机输出汇集到共同的电气连接点。")),
      term(b("Transformer and substation", "变压器与变电站"), b("A transformer changes voltage, and a substation houses equipment that connects and protects circuits.", "变压器改变电压，变电站容纳连接和保护各回路的设备。")),
      term(b("Switchgear and protection", "开关设备与保护"), b("They detect or isolate electrical faults so healthy circuits can remain in service where possible.", "它们检测或隔离电气故障，使正常回路尽可能继续运行。")),
      term(b("AC or DC export", "交流或直流送出"), b("High-voltage AC transmits alternating current, while high-voltage DC requires conversion at its terminals.", "高压交流输送交流电，高压直流则需要在两端进行换流。")),
    ],
    considerations: [
      term(b("Power collection", "电力汇集"), b("Array circuits gather power from turbines before forwarding it to the export system.", "阵列回路汇集各台风机的电力，再送往送出系统。")),
      term(b("Voltage transformation", "电压变换"), b("Transformers change the voltage to match the collection or transmission network.", "变压器将电压调整到与集电或输电网络相匹配的水平。")),
      term(b("Protection", "保护"), b("Protection detects faults and triggers equipment to disconnect the affected circuit.", "保护装置检测故障并触发设备切断受影响的回路。")),
      term(b("HVAC / HVDC", "高压交流／高压直流"), b("A project can export power as high-voltage AC or use converter stations to transmit it as DC.", "项目可采用高压交流送电，也可通过换流站采用高压直流输电。")),
      term(b("Grid connection", "并网"), b("The physical connection and operating requirements for delivering power to the grid.", "将电力送入电网所需的物理连接和运行要求。")),
      term(b("Switchgear", "开关设备"), b("Equipment that switches and isolates power circuits.", "用于接通、断开和隔离电力回路的设备。")),
    ],
    visual: {
      label: b("Floating offshore wind power system illustration", "浮式海上风电电力系统示意图"),
      publisher: "DNV", source: "https://www.dnv.com/focus-areas/floating-offshore-wind/third-party-assurance-service/", view: "https://www.dnv.com/contentassets/8101be9b008448ecab8b4f435bd2b762/third-party-assurance-service-page-ill-w-770pxl.png",
    },
  },
  {
    id: "system-integration",
    illustration: {
      file: "floating-wind-system-integration", width: 1448, height: 1086,
      alt: b("A floating turbine, platform, mooring lines, and dynamic cable shown together, with arrows for wind, waves, and current.", "图中展示浮式风机、平台、系泊线和动态海缆，箭头标示风、海浪和海流。"),
    },
    title: b("System Integration", "系统集成"),
    intro: b("It makes the turbine, floater, moorings and cables work together through installation and operation.", "它使风机、浮体、系泊和海缆在安装与运行期间协同工作。"),
    roles: ["marine_installation"], projects: ["hywind-tampen", "hywind-scotland"], topic: 20,
    how: b(
      "Wind loads the rotor and waves move the floater, changing how the structure bends and how the controller responds. Those changes affect mooring tension and cable bending, which also depend on platform motion. Engineers model these interactions together and check interfaces through installation and operation.",
      "风对转子施加载荷，海浪推动浮体运动，两者都会影响结构变形和控制响应。这些变化会影响系泊张力和海缆弯曲，后者也取决于平台运动。工程师对这些相互作用进行联合建模，并检查安装和运行各阶段的接口。",
    ),
    components: [
      term(b("Coupled simulation", "耦合仿真"), b("A shared model lets wind, waves, structures and controls affect one another.", "在同一模型中模拟风、波浪、结构和控制之间的相互影响。")),
      term(b("Control coordination", "控制协调"), b("Blade pitch and generator settings are checked against the motions of the floating system.", "结合浮式系统的运动检查叶片桨距和发电机控制参数。")),
      term(b("Package interfaces", "设备包接口"), b("Teams agree how loads, motion limits and electrical connections pass between packages.", "各团队明确设备包之间的载荷传递、运动限值和电气连接。")),
      term(b("Installation and handover", "安装与移交"), b("Port assembly, towing and offshore connections are planned and checked together.", "对港口组装、拖航及海上连接进行统筹规划和检查。")),
    ],
    considerations: [
      term(b("Coupled dynamics", "耦合动力学"), b("Motion or loads in one part change the response of another.", "一个部件的运动或载荷改变另一个部件的响应。")),
      term(b("Control interactions", "控制相互作用"), b("Blade pitch changes rotor thrust, which can alter platform motion and feed back into turbine control.", "叶片桨距改变转子推力，可能进一步改变平台运动并反过来影响风机控制。")),
      term(b("Package interfaces", "设备包接口"), b("Each connection must accommodate the loads and movements passed between separately designed packages.", "各接口须适应独立设计的设备包之间传递的载荷和相对运动。")),
      term(b("Marine installation", "海上安装"), b("Tow-out, mooring hookup and cable connection must be planned in sequence around weather and vessel limits.", "拖航、系泊连接和接缆须按顺序安排，并考虑天气和船舶作业限制。")),
      term(b("System reliability", "系统可靠性"), b("Engineers check how a fault in one part affects the rest of the system and how it can be isolated or repaired.", "工程师检查单个部件故障对其他部分的影响，以及如何隔离故障或实施维修。")),
      term(b("Aero-hydro-servo-elastic", "气动-水动-伺服-弹性"), b("A modelling approach that connects wind loads, wave and water loads, controls and structural flexibility.", "将风载、水动力、控制和结构柔性连接起来的建模方法。")),
    ],
    visual: {
      label: b("OpenFAST coupling framework, Figure 7", "OpenFAST 耦合框架，图 7"),
      publisher: "Virginia Tech · National Offshore Wind R&D Consortium", source: "https://nationaloffshorewind.org/wp-content/uploads/123-154631_M5.1-Final-Report_9-25-25.pdf#page=15", view: "https://nationaloffshorewind.org/wp-content/uploads/123-154631_M5.1-Final-Report_9-25-25.pdf#page=15",
    },
  },
];
