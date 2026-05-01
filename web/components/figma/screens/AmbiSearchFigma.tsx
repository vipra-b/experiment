'use client';

import type { CSSProperties } from "react";

const imgEmoji = "/assets/5cd9d9c52a90fa5a395b72f231d4c2667ec5e670.svg";
const imgGlyph = "/assets/f94e341dcb3b92bc1875fd1ea8ea4025db92178c.svg";
const imgGlyph1 = "/assets/de265b300a08bb48e2a1853a3a50b8d38fe92914.svg";
const imgIcon = "/assets/2bc642ab4ee0b40a001548af48b62c32104f1aa7.svg";
const imgIcon1 = "/assets/c4b46f2d16e0eeafcab32f8814c2ea17ef0dfafe.svg";
const imgMarker02 = "/assets/e24e2ba4fdf38d5356a61b297bb2045f7c5f5c2d.svg";
const imgGlyph2 = "/assets/9d66a57ba23aa24ef4d301ff8491adcd960f3884.svg";
const imgCap = "/assets/1c20d2f006ef96ab88d90905d9706f0a2dd86b7e.svg";
const imgWifi = "/assets/6c7b4c2ac95579b49aded47ad36cf1254ee8725e.svg";
const imgCellularConnection = "/assets/cb6de852323d113519b7831622db575e7b7f3d4c.svg";
type IPhoneControllerPortraitProps = {
  className?: string;
  cta?: boolean;
  dragger?: boolean;
  layout?: "Default" | "Default with Mic";
  theme?: "Light";
};

function IPhoneControllerPortrait({ className, cta = false, dragger = false, layout = "Default", theme = "Light" }: IPhoneControllerPortraitProps) {
  const isDefaultAndLightAndFalseAndNotDragger = layout === "Default" && theme === "Light" && !cta && !dragger;
  const isDefaultWithMicAndLightAndFalseAndDragger = layout === "Default with Mic" && theme === "Light" && !cta && dragger;
  return (
    <div className={className || `overflow-clip relative w-[375px] ${isDefaultWithMicAndLightAndFalseAndDragger ? "h-[124px]" : "h-[49px]"}`} id={isDefaultWithMicAndLightAndFalseAndDragger ? "node-2967_25877" : "node-2967_25784"}>
      {isDefaultAndLightAndFalseAndNotDragger && (
        <>
          <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] inset-[3px_97px] rounded-[5px]" data-node-id="2967:25785" data-name="Space">
            <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25785;76:1117">
              123
            </p>
          </div>
          <div className="absolute bg-[var(--light-secondary,#aeb3be)] bottom-[3px] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] right-[3px] rounded-[5px] top-[3px] w-[87px]" data-node-id="2967:25786" data-name="_Keys / Label">
            <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25786;6743:6734">
              123
            </p>
          </div>
          <div className="absolute bottom-[3px] left-[3px] top-[3px] w-[87px]" data-node-id="2967:25787" data-name="Left">
            <div className="absolute bg-[var(--light-secondary,#aeb3be)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] inset-[0_0_0_calc(50%+3.5px)] rounded-[5px]" data-node-id="2967:25788" data-name="Emoji">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[32px] top-1/2" data-node-id="I2967:25788;75:1003" data-name="Icon">
                <div className="absolute inset-[23.44%_14.06%]" data-node-id="I2967:25788;75:1003;71:114" data-name="glyph">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmoji} />
                </div>
              </div>
            </div>
            <div className="absolute bg-[var(--light-secondary,#aeb3be)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] inset-[0_calc(50%+3.5px)_0_0] rounded-[5px]" data-node-id="2967:25789" data-name="_Keys / Label">
              <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25789;6743:6734">
                123
              </p>
            </div>
          </div>
        </>
      )}
      {isDefaultWithMicAndLightAndFalseAndDragger && (
        <>
          <div className="absolute bg-[var(--light-ink,black)] h-[5px] left-[32.27%] right-[32.27%] rounded-[3px] top-[111px]" data-node-id="2967:25878" data-name="home indicator" />
          <div className="absolute overflow-clip right-[18px] size-[42px] top-[64px]" data-node-id="2967:25879" data-name="Mic">
            <div className="absolute inset-[18.75%_32.03%_21.88%_32.03%]" data-node-id="I2967:25879;71:95" data-name="glyph">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGlyph} />
            </div>
          </div>
          <div className="absolute left-[18px] overflow-clip size-[42px] top-[64px]" data-node-id="2967:25880" data-name="Emojis">
            <div className="absolute inset-[18.75%]" data-node-id="I2967:25880;71:66" data-name="glyph">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGlyph1} />
            </div>
          </div>
          <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[96px] right-[97px] rounded-[5px] top-[3px]" data-node-id="2967:25881" data-name="Space">
            <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25881;76:1117">
              space
            </p>
          </div>
          <div className="absolute bg-[var(--light-secondary,#aeb3be)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] right-[3px] rounded-[5px] top-[3px] w-[87px]" data-node-id="2967:25882" data-name="_Keys / Label">
            <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25882;6743:6734">
              return
            </p>
          </div>
          <div className="absolute bg-[var(--light-secondary,#aeb3be)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[3px] rounded-[5px] top-[3px] w-[87px]" data-node-id="2967:25883" data-name="_Keys / Label">
            <p className="absolute font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] left-0 not-italic right-0 text-[16px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-10px)] tracking-[-0.32px]" data-node-id="I2967:25883;6743:6734">
              123
            </p>
          </div>
        </>
      )}
    </div>
  );
}
type TypingProps = {
  className?: string;
  property1?: "Default";
};

