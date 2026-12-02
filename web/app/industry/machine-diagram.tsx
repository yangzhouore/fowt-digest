import type { ReactNode } from "react";
import { LocalizedCopy as Copy } from "../i18n/localized-copy";
import { localizeServerContent } from "../i18n/server-content";

export function MachineDiagram({ credit }: { credit?: ReactNode }) {
  return localizeServerContent(<figure className="uk-machine"><div className="uk-machine-scroll" tabIndex={0} role="region" aria-label="Floating system schematic"><svg viewBox="0 0 820 440" role="img" aria-labelledby="uk-machine-title uk-machine-desc">
    <title id="uk-machine-title">Turbine, floater, mooring and cable interfaces / 风机、浮体、系泊和海缆接口</title>
    <desc id="uk-machine-desc"><Copy en="Schematic, not to scale. The turbine transfers load to the floater; separate mooring lines lead to anchors and a lazy-wave power cable reaches the seabed network." zh="不按比例的示意图。风机把载荷传到浮体；独立系泊线连接锚，懒波形电缆连接海床网络。" /></desc>
    <path className="uk-water" d="M20 237 H800" /><path className="uk-seabed" d="M20 400 H800" />
    <path className="uk-structure" d="M310 210 L320 96 L330 210 Z M268 210 H372 V249 H268 Z" />
    <circle className="uk-hub" cx="320" cy="88" r="11" /><path className="uk-blades" d="M320 80 L317 18 M328 93 L385 121 M312 94 L259 129" />
    <path className="uk-mooring" d="M275 248 Q240 360 115 396 M360 248 Q400 350 503 396" />
    <path className="uk-cable" d="M347 225 C400 350 440 360 466 307 S520 278 552 366 Q570 400 613 400 H790" />
    <circle className="uk-buoy" cx="477" cy="292" r="7" /><circle className="uk-buoy" cx="490" cy="284" r="7" />
    <path className="uk-anchor" d="M104 388 L115 401 L126 388 M492 388 L503 401 L514 388" />
    <text x="422" y="60"><Copy en="Rotor / nacelle / tower" zh="转子／机舱／塔架" /></text><path className="uk-callout" d="M414 65 L334 104" />
    <text x="32" y="195"><Copy en="Floater" zh="浮体" /></text><path className="uk-callout" d="M108 198 L269 220" />
    <text x="24" y="310"><Copy en="Mooring → anchors" zh="系泊 → 锚" /></text>
    <text x="520" y="240"><Copy en="Hang-off / bend control" zh="挂点／弯曲控制" /></text><path className="uk-callout" d="M517 244 L350 228" />
    <text x="540" y="294"><Copy en="Buoyancy modules" zh="浮力模块" /></text><path className="uk-callout" d="M535 290 L495 286" />
    <text x="580" y="355"><Copy en="Touchdown zone" zh="触地区域" /></text><path className="uk-callout" d="M584 360 L570 387" />
    <text x="25" y="427"><Copy en="Seabed / soil" zh="海床／土体" /></text><text x="580" y="427"><Copy en="Cable → array network" zh="海缆 → 阵列网络" /></text>
  </svg></div><figcaption><span className="uk-diagram-hint"><Copy en="Scroll the schematic horizontally; keyboard users can focus it and use arrow keys." zh="示意图可横向滚动；键盘用户可聚焦图示后使用方向键。" /></span><Copy en="An interface schematic, not a project design. Moorings carry station-keeping loads; the cable carries electricity and must tolerate motion." zh="这是接口示意，不是项目设计。系泊承担定位载荷；海缆输送电力并承受运动。" />{credit}</figcaption></figure>);
}
