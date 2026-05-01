'use client';

import type { CSSProperties } from "react";

const imgFrame506 = "/assets/72e8b81d6334f90460228b568311e45f8531c303.png";
const imgFrame507 = "/assets/0d45bbcae9a9106816c196d68d835a9db2c4ece7.png";
const imgFrame508 = "/assets/43dc1f49f83d0e4c7cae746f094b1f6a41bbe77e.png";
const imgFrame509 = "/assets/b65fef2198715606d111abae4381e5df87048b65.png";
const imgFrame364 = "/assets/594de4a37740a25e82773f5f0faacc8463184bbc.png";
const imgComponent26 = "/assets/ab06742398c280d5b90d77b14794432afbb7087f.png";
const imgComponent27 = "/assets/bd75c9666d8912b39828f5a65c95c460934a70b7.png";
const imgComponent28 = "/assets/2dff676d466bd09d249a31e059bfcfedbcd58cc6.png";
const imgFrame365 = "/assets/c0b8bb8d18f7b8420c3ccba46859562a847e09a9.png";
const imgFrame366 = "/assets/73d0c6138c93fa01f9332d2d2eb0b788078228fc.png";
const imgFrame367 = "/assets/c9e96f3cc356c72e299312965ed23aa6f1c9c733.png";
const imgFrame368 = "/assets/5f981f1bfaba141b990573e856d9e5140d8eadf9.png";
const imgFrame369 = "/assets/8020e6eed4c56b94add77e1a47f0785cf5ebbdc0.png";
const imgFrame370 = "/assets/92e7c6f1d05d4c107b09bf41626c3fc4d3eda231.png";
const imgFrame371 = "/assets/48dcf2a2bbae8a91521586797bb1d91982cb5816.png";
const imgFrame372 = "/assets/320153abc1c50d73369a6ec85df2bb78a16fdbb1.png";
const imgFrame373 = "/assets/19a2f93811ae4bf79bc215407886dcc8164aedc7.png";
const imgFrame374 = "/assets/84a3981ebe66e83906ef0d1392521414f6ac3b75.png";
const imgIcon = "/assets/dada26d8e0621358805ef7b7bf014cddb65caf41.svg";
const imgComponent105 = "/assets/71d4b8a854622c8dca38f8feb85ea443961ea484.svg";
const imgIcon1 = "/assets/bdc1cb6c82266af402081f0b12332e4093adea8e.svg";
const imgIcon2 = "/assets/91b69cd22dc0bff4525bff5b418640afdb74fbf4.svg";
const imgEllipse82 = "/assets/d6432927589e8bcdb5d00afb7dbea0e54f144f3d.svg";
const imgIcon3 = "/assets/22f91cc9a7a512c337beebf6d0c529d86a8baf1f.svg";
const imgIcon4 = "/assets/9b36357e7704d02d6a3ca98179e6ab6e4845f3fe.svg";
const imgIcon5 = "/assets/a567e19ff85f85540289c04eff74e3e2171e28bd.svg";
const imgIcon6 = "/assets/3f0cf9baa7731f746bfb618bf206f5ff2cbbdb9d.svg";
const imgIcon7 = "/assets/fdcc826ddb239868a9e9ed88d5c8499aebf2bc56.svg";
const imgImage369 = "/assets/abeaccc158bfa0b966c215d85d14cfc56774c0aa.png";
const imgIcon8 = "/assets/7bb79fb8d88f39789c3bb946a99f3ff35e9adbd3.svg";
const imgIcon9 = "/assets/54b56fd34851da98f6d0fcccdadbdcac25222da4.svg";
const imgIcon10 = "/assets/6741091eccd41b5fa99021045896d0f36e5c2919.svg";
const imgIcon11 = "/assets/f1e6ce157c7baae9415c3e6ab3c6021d35990859.svg";
const imgCap = "/assets/1c20d2f006ef96ab88d90905d9706f0a2dd86b7e.svg";
const imgWifi = "/assets/6c7b4c2ac95579b49aded47ad36cf1254ee8725e.svg";
const imgCellularConnection = "/assets/cb6de852323d113519b7831622db575e7b7f3d4c.svg";
type HomeIndicatorProps = {
  className?: string;
  darkMode?: boolean;
};