function Typing({ className, property1 = "Default" }: TypingProps) {
  return (
    <div className={className || "h-[27px] relative w-[3px]"} data-node-id="2967:30038">
      <div className="absolute bg-[#224100] inset-0 rounded-[4px]" data-node-id="2967:30036" />
    </div>
  );
}

export function AmbiSearchFigma() {
  return (
    <div className="bg-[#fffefe] relative size-full" data-node-id="2921:19971" data-name="landing page - searching">
      <div className="-translate-x-1/2 absolute content-stretch flex items-center left-1/2 top-[68px]" data-node-id="2921:19972">
        <div className="content-stretch flex items-center relative shrink-0" data-node-id="2967:29947">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_6.25px_rgba(0,0,0,0.25)] flex flex-col gap-[18px] h-[806px] items-center p-[16px] relative rounded-tl-[50px] rounded-tr-[50px] shrink-0 w-[402px]" data-node-id="I2967:29947;2967:29728">
            <div className="border border-black border-solid content-stretch flex flex-col h-[58px] items-start justify-center p-[16px] relative rounded-[58px] shrink-0 w-[370px]" data-node-id="I2967:29947;2967:29738">
              <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="I2967:29947;2967:29729">
                <div className="content-stretch flex gap-[6px] items-end relative shrink-0 w-[215.5px]" data-node-id="I2967:29947;2967:29730">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I2967:29947;2967:30134" data-name="arrow-left-sm">
                    <div className="h-[8.75px] relative shrink-0 w-[10px]" data-node-id="I2967:29947;2967:30134;101:2073" data-name="Icon">
                      <div className="absolute inset-[-11.43%_-10%]">
                        <img alt="" className="block max-w-none size-full" src={imgIcon} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-end pr-[3px] relative shrink-0" data-node-id="I2967:29947;2967:30118">
                    <Typing className="h-[24px] mr-[-3px] relative shrink-0 w-[3px]" />
                    <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] mr-[-3px] not-italic relative shrink-0 text-[#606060] text-[16px] whitespace-nowrap" data-node-id="I2967:29947;2967:29732">
                      Search for cafes
                    </p>
                  </div>
                </div>
                <div className="relative shrink-0 size-[24px]" data-node-id="I2967:29947;2967:29733" data-name="audio-settings-01">
                  <div className="absolute inset-[10%]" data-node-id="I2967:29947;2967:29733;101:2873" data-name="Icon">
                    <div className="absolute inset-[-5.21%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763" data-name="search and filter content">
              <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30317">
                Suggested cafes
              </p>
              <div className="content-stretch cursor-pointer flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30318">
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30320">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2522">{`0.1  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2524">
                          Arteazen
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30320;2921:8520;2191:2525">
                          9701 Community Dr, La Jolla, CA 92093
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30323">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2522">{`0.5  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2524">
                          Mind Cafe
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30323;2921:8520;2191:2525">
                          8044 Gilman Dr, La Jolla, CA 92093
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30324">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2522">{`0.5  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2524">
                          Bird Rock
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30324;2921:8520;2191:2525">
                          9070 Gilman Dr, La Jolla, CA 92093
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30322">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2522">{`0.3  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2524">
                          Peet’s Coffee
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30322;2921:8520;2191:2525">
                          3235 Lebon Dr, La Jolla, CA 92093
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30319">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2522">{`4.7  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2524">
                          Yun Tea House
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30319;2921:8520;2191:2525">
                          6472 Convoy St, La Jolla, CA 92093
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[57px] relative shrink-0 w-full" data-node-id="I2967:29947;2967:30763;2967:30321">
                  <div className="absolute content-stretch flex items-center left-0 py-[8px] top-0 w-[314px]" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8518">
                    <div className="h-px shrink-0 w-[16px]" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8519" />
                    <div className="content-stretch flex flex-[1_0_0] gap-[23px] items-end min-w-px relative" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520">
                      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[36px]" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2519">
                        <div className="relative shrink-0 size-[17px]" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2520" data-name="marker-02">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMarker02} />
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content] whitespace-pre-wrap" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2522">{`8.2  mi`}</p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2523">
                        <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] relative shrink-0 text-[16px] text-black w-full" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2524">
                          Communal Cafe
                        </p>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2967:29947;2967:30763;2967:30321;2921:8520;2191:2525">
                          9021 Hopkins Dr, North Park, CA 92081
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div hidden className="absolute backdrop-blur-[35px] bg-[rgba(206,210,217,0.9)] content-stretch flex flex-col items-start left-0 overflow-clip top-[581px] w-[402px]" data-node-id="2967:29551" data-name="iPhone Keyboard (Text)">
        <div className="backdrop-blur-[35px] h-[169px] overflow-clip relative shrink-0 w-full" data-node-id="I2967:29551;6747:5895" data-name="_iPhone / Alphabet (QWERTY)">
          <div className="absolute h-[43px] left-[58px] right-[57px] top-[116px]" data-node-id="I2967:29551;6747:5895;6747:1530" data-name="Bottom Row">
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-0 right-[calc(85.71%+5.14px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1531" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1531;49:928">
                Z
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(14.29%+0.86px)] right-[calc(71.43%+4.29px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1532" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1532;49:928">
                X
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(28.57%+1.71px)] right-[calc(57.14%+3.43px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1533" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1533;49:928">
                C
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(42.86%+2.57px)] right-[calc(42.86%+2.57px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1534" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1534;49:928">
                V
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(57.14%+3.43px)] right-[calc(28.57%+1.71px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1535" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1535;49:928">
                B
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(71.43%+4.29px)] right-[calc(14.29%+0.86px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1536" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1536;49:928">
                N
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(85.71%+5.14px)] right-0 rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1537" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1537;49:928">
                M
              </p>
            </div>
          </div>
          <div className="absolute h-[43px] left-[21.75px] right-[17.25px] top-[62px]" data-node-id="I2967:29551;6747:5895;6747:1538" data-name="Middle Row">
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-0 right-[calc(88.89%+5.33px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1539" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1539;49:928">
                A
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(11.11%+0.67px)] right-[calc(77.78%+4.67px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1540" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1540;49:928">
                S
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(22.22%+1.33px)] right-[calc(66.67%+4px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1541" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1541;49:928">
                D
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(33.33%+2px)] right-[calc(55.56%+3.33px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1542" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1542;49:928">
                F
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(44.44%+2.67px)] right-[calc(44.44%+2.67px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1543" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1543;49:928">
                G
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(55.56%+3.33px)] right-[calc(33.33%+2px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1544" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1544;49:928">
                H
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(66.67%+4px)] right-[calc(22.22%+1.33px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1545" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1545;49:928">
                J
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(77.78%+4.67px)] right-[calc(11.11%+0.67px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1546" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1546;49:928">
                K
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(88.89%+5.33px)] right-0 rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1547" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1547;49:928">
                L
              </p>
            </div>
          </div>
          <div className="absolute h-[43px] left-[5px] right-[6px] top-[8px]" data-node-id="I2967:29551;6747:5895;6747:1548" data-name="Top Row">
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-0 right-[calc(90%+5.4px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1549" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1549;49:928">
                Q
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(10%+0.6px)] right-[calc(80%+4.8px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1550" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1550;49:928">
                W
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(20%+1.2px)] right-[calc(70%+4.2px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1551" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1551;49:928">
                E
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(30%+1.8px)] right-[calc(60%+3.6px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1552" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1552;49:928">
                R
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(40%+2.4px)] right-[calc(50%+3px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1553" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1553;49:928">
                T
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(50%+3px)] right-[calc(40%+2.4px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1554" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1554;49:928">
                Y
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(60%+3.6px)] right-[calc(30%+1.8px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1555" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1555;49:928">
                U
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(70%+4.2px)] right-[calc(20%+1.2px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1556" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1556;49:928">
                I
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(80%+4.8px)] right-[calc(10%+0.6px)] rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1557" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1557;49:928">
                O
              </p>
            </div>
            <div className="absolute bg-[var(--light-primary,white)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[calc(90%+5.4px)] right-0 rounded-[5px] top-0" data-node-id="I2967:29551;6747:5895;6747:1558" data-name="_Keys / Letter">
              <p className="absolute font-['SF_Pro_Text:Light',sans-serif] leading-[normal] left-0 lowercase not-italic right-0 text-[24px] text-[color:var(--light-ink,black)] text-center top-[calc(50%-16px)]" data-node-id="I2967:29551;6747:5895;6747:1558;49:928">
                P
              </p>
            </div>
          </div>
          <button className="absolute bg-[var(--light-secondary,#aeb3be)] block cursor-pointer drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] h-[43px] left-[3px] rounded-[5px] top-[116px] w-[42px]" data-node-id="I2967:29551;6747:5895;6747:1559" data-name="_Keys / Icon">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[32px] top-1/2" data-node-id="I2967:29551;6747:5895;6747:1559;75:1003" data-name="_Glyphs / Shift Off">
              <div className="absolute inset-[22.97%_20.31%_26.09%_20.31%]" data-node-id="I2967:29551;6747:5895;6747:1559;75:1003;71:103" data-name="glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGlyph2} />
              </div>
            </div>
          </button>
          <div className="absolute bg-[var(--light-secondary,#aeb3be)] drop-shadow-[0px_1px_0px_rgba(0,0,0,0.3)] right-[3px] rounded-[5px] size-[42px] top-[116px]" data-node-id="I2967:29551;6747:5895;6747:1560" data-name="_Keys / Icon">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[32px] top-1/2" data-node-id="I2967:29551;6747:5895;6747:1560;75:1003" data-name="Icon">
              <div className="absolute inset-[23.44%_14.06%]" data-node-id="I2967:29551;6747:5895;6747:1560;75:1003;71:114" data-name="glyph">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmoji} />
              </div>
            </div>
          </div>
        </div>
        <IPhoneControllerPortrait className="h-[124px] overflow-clip relative shrink-0 w-full" dragger layout="Default with Mic" />
      </div>
      <div className="-translate-x-1/2 absolute bg-white blur-[1.5px] h-[57px] left-1/2 overflow-clip top-0 w-[402px]" data-node-id="2921:19999">
        <div className="absolute bg-[#fffefd] h-[59px] left-0 top-0 w-[402px]" data-node-id="2921:20000" data-name="Status Bar - iPhone">
          <div className="-translate-y-1/2 absolute h-[54px] left-0 right-[64.25%] top-1/2" data-node-id="I2921:20000;523:41289" data-name="Time">
            <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] inset-[33.96%_36.71%_25.3%_36.96%] leading-[22px] text-[17px] text-[color:var(--labels\/primary,black)] text-center whitespace-nowrap" data-node-id="I2921:20000;523:41290" style={{ fontVariationSettings: "'wdth' 100" }}>
              9:41
            </p>
          </div>
          <div className="-translate-y-1/2 absolute h-[54px] left-[64.25%] right-0 top-1/2" data-node-id="I2921:20000;523:41291" data-name="Levels">
            <div className="-translate-x-1/2 absolute bottom-[33.33%] contents left-[calc(50%+24.41px)] top-[42.59%]" data-node-id="I2921:20000;523:41292" data-name="Battery">
              <div className="-translate-x-1/2 absolute border border-[var(--labels\/primary,black)] border-solid bottom-[33.33%] left-[calc(50%+23.64px)] opacity-35 rounded-[4.3px] top-[42.59%] w-[25px]" data-node-id="I2921:20000;523:41293" data-name="Border" />
              <div className="-translate-x-1/2 absolute bottom-[41.01%] left-[calc(50%+37.81px)] top-[51.45%] w-[1.328px]" data-node-id="I2921:20000;523:41294" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="-translate-x-1/2 absolute bg-[var(--labels\/primary,black)] bottom-[37.04%] left-[calc(50%+23.64px)] rounded-[2.5px] top-[46.3%] w-[21px]" data-node-id="I2921:20000;523:41295" data-name="Capacity" />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.4%] left-[calc(50%-4.98px)] top-[43.77%] w-[17.142px]" data-node-id="I2921:20000;523:41296" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.77%] left-[calc(50%-30.65px)] top-[43.58%] w-[19.2px]" data-node-id="I2921:20000;523:41297" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}