function HomeIndicator({ className, darkMode = false }: HomeIndicatorProps) {
  return (
    <div className={className || "h-[34px] relative w-[390px]"} data-node-id="2948:19020">
      <div className="-translate-x-1/2 absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] w-[134px]" data-node-id="2948:19021" data-name="Home Indicator" />
    </div>
  );
}
type SegmentedItemProps = {
  className?: string;
  state?: "selected";
};

function SegmentedItem({ className, state = "selected" }: SegmentedItemProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--scale\\/50,2px)] items-center relative"} data-node-id="2221:3798">
      <p className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-center whitespace-nowrap" data-node-id="2221:3795">
        Activity
      </p>
      <div className="bg-[var(--text\/body,black)] h-[3px] rounded-[4px] shrink-0 w-[41px]" data-node-id="2221:3796" />
    </div>
  );
}

function ProfileTabs({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[75px] h-[479px] items-start relative w-[1258px]"} data-node-id="2223:4440" data-name="profile tabs">
      <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[364px]" data-node-id="2987:33168">
        <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-full" data-node-id="3552:29477" data-name="post">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3552:29477;3409:22161">
            <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3552:29477;3409:22242">
              <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[0] relative shrink-0 text-[0px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3552:29477;3409:22242;3409:21737">
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">You</span>
                <span className="leading-[var(--paragraph-md\/line-height,20px)] text-[16px] text-black">{` reviewed `}</span>
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">Encanto Cafe</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[var(--scale\/400,16px)] relative shrink-0 w-full" data-node-id="I3552:29477;3409:22166">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3552:29477;3409:22166;3409:21847">
                <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3552:29477;3409:22166;3409:21848">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3552:29477;3409:22166;3409:21849">
                    <div className="relative shrink-0 size-[118px]" data-node-id="I3552:29477;3409:22166;3409:21850" data-name="Search Bar/Tile">
                      <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3552:29477;3409:22166;3409:21850;3409:8772">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame506} />
                      </div>
                    </div>
                    <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3552:29477;3409:22166;3409:21851">
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3552:29477;3409:22166;3409:21851;2987:23849">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3552:29477;3409:22166;3409:21851;2987:23850" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3552:29477;3409:22166;3409:21851;2987:23850;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                          </div>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3552:29477;3409:22166;3409:21851;2298:6916">
                        8
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3552:29477;3409:22166;3409:21855">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3552:29477;3409:22166;3409:21856">
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3552:29477;3409:22166;3409:21857" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3552:29477;3409:22166;3409:21857;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3552:29477;3409:22166;3409:21857;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3552:29477;3409:22166;3409:21857;3409:8740;3409:8734;3409:8662">
                              4
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3552:29477;3409:22166;3409:21857;3409:8740;3409:8650">
                            Noise level
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3552:29477;3409:22166;3409:21858" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3552:29477;3409:22166;3409:21858;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3552:29477;3409:22166;3409:21858;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3552:29477;3409:22166;3409:21858;3409:8740;3409:8734;3409:8662">
                              6
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3552:29477;3409:22166;3409:21858;3409:8740;3409:8650">
                            Table space
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3552:29477;3409:22166;3409:21859">
                      Notes: I’ve never been to a spot with this aesthetic. It was quite a nice change of pace. Felt calm and simple. Not exactly my vibe tho
                    </p>
                  </div>
                </div>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--text\/subheader,#999)] w-full" data-node-id="I3552:29477;3409:22166;3409:21860">
                  2 min ago
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-full" data-node-id="3553:30010" data-name="post">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3553:30010;3409:22161">
            <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30010;3409:22242">
              <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[0] relative shrink-0 text-[0px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30010;3409:22242;3409:21737">
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">You</span>
                <span className="leading-[var(--paragraph-md\/line-height,20px)] text-[16px] text-black">{` reviewed `}</span>
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">BRefresh Cafe</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[var(--scale\/400,16px)] relative shrink-0 w-full" data-node-id="I3553:30010;3409:22166">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3553:30010;3409:22166;3409:21847">
                <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3553:30010;3409:22166;3409:21848">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3553:30010;3409:22166;3409:21849">
                    <div className="relative shrink-0 size-[118px]" data-node-id="I3553:30010;3409:22166;3409:21850" data-name="Search Bar/Tile">
                      <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3553:30010;3409:22166;3409:21850;3409:8772">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame507} />
                      </div>
                    </div>
                    <div className="border border-[#ffacac] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3553:30010;3409:22166;3409:21851">
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3553:30010;3409:22166;3409:21851;2987:24691">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3553:30010;3409:22166;3409:21851;2987:24692" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3553:30010;3409:22166;3409:21851;2987:24692;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                          </div>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30010;3409:22166;3409:21851;2987:24693">
                        4
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3553:30010;3409:22166;3409:21855">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3553:30010;3409:22166;3409:21856">
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30010;3409:22166;3409:21857" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30010;3409:22166;3409:21857;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30010;3409:22166;3409:21857;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30010;3409:22166;3409:21857;3409:8740;3409:8734;3409:8662">
                              6
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30010;3409:22166;3409:21857;3409:8740;3409:8650">
                            Noise level
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30010;3409:22166;3409:21858" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30010;3409:22166;3409:21858;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30010;3409:22166;3409:21858;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30010;3409:22166;3409:21858;3409:8740;3409:8734;3409:8662">
                              3
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30010;3409:22166;3409:21858;3409:8740;3409:8650">
                            Table space
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3553:30010;3409:22166;3409:21859">
                      Notes: tables were pretty small and wasn’t that big of a fan of the ambience. didn’t really feel that comfy to be sitting in there imo
                    </p>
                  </div>
                </div>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--text\/subheader,#999)] w-full" data-node-id="I3553:30010;3409:22166;3409:21860">
                  2 days ago
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-full" data-node-id="3553:30315" data-name="post">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3553:30315;3409:22161">
            <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30315;3409:22242">
              <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[0] relative shrink-0 text-[0px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30315;3409:22242;3409:21737">
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">You</span>
                <span className="leading-[var(--paragraph-md\/line-height,20px)] text-[16px] text-black">{` reviewed `}</span>
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">Yun Tea House</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[var(--scale\/400,16px)] relative shrink-0 w-full" data-node-id="I3553:30315;3409:22166">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3553:30315;3409:22166;3409:21847">
                <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3553:30315;3409:22166;3409:21848">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3553:30315;3409:22166;3409:21849">
                    <div className="relative shrink-0 size-[118px]" data-node-id="I3553:30315;3409:22166;3409:21850" data-name="Search Bar/Tile">
                      <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3553:30315;3409:22166;3409:21850;3409:8772">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame508} />
                      </div>
                    </div>
                    <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3553:30315;3409:22166;3409:21851">
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3553:30315;3409:22166;3409:21851;2987:23849">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3553:30315;3409:22166;3409:21851;2987:23850" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3553:30315;3409:22166;3409:21851;2987:23850;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                          </div>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30315;3409:22166;3409:21851;2298:6916">
                        8
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3553:30315;3409:22166;3409:21855">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3553:30315;3409:22166;3409:21856">
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30315;3409:22166;3409:21857" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30315;3409:22166;3409:21857;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30315;3409:22166;3409:21857;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30315;3409:22166;3409:21857;3409:8740;3409:8734;3409:8662">
                              6
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30315;3409:22166;3409:21857;3409:8740;3409:8650">
                            Noise level
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30315;3409:22166;3409:21858" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30315;3409:22166;3409:21858;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30315;3409:22166;3409:21858;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30315;3409:22166;3409:21858;3409:8740;3409:8734;3409:8662">
                              8
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30315;3409:22166;3409:21858;3409:8740;3409:8650">
                            Table space
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3553:30315;3409:22166;3409:21859">
                      Notes: vibes were super chill especially with the decor. the only thing is that the music can be a bit loud
                    </p>
                  </div>
                </div>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--text\/subheader,#999)] w-full" data-node-id="I3553:30315;3409:22166;3409:21860">
                  4 days ago
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-full" data-node-id="3553:30620" data-name="post">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3553:30620;3409:22161">
            <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30620;3409:22242">
              <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[0] relative shrink-0 text-[0px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30620;3409:22242;3409:21737">
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">You</span>
                <span className="leading-[var(--paragraph-md\/line-height,20px)] text-[16px] text-black">{` reviewed `}</span>
                <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[20px] not-italic text-[16px] text-black">Bird Rock Coffee</span>
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[var(--scale\/400,16px)] relative shrink-0 w-full" data-node-id="I3553:30620;3409:22166">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3553:30620;3409:22166;3409:21847">
                <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3553:30620;3409:22166;3409:21848">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3553:30620;3409:22166;3409:21849">
                    <div className="relative shrink-0 size-[118px]" data-node-id="I3553:30620;3409:22166;3409:21850" data-name="Search Bar/Tile">
                      <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3553:30620;3409:22166;3409:21850;3409:8772">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame509} />
                      </div>
                    </div>
                    <div className="border border-[#ffacac] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3553:30620;3409:22166;3409:21851">
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3553:30620;3409:22166;3409:21851;2987:24691">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3553:30620;3409:22166;3409:21851;2987:24692" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3553:30620;3409:22166;3409:21851;2987:24692;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                          </div>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30620;3409:22166;3409:21851;2987:24693">
                        3
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3553:30620;3409:22166;3409:21855">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3553:30620;3409:22166;3409:21856">
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30620;3409:22166;3409:21857" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30620;3409:22166;3409:21857;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30620;3409:22166;3409:21857;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30620;3409:22166;3409:21857;3409:8740;3409:8734;3409:8662">
                              4
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30620;3409:22166;3409:21857;3409:8740;3409:8650">
                            Noise level
                          </p>
                        </div>
                      </div>
                      <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3553:30620;3409:22166;3409:21858" data-name="Info Tag">
                        <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3553:30620;3409:22166;3409:21858;3409:8740" data-name="tagInfo">
                          <div className="relative shrink-0 size-[23px]" data-node-id="I3553:30620;3409:22166;3409:21858;3409:8740;3409:8734" data-name="Component 105">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                            <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3553:30620;3409:22166;3409:21858;3409:8740;3409:8734;3409:8662">
                              2
                            </p>
                          </div>
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3553:30620;3409:22166;3409:21858;3409:8740;3409:8650">
                            Table space
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3553:30620;3409:22166;3409:21859">
                      Notes: tables were pretty small and wasn’t that big of a fan of the ambience. didn’t really feel that comfy to be sitting in there imo
                    </p>
                  </div>
                </div>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--text\/subheader,#999)] w-full" data-node-id="I3553:30620;3409:22166;3409:21860">
                  1 week ago
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="2987:33172">
          <div className="content-stretch flex items-center relative shrink-0" data-node-id="2987:33173">
            <p className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="2987:33174">
              <span className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal]">You bookmarked</span>
              <span className="leading-[normal]">{` Hinar Dessert Bar & Cafe`}</span>
            </p>
          </div>
          <div className="content-stretch flex items-center justify-between pl-[16px] relative shrink-0 w-full" data-node-id="2987:33175">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[325px]" data-node-id="2987:33176">
              <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="2987:33177">
                1 week ago
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start pb-[16px] relative shrink-0 w-full" data-node-id="2987:33178" data-name="post">
          <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="I2987:33178;2975:22398">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I2987:33178;2975:22399">
              <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="I2987:33178;2975:22400">
                <span className="leading-[normal]">{`You reviewed `}</span>
                <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal]">Capital One Cafe</span>
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-center pl-[16px] relative shrink-0 w-full" data-node-id="I2987:33178;2975:22401">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[348px]" data-node-id="I2987:33178;2975:22403">
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="I2987:33178;2975:22405">
                <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I2987:33178;2975:22406">
                  <div className="relative rounded-[3px] shrink-0 size-[110px]" data-node-id="I2987:33178;2975:22407" data-name="encanto_myreview">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[3px] size-full" src={imgFrame507} />
                  </div>
                  <div className="border border-[#ffe5c8] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I2987:33178;2987:23826">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I2987:33178;2987:23826;2987:24686">
                      <div className="relative shrink-0 size-[9px]" data-node-id="I2987:33178;2987:23826;2987:24687" data-name="star-02">
                        <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:33178;2987:23826;2987:24687;101:5354" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                        </div>
                      </div>
                    </div>
                    <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I2987:33178;2987:23826;2987:24688">
                      5
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I2987:33178;2975:22493">
                  <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-node-id="I2987:33178;2975:22423">
                    <div className="bg-[#f9f9f9] border border-[#f2f2f2] border-solid content-stretch flex flex-col h-[33px] items-start justify-center pl-[6px] pr-[15px] py-[5px] relative rounded-[10px] shrink-0" data-node-id="I2987:33178;2975:22476">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I2987:33178;2975:22477">
                        <div className="bg-white border border-[#f2f2f2] border-solid content-stretch flex flex-col items-center justify-center px-[4px] py-[3px] relative rounded-[11.5px] shrink-0 size-[23px]" data-node-id="I2987:33178;2975:22478">
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I2987:33178;2975:22479">
                            6
                          </p>
                        </div>
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="I2987:33178;2975:22480">
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I2987:33178;2975:22483">
                            Noise
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#f9f9f9] border border-[#f2f2f2] border-solid content-stretch flex flex-col h-[33px] items-start justify-center pl-[6px] pr-[15px] py-[5px] relative rounded-[10px] shrink-0" data-node-id="I2987:33178;2975:22486">
                      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I2987:33178;2975:22487">
                        <div className="bg-white border border-[#f2f2f2] border-solid content-stretch flex flex-col items-center justify-center px-[4px] py-[3px] relative rounded-[11.5px] shrink-0 size-[23px]" data-node-id="I2987:33178;2975:22488">
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I2987:33178;2975:22489">
                            3
                          </p>
                        </div>
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="I2987:33178;2975:22490">
                          <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I2987:33178;2975:22491">
                            Table space
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Hanalei:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-black w-full" data-node-id="I2987:33178;2975:22409">
                    <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal] text-[14px]">{`Notes: `}</span>
                    <span className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] text-[14px]">tables were pretty small and wasn’t that big of a fan of the ambience. didn’t really feel that comfy to be sitting in there imo</span>
                  </p>
                </div>
              </div>
              <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I2987:33178;2975:22413">
                2 weeks ago
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-start flex flex-wrap gap-[35px_16px] items-start relative shrink-0 w-[370px]" data-node-id="2987:24714">
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:24715">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24715;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame364} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24715;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24715;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24715;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24715;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24715;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24715;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24715;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24715;2958:23486">
                Encanto Cafe
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24715;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24715;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24715;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24715;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24715;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24715;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24715;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24715;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24715;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24715;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24715;2958:23495">
                  0.5 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24715;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24715;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24715;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24715;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24715;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24715;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24715;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24715;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24715;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:24716">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24716;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame365} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24716;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24716;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24716;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24716;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24716;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24716;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24716;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24716;2958:23486">
                Yun Tea
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24716;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24716;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24716;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24716;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24716;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24716;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24716;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24716;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24716;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24716;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24716;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24716;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24716;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24716;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24716;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24716;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24716;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24716;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24716;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24716;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:24717">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24717;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame366} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24717;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24717;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24717;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24717;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24717;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24717;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24717;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24717;2958:23486">
                Bird Rock
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24717;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24717;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24717;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24717;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24717;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24717;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24717;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24717;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24717;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24717;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24717;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24717;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24717;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24717;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24717;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24717;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24717;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24717;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24717;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24717;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:24718">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24718;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame507} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24718;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24718;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24718;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24718;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24718;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24718;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24718;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24718;2958:23486">
                Capital One
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24718;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24718;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24718;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24718;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24718;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24718;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24718;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24718;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24718;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24718;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24718;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24718;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24718;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24718;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24718;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24718;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24718;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24718;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24718;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24718;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center pb-[16px] relative shrink-0" data-node-id="2987:24719">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24719;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame367} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24719;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24719;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24719;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24719;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24719;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24719;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24719;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24719;2958:23486">
                Drift Cafe
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24719;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24719;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24719;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24719;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24719;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24719;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24719;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24719;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24719;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24719;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24719;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24719;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24719;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24719;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24719;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24719;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24719;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24719;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24719;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24719;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center pb-[16px] relative shrink-0" data-node-id="2987:24720">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:24720;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame368} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24720;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:24720;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:24720;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:24720;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:24720;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:24720;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24720;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:24720;2958:23486">
                Cafe 477
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:24720;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:24720;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:24720;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:24720;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:24720;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:24720;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:24720;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:24720;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:24720;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:24720;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24720;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:24720;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:24720;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:24720;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:24720;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:24720;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24720;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:24720;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:24720;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:24720;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-start flex flex-wrap gap-[35px_16px] items-start relative shrink-0 w-[370px]" data-node-id="2987:28848">
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:28849">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28849;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame369} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28849;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28849;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28849;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28849;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28849;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon6} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28849;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28849;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28849;2958:23486">
                Hinar Cafe
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28849;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28849;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28849;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28849;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28849;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28849;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28849;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28849;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28849;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28849;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28849;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28849;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28849;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28849;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28849;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28849;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28849;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28849;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28849;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28849;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:28850">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28850;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame370} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28850;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28850;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28850;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28850;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28850;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28850;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28850;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28850;2958:23486">
                Living Room
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28850;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28850;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28850;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28850;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28850;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28850;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28850;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28850;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28850;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28850;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28850;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28850;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28850;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28850;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28850;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28850;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28850;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28850;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28850;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28850;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:28851">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28851;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame371} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28851;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28851;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28851;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28851;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28851;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28851;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28851;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28851;2958:23486">
                Big City Bagel
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28851;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28851;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28851;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28851;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28851;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28851;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28851;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28851;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28851;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28851;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28851;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28851;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28851;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28851;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28851;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28851;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28851;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28851;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28851;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28851;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center relative shrink-0" data-node-id="2987:28852">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28852;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame372} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28852;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28852;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28852;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28852;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28852;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28852;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28852;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28852;2958:23486">
                Shaghf Cafe
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28852;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28852;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28852;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28852;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28852;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28852;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28852;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28852;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28852;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28852;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28852;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28852;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28852;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28852;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28852;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28852;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28852;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28852;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28852;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28852;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center pb-[16px] relative shrink-0" data-node-id="2987:28853">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28853;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame373} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28853;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28853;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28853;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28853;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28853;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28853;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28853;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28853;2958:23486">
                Selva Coffee
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28853;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28853;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28853;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28853;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28853;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28853;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28853;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28853;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28853;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28853;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28853;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28853;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28853;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28853;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28853;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28853;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28853;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28853;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28853;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28853;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[9px] items-center pb-[16px] relative shrink-0" data-node-id="2987:28854">
          <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col h-[154px] items-start px-[9px] py-[8px] relative rounded-[20px] shrink-0 w-[177px]" data-node-id="I2987:28854;2958:23479">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame374} />
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28854;2958:23480">
              <div className="bg-[#f8f8f8] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex items-center justify-center px-[11px] py-[2px] relative rounded-[20px] shrink-0" data-node-id="I2987:28854;2958:23481">
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[13px] text-black whitespace-nowrap" data-node-id="I2987:28854;2958:23482">
                  Busy
                </p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[19px]" data-node-id="I2987:28854;2958:23483" data-name="heart">
                <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I2987:28854;2958:23483;101:2286" data-name="Icon">
                  <div className="absolute inset-[-3.84%_-3.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-px items-start px-[5px] relative shrink-0 w-full" data-node-id="I2987:28854;2958:23484">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28854;2958:23485">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] max-w-[99px] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap" data-node-id="I2987:28854;2958:23486">
                Bopomofo
              </p>
              <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="I2987:28854;2958:23487">
                <div className="relative shrink-0 size-[16px]" data-node-id="I2987:28854;2958:23488" data-name="wifi-on">
                  <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I2987:28854;2958:23488;101:3141" data-name="Icon">
                    <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon2} />
                    </div>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2987:28854;2958:23489">
                  <div className="col-1 ml-0 mt-0 relative row-1 size-[10px]" data-node-id="I2987:28854;2958:23490">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                  </div>
                  <p className="col-1 font-['Inter:Bold',sans-serif] font-bold h-[6px] leading-[normal] ml-[3.2px] mt-[1.2px] not-italic relative row-1 text-[6px] text-black w-[3px]" data-node-id="I2987:28854;2958:23491">
                    P
                  </p>
                </div>
                <div className="relative shrink-0 size-[11px]" data-node-id="I2987:28854;2958:23492" data-name="plug-01">
                  <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I2987:28854;2958:23492;101:4649" data-name="Icon">
                    <div className="absolute inset-[-6.25%_-8.59%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I2987:28854;2958:23493">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="I2987:28854;2958:23494">
                <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28854;2958:23495">
                  6.7 mi
                </p>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I2987:28854;2958:23496">
                  <div className="relative shrink-0 size-[9px]" data-node-id="I2987:28854;2958:23497" data-name="star-02">
                    <div className="absolute inset-[10%_8.06%]" data-node-id="I2987:28854;2958:23497;101:5354" data-name="Icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7f7f7f] text-[12px] whitespace-nowrap" data-node-id="I2987:28854;2958:23498">
                    7.3
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I2987:28854;2958:23499">
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28854;2958:23500" data-name="Component 26">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent26} width="15" />
                </div>
                <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I2987:28854;2958:23501" data-name="Component 27">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgComponent27} width="15" />
                </div>
                <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-4px] px-[3px] py-[4px] relative rounded-[7.5px] shrink-0 size-[15px]" data-node-id="I2987:28854;2958:23502" data-name="Component 28">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[7.5px]">
                    <div className="absolute bg-[#f6f6f6] inset-0 rounded-[7.5px]" />
                    <img alt="" className="absolute max-w-none object-cover opacity-80 rounded-[7.5px] size-full" src={imgComponent28} />
                  </div>
                  <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[6px] text-white whitespace-nowrap" data-node-id="I2987:28854;2958:23502;2193:2774">
                    +4
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AmbiProfileFigma() {
  return (
    <div className="bg-white relative size-full" data-node-id="2958:19850" data-name="profile - activity">
      <ProfileTabs className="absolute content-stretch flex gap-[75px] h-[479px] items-start left-[20px] top-[301px] w-[1254px]" />
      <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col gap-[47px] h-[236px] items-center left-[calc(50%+0.5px)] py-[16px] top-[57px] w-[371px]" data-node-id="2958:19852">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-[370px]" data-node-id="2987:37448">
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="2987:37449">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="2987:37450">
              <div className="col-1 content-stretch flex gap-[16px] items-center ml-0 mt-0 relative row-1" data-node-id="2987:37451">
                <div className="relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[65px]" data-node-id="2987:37452" data-name="image 369">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[1000000px] size-full" src={imgImage369} />
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 w-[141px]" data-node-id="2987:37453">
                  <p className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal] relative shrink-0 text-[18px] text-black w-full" data-node-id="2987:37454">
                    Jeanna Hanken
                  </p>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[22px] relative shrink-0 text-[#959595] text-[14px] w-full" data-node-id="2987:37455">
                    Joined January 2025
                  </p>
                </div>
              </div>
              <div className="col-1 ml-[345px] mt-0 relative row-1 size-[24px]" data-node-id="2987:37456" data-name="settings">
                <div className="absolute inset-[12.5%]" data-node-id="I2987:37456;101:2472" data-name="Icon">
                  <div className="absolute inset-[-5.56%]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon8} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[40px] items-center justify-center leading-[22px] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="2987:37457">
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="2987:37458">
                <p className="font-['Hanken_Grotesk:Bold',sans-serif] relative shrink-0 text-[16px] text-black" data-node-id="2987:37459">
                  78
                </p>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[14px] text-center" data-node-id="2987:37460">
                  Friends
                </p>
              </div>
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="2987:37461">
                <p className="font-['Hanken_Grotesk:Bold',sans-serif] relative shrink-0 text-[16px] text-black" data-node-id="2987:37462">
                  39
                </p>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[14px] text-center" data-node-id="2987:37463">
                  Spots visited
                </p>
              </div>
              <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="2987:37464">
                <p className="font-['Hanken_Grotesk:Bold',sans-serif] relative shrink-0 text-[16px] text-black" data-node-id="2987:37465">
                  Bookworm
                </p>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] relative shrink-0 text-[#959595] text-[14px] text-center" data-node-id="2987:37466">
                  Level
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--scale\/500,20px)] items-start relative shrink-0" data-node-id="2958:19874">
          <SegmentedItem className="content-stretch flex flex-col gap-[var(--scale\/50,2px)] items-center relative shrink-0" />
          <div className="content-stretch flex flex-col gap-[var(--scale\/50,2px)] items-center relative shrink-0" data-node-id="I2958:19874;2221:3820" data-name="segmentedItem">
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/subheader,#999)] text-center whitespace-nowrap" data-node-id="I2958:19874;2221:3820;2221:3830">
              Spots visited
            </p>
            <div className="h-[3px] rounded-[4px] shrink-0 w-[41px]" data-node-id="I2958:19874;2221:3820;2221:3831" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--scale\/50,2px)] items-center relative shrink-0" data-node-id="I2958:19874;2221:3824">
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/subheader,#999)] text-center whitespace-nowrap" data-node-id="I2958:19874;2221:3824;2221:3830">
              Bookmarked
            </p>
            <div className="h-[3px] rounded-[4px] shrink-0 w-[41px]" data-node-id="I2958:19874;2221:3824;2221:3831" />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-white border-[#d9d9d9] border-solid border-t content-stretch flex flex-col h-[94px] items-center left-1/2 px-[40px] py-[15px] top-[780px] w-[402px]" data-node-id="3040:21406">
        <div className="content-stretch flex gap-[100px] items-center relative shrink-0" data-node-id="I3040:21406;3040:21296">
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[32px]" data-node-id="I3040:21406;3040:21293">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21406;3040:21277" data-name="home-04">
              <div className="absolute inset-[12.5%]" data-node-id="I3040:21406;3040:21277;2193:2968;101:2315" data-name="Icon">
                <div className="absolute inset-[-5.56%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon9} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21406;3040:21276">
              Home
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[41px]" data-node-id="I3040:21406;3040:21294">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21406;3040:21282" data-name="bell-02">
              <div className="absolute inset-[12.5%_16.67%]" data-node-id="I3040:21406;3040:21282;2193:2954;101:3170" data-name="Icon">
                <div className="absolute inset-[-5.56%_-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21406;3040:21281">
              Activity
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[34px]" data-node-id="I3040:21406;3040:21295">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21406;3040:21287" data-name="user-profile-02">
              <div className="absolute inset-[10%]" data-node-id="I3040:21406;3040:21287;2193:2961;101:4121" data-name="Icon">
                <div className="absolute inset-[-5.21%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black w-[min-content]" data-node-id="I3040:21406;3040:21286">
              Profile
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#fffefd] h-[59px] left-0 top-0 w-[402px]" data-node-id="2958:19875" data-name="Status Bar - iPhone">
        <div className="-translate-y-1/2 absolute h-[54px] left-0 right-[64.25%] top-1/2" data-node-id="I2958:19875;523:41289" data-name="Time">
          <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] inset-[33.96%_36.71%_25.3%_36.96%] leading-[22px] text-[17px] text-[color:var(--labels\/primary,black)] text-center whitespace-nowrap" data-node-id="I2958:19875;523:41290" style={{ fontVariationSettings: "'wdth' 100" }}>
            9:41
          </p>
        </div>
        <div className="-translate-y-1/2 absolute h-[54px] left-[64.25%] right-0 top-1/2" data-node-id="I2958:19875;523:41291" data-name="Levels">
          <div className="-translate-x-1/2 absolute bottom-[33.33%] contents left-[calc(50%+24.41px)] top-[42.59%]" data-node-id="I2958:19875;523:41292" data-name="Battery">
            <div className="-translate-x-1/2 absolute border border-[var(--labels\/primary,black)] border-solid bottom-[33.33%] left-[calc(50%+23.64px)] opacity-35 rounded-[4.3px] top-[42.59%] w-[25px]" data-node-id="I2958:19875;523:41293" data-name="Border" />
            <div className="-translate-x-1/2 absolute bottom-[41.01%] left-[calc(50%+37.81px)] top-[51.45%] w-[1.328px]" data-node-id="I2958:19875;523:41294" data-name="Cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
            </div>
            <div className="-translate-x-1/2 absolute bg-[var(--labels\/primary,black)] bottom-[37.04%] left-[calc(50%+23.64px)] rounded-[2.5px] top-[46.3%] w-[21px]" data-node-id="I2958:19875;523:41295" data-name="Capacity" />
          </div>
          <div className="-translate-x-1/2 absolute bottom-[33.4%] left-[calc(50%-4.98px)] top-[43.77%] w-[17.142px]" data-node-id="I2958:19875;523:41296" data-name="Wifi">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
          </div>
          <div className="-translate-x-1/2 absolute bottom-[33.77%] left-[calc(50%-30.65px)] top-[43.58%] w-[19.2px]" data-node-id="I2958:19875;523:41297" data-name="Cellular Connection">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
          </div>
        </div>
      </div>
      <HomeIndicator className="-translate-x-1/2 absolute bottom-0 h-[34px] left-[calc(50%-0.5px)] w-[401px]" />
    </div>
  );
}