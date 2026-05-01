'use client';

import type { CSSProperties } from "react";

const imgProperty1Selected = "/assets/c6b7c0f1ddcceda5be084d916adea36b243b4bd8.svg";
const imgEllipse105 = "/assets/97085bd4a4f562a570668927d2e8bc11471ec5b5.svg";
const imgIcon = "/assets/c4b46f2d16e0eeafcab32f8814c2ea17ef0dfafe.svg";
const imgIcon1 = "/assets/060886324bf28c76bc51ab20614fd4b1df68cf90.svg";
const imgIcon2 = "/assets/261f62658b30e7a401ce1233de84062c96b08a39.svg";
const imgIcon3 = "/assets/44093f9744204c3391fde6fcdc54c80a26ff3fac.svg";
const imgIcon4 = "/assets/c87a4513193b6f94ff40ee45ae32326067b80df3.svg";
const imgProperty1Small = "/assets/a649804d0796858f84ed250be452fa0c1faeee16.png";
const imgImage23 = "/assets/56c7ee2cbf272d56abba5d23f438d6f4f99f4dab.png";
const imgFrame408 = "/assets/ec457085e7596ad7175a0ec1382d4ac96cd1bdda.png";
const imgFrame409 = "/assets/594de4a37740a25e82773f5f0faacc8463184bbc.png";
const imgFriendCircle = "/assets/db11bb226738211c6bbf4cb2ff0d82c08ac1869b.png";
const imgFriendCircle1 = "/assets/352bf5d120af5bbe409bdc3c904fa67895da341e.png";
const imgFriendCircle2 = "/assets/7b97bcde58f552a9404580c264ef5a2c12a26463.png";
const imgFrame364 = "/assets/c0b8bb8d18f7b8420c3ccba46859562a847e09a9.png";
const imgFriendCircle3 = "/assets/b5937662dae98c6e1fbce8a9bc918314e1f54b9b.png";
const imgFriendCircle4 = "/assets/8cbbd397dd3fe2bea94656f72319d1767dee9a2d.png";
const imgFrame365 = "/assets/73d0c6138c93fa01f9332d2d2eb0b788078228fc.png";
const imgFriendCircle5 = "/assets/bd5ae45d29bf5b394a6ffd015e3a6ded2d23e7fa.png";
const imgFriendCircle6 = "/assets/0af84db678a7479b638503935c68e4fde83f6c31.png";
const imgFriendCircle7 = "/assets/a547b60fd359aff4858de9de664fb67466d8df94.png";
const imgFrame366 = "/assets/c9e96f3cc356c72e299312965ed23aa6f1c9c733.png";
const imgFriendCircle8 = "/assets/ab06742398c280d5b90d77b14794432afbb7087f.png";
const imgFriendCircle9 = "/assets/bd75c9666d8912b39828f5a65c95c460934a70b7.png";
const imgFrame367 = "/assets/876f212fff0e2f1998765e85b869a6515b264ff2.png";
const imgFriendCircle10 = "/assets/3fb8c99b8cc4de8e816271407764447a96762fa0.png";
const imgFrame368 = "/assets/4c18557ccc3459b940571cb00360d50416a4a22c.png";
const imgFriendCircle11 = "/assets/9c1dcb394d2831dd63e1931a78234b76b17c61d1.png";
const imgFrame369 = "/assets/d4f22e53a3835df931441a0e2ef440772d47f9e2.png";
const imgFrame370 = "/assets/6e3b37e550ddcc5c2560bf23db35048eef93262a.png";
const imgFrame371 = "/assets/073ce63c17b0183413bf97f7f416b9f82323f429.png";
const imgFriendCircle12 = "/assets/7be2c2d21fb191ab6d2eeda417b31fda470a4b3c.png";
const imgFriendCircle13 = "/assets/75dfd5783479c7a54be8fe1ed2e3668eab48e38d.png";
const imgFriendCircle14 = "/assets/35a1084e3bc741e57a71300be050adf8ec2be38e.png";
const imgIcon5 = "/assets/893f4bb3899cbd19f27463323a876ff6a8f57916.svg";
const imgIcon6 = "/assets/b6973b5807c4f9d6c515221c6e765ae0fd116550.svg";
const imgEllipse82 = "/assets/3871224b4b4a3813b2345e572a8c23d54cbf7942.svg";
const imgIcon7 = "/assets/14f4f92f35842d631e3493909a3991e5f8e01fbc.svg";
const imgIcon8 = "/assets/5f7c660e18524c0cb709d4dad04479c5126e50b7.svg";
const imgIcon9 = "/assets/fd4873aac7e9f76886f79e0926731e0dad6fd552.svg";
const imgIcon10 = "/assets/0dfdbbe6d18ce2c24ccd0092282402b7b79a5ccc.svg";
const imgEllipse83 = "/assets/6ca1964c27781e8f047b62caa6ff9120567a5427.svg";
const imgIcon11 = "/assets/8538d2e59f3e750e4074da2c3042d68d89646684.svg";
const imgIcon12 = "/assets/c747248c4cbb740bcdca5d903b8ca9929585ea81.svg";
const imgIcon13 = "/assets/6741091eccd41b5fa99021045896d0f36e5c2919.svg";
const imgIcon14 = "/assets/1a867d95097c62caa167a98200bc963c3d058636.svg";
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
type PreferenceButtonProps = {
  className?: string;
  label?: string;
  state?: "default";
};

function PreferenceButton({ className, label = "preferenceButton", state = "default" }: PreferenceButtonProps) {
  return (
    <button className={className || "bg-[var(--surface\\/page,white)] border border-[var(--border\\/rest,#e5e5e5)] border-solid content-stretch cursor-pointer flex items-center justify-center px-[var(--scale\\/500,20px)] py-[var(--scale\\/200,8px)] relative rounded-[var(--scale\\/1000,40px)]"} data-node-id="3362:25282">
      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] text-left whitespace-nowrap" data-node-id="3362:25281">
        {label}
      </p>
    </button>
  );
}
type RegularMcProps = {
  className?: string;
  property1?: "selected" | "not selected";
};

function RegularMc({ className, property1 = "selected" }: RegularMcProps) {
  if (property1 === "not selected") {
    return (
      <button className={className || "block cursor-pointer relative size-[20px]"} data-node-id="2921:8661" data-name="Property 1=not selected">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Selected} />
      </button>
    );
  }
  return (
    <div className={className || "relative size-[20px]"} data-node-id="2921:8659" data-name="Property 1=selected">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Selected} />
      <div className="absolute inset-[15%]" data-node-id="2921:8657">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse105} />
      </div>
    </div>
  );
}
type RecommendedProps = {
  className?: string;
  property1?: "recommendedon";
};

function Recommended({ className, property1 = "recommendedon" }: RecommendedProps) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="2975:21473">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Selected} />
      <div className="absolute inset-[15%]" data-node-id="2975:21475">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse105} />
      </div>
    </div>
  );
}

function AudioSettings({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="2967:23651" data-name="audio-settings-01">
      <div className="absolute inset-[10%]" data-node-id="2967:23652" data-name="Icon">
        <div className="absolute inset-[-5.21%]">
          <img alt="" className="block max-w-none size-full" src={imgIcon} />
        </div>
      </div>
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
type SearchAndFilterProps = {
  className?: string;
  property1?: "Default";
};

function SearchAndFilter({ className, property1 = "Default" }: SearchAndFilterProps) {
  return (
    <div className={className || "h-[56px] relative w-[402px]"} data-node-id="2967:29725">
      <div className="-translate-x-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_6.25px_rgba(0,0,0,0.25)] flex flex-col h-[56px] items-center left-1/2 px-[28px] py-[16px] rounded-[50px] top-0 w-[370px]" data-node-id="2967:29716">
        <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="2967:29717">
          <div className="content-stretch flex gap-[6px] items-end relative shrink-0 w-[215.5px]" data-node-id="2967:29718">
            <div className="relative shrink-0 size-[24px]" data-node-id="2967:29719" data-name="search-01">
              <div className="absolute inset-[15%]" data-node-id="I2967:29719;101:2464" data-name="Icon">
                <div className="absolute inset-[-5.95%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#606060] text-[16px] whitespace-nowrap" data-node-id="2967:29720">
              Search for cafes
            </p>
          </div>
          <AudioSettings className="relative shrink-0 size-[24px]" />
        </div>
      </div>
    </div>
  );
}
type HeartProps = {
  className?: string;
  state?: "default";
  type?: "small";
};

function Heart({ className, state = "default", type = "small" }: HeartProps) {
  return (
    <div className={className || "relative size-[19px]"} data-node-id="3394:8536">
      <div className="absolute inset-0 overflow-clip" data-node-id="3394:8526" data-name="heart">
        <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I3394:8526;101:2286" data-name="Icon">
          <div className="absolute inset-[-3.84%_-3.28%]">
            <img alt="" className="block max-w-none size-full" src={imgIcon2} />
          </div>
        </div>
      </div>
    </div>
  );
}
type UserIconProps = {
  className?: string;
  type?: "default" | "not filled";
};

function UserIcon({ className, type = "default" }: UserIconProps) {
  const isNotFilled = type === "not filled";
  return (
    <div className={className || "h-[11px] relative w-[8px]"} id={isNotFilled ? "node-3365_25381" : "node-3365_25376"}>
      <div className="absolute inset-[10%]" id={isNotFilled ? "node-3365_25382" : "node-3365_25375"} data-name="Icon">
        <div className="absolute inset-[-11.36%_-15.63%]">
          <img alt="" className="block max-w-none size-full" src={isNotFilled ? imgIcon4 : imgIcon3} />
        </div>
      </div>
    </div>
  );
}
type CardTagProps = {
  className?: string;
  state?: "1 person";
  type?: "big" | "small";
};

function CardTag({ className, state = "1 person", type = "small" }: CardTagProps) {
  const is1PersonAndBig = state === "1 person" && type === "big";
  return (
    <div className={className || `${String.raw`bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] `}${is1PersonAndBig ? "h-[26px] w-[53px]" : ""}`} id={is1PersonAndBig ? "node-3394_8624" : "node-3365_25405"}>
      <UserIcon className={`relative shrink-0 ${is1PersonAndBig ? "h-[14px] w-[10px]" : "h-[9px] w-[6px]"}`} />
      <UserIcon className={`relative shrink-0 ${is1PersonAndBig ? "h-[14px] w-[9px]" : "h-[9px] w-[6px]"}`} type="not filled" />
      <UserIcon className={`relative shrink-0 ${is1PersonAndBig ? "h-[14px] w-[10px]" : "h-[9px] w-[6px]"}`} type="not filled" />
    </div>
  );
}
type FriendCircleProps = {
  className?: string;
  property1?: "small";
};

function FriendCircle({ className, property1 = "small" }: FriendCircleProps) {
  return (
    <div className={className || "relative size-[15px]"} data-node-id="3368:25458">
      <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgProperty1Small} width="15" />
    </div>
  );
}

function SubheaderIcon({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="3362:19931" data-name="subheaderIcon">
      <div className="absolute inset-0 rounded-[4px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.2)]" data-node-id="3362:19925" data-name="image 23">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[4px]">
          <img alt="" className="absolute h-full left-[-38.31%] max-w-none top-0 w-[176.82%]" src={imgImage23} />
        </div>
      </div>
    </div>
  );
}

export function AmbiHomeFigma() {
  return (
    <div className="bg-[#fffefe] relative size-full" data-node-id="2909:17890" data-name="landing page">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col h-[780px] items-center left-[calc(50%+0.5px)] pb-[16px] pt-[146px] top-[calc(50%-47px)] w-[375px]" data-node-id="2921:8358">
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-node-id="3202:19651">
          <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="3548:18439">
            <div className="content-stretch flex flex-col gap-[var(--scale\/100,4px)] items-start relative shrink-0 w-full" data-node-id="I3548:18439;3424:8984" data-name="Label">
              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0 w-full" data-node-id="I3548:18439;3424:8984;3362:24947">
                <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--h6\/line-height,24px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--h6\/font-size,20px)] whitespace-nowrap" data-node-id="I3548:18439;3424:8984;3362:19962">
                  Quiet Cafes to Lock In
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--scale\/200,8px)] h-[20px] items-center pl-[var(--scale\/50,2px)] relative shrink-0 w-full" data-node-id="I3548:18439;3424:8984;3362:19963">
                <SubheaderIcon className="relative shrink-0 size-[16px]" />
                <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-md\/font-size,14px)] whitespace-nowrap" data-node-id="I3548:18439;3424:8984;3362:19963;3362:19926">
                  Upcoming presentation in 5 days
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-center relative shrink-0 w-full" data-node-id="I3548:18439;3424:8946" data-name="cafeCard">
              <div className="content-stretch flex flex-col h-[275px] items-start p-[var(--scale\/400,16px)] relative rounded-[20px] shrink-0 w-full" data-node-id="I3548:18439;3424:8946;3421:8796">
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px]">
                  <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgFrame408} />
                  <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgFrame409} />
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18439;3424:8946;3421:8797">
                  <CardTag className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] h-[26px] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0 w-[53px]" type="big" />
                  <div className="relative shrink-0 size-[26px]" data-node-id="I3548:18439;3424:8946;3421:8799" data-name="heart">
                    <div className="absolute inset-0 overflow-clip" data-node-id="I3548:18439;3424:8946;3421:8799;3394:8845" data-name="heart">
                      <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I3548:18439;3424:8946;3421:8799;3394:8845;101:2286" data-name="Icon">
                        <div className="absolute inset-[-2.81%_-2.4%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--scale\/100,4px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3548:18439;3424:8946;3434:38391" data-name="cardInfo">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855" data-name="cardName">
                  <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[207px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20445">
                    Encanto Cafe
                  </p>
                  <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20446">
                    <div className="relative shrink-0 size-[20px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20447" data-name="wifi-on">
                      <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20447;101:3141" data-name="Icon">
                        <div className="absolute inset-[-7.5%_-5%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon6} />
                        </div>
                      </div>
                    </div>
                    <div className="relative shrink-0 size-[12px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20448">
                      <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20448;3365:25351">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                      </div>
                      <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[8px] text-[color:var(--text\/body,black)]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20448;3365:25352">
                        P
                      </p>
                    </div>
                    <div className="relative shrink-0 size-[14px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20449" data-name="plug-01">
                      <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8855;3394:20449;101:4649" data-name="Icon">
                        <div className="absolute inset-[-5.8%_-7.98%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856" data-name="Card Cafe Secondary Info">
                  <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25355">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-sm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-sm\/font-size,14px)] whitespace-nowrap" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25356">
                      0.5 mi
                    </p>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25357">
                      <div className="relative shrink-0 size-[9px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25358" data-name="star-02">
                        <div className="absolute inset-[10%_8.06%]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25358;101:5354" data-name="Icon">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                        </div>
                      </div>
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-sm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-sm\/font-size,14px)] whitespace-nowrap" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25359">
                        7.3
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3365:25360">
                    <div className="mr-[-4px] relative shrink-0 size-[20px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3368:25461" data-name="Friend Circle">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgFriendCircle} width="20" />
                    </div>
                    <div className="mr-[-4px] relative shrink-0 size-[20px]" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3434:38859" data-name="Friend Circle">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgFriendCircle1} width="20" />
                    </div>
                    <div className="content-stretch flex flex-col gap-[10px] h-[20px] items-start justify-center mr-[-4px] px-[2px] py-[4px] relative shrink-0" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3434:40642">
                      <div className="absolute left-0 size-[20px] top-0" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3434:40643" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgFriendCircle2} width="20" />
                      </div>
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[8px] text-[color:var(--surface\/page,white)] whitespace-pre" data-node-id="I3548:18439;3424:8946;3434:38391;3394:8856;3434:40644">{`  +3`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2921:8254">
            <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-node-id="2911:17999">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap" data-node-id="2911:18000">
                You recently visited
              </p>
              <div className="relative shrink-0 size-[24px]" data-node-id="2911:18001" data-name="chevron-right">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[10px] items-center justify-center left-[calc(50%+0.5px)] top-1/2 w-[5px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as CSSProperties}>
                  <div className="flex-none rotate-90">
                    <div className="h-[5px] relative w-[10px]" data-node-id="I2911:18001;101:2045" data-name="Icon">
                      <div className="absolute inset-[-15%_-7.5%]">
                        <img alt="" className="block max-w-none size-full" src={imgIcon9} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[200px] relative shrink-0 w-full" data-node-id="3308:14851">
              <div className="absolute content-stretch flex gap-[12px] items-center left-0 overflow-x-auto overflow-y-clip top-0 w-[375px]" data-node-id="2911:18203">
                <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3548:18726" data-name="cafeCard">
                  <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3548:18726;3421:8850">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame364} />
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18726;3421:8851">
                      <CardTag className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" />
                      <Heart className="relative shrink-0 size-[19px]" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3548:18726;3421:8857" data-name="cardInfo">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18726;3421:8857;3368:25477" data-name="cardName">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25347">
                        Yun Tea
                      </p>
                      <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25348">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                          <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                            <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                              <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 size-[10px]" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25431">
                          <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25431;3365:25351">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse83} />
                          </div>
                          <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[6px] text-[color:var(--text\/body,black)]" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25431;3365:25352">
                            P
                          </p>
                        </div>
                        <div className="relative shrink-0 size-[11px]" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                          <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3548:18726;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                            <div className="absolute inset-[-6.25%_-8.59%]">
                              <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18726;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                      <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42109">
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42110">
                          1.3 mi
                        </p>
                        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42111">
                          <div className="relative shrink-0 size-[9px]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42112" data-name="star-02">
                            <div className="absolute inset-[10%_8.06%]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42113">
                            8.6
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42114">
                        <FriendCircle className="mr-[-4px] relative shrink-0 size-[15px]" />
                        <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle3} width="15" />
                        </div>
                        <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42126">
                          <div className="absolute left-0 size-[15px] top-0" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle4} width="15" />
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3548:18726;3421:8857;3368:25464;3434:42119">
                            +18
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3548:18652" data-name="cafeCard">
                  <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3548:18652;3421:8850">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame365} />
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18652;3421:8851">
                      <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/25,0px)] items-center justify-center px-[8px] py-[var(--scale\/25,1px)] relative rounded-[20px] shrink-0" data-node-id="I3548:18652;3421:8852" data-name="cardTag">
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18652;3421:8852;3365:25414">
                          Not open
                        </p>
                      </div>
                      <Heart className="relative shrink-0 size-[19px]" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3548:18652;3421:8857" data-name="cardInfo">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18652;3421:8857;3368:25477" data-name="cardName">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25347">
                        Java Earth
                      </p>
                      <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25348">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                          <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                            <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                              <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 size-[10px]" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25431">
                          <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25431;3365:25351">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse83} />
                          </div>
                          <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[6px] text-[color:var(--text\/body,black)]" data-node-id="I3548:18652;3421:8857;3368:25477;3365:25431;3365:25352">
                            P
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18652;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                      <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42109">
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42110">
                          4.9 mi
                        </p>
                        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42111">
                          <div className="relative shrink-0 size-[9px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42112" data-name="star-02">
                            <div className="absolute inset-[10%_8.06%]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42113">
                            7.4
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42114">
                        <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle5} width="15" />
                        </div>
                        <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle6} width="15" />
                        </div>
                        <div className="content-stretch flex flex-col gap-[10px] items-end mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42126">
                          <div className="absolute left-0 size-[15px] top-0" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle7} width="15" />
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3548:18652;3421:8857;3368:25464;3434:42119">
                            +2
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3548:18537" data-name="cafeCard">
                  <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3548:18537;3421:8850">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame366} />
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18537;3421:8851">
                      <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" data-node-id="I3548:18537;3421:8852" data-name="cardTag">
                        <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                        <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                        <UserIcon className="h-[9px] relative shrink-0 w-[6px]" type="not filled" />
                      </div>
                      <Heart className="relative shrink-0 size-[19px]" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3548:18537;3421:8857" data-name="cardInfo">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18537;3421:8857;3368:25477" data-name="cardName">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25347">
                        Drift Cafe
                      </p>
                      <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25348">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                          <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                            <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                              <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                            </div>
                          </div>
                        </div>
                        <div className="relative shrink-0 size-[10px]" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25431">
                          <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25431;3365:25351">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse83} />
                          </div>
                          <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[6px] text-[color:var(--text\/body,black)]" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25431;3365:25352">
                            P
                          </p>
                        </div>
                        <div className="relative shrink-0 size-[11px]" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                          <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3548:18537;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                            <div className="absolute inset-[-6.25%_-8.59%]">
                              <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3548:18537;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                      <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42109">
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42110">
                          6.7 mi
                        </p>
                        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42111">
                          <div className="relative shrink-0 size-[9px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42112" data-name="star-02">
                            <div className="absolute inset-[10%_8.06%]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42113">
                            7.3
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42114">
                        <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle8} width="15" />
                        </div>
                        <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                        </div>
                        <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42126">
                          <div className="absolute left-0 size-[15px] top-0" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle4} width="15" />
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3548:18537;3421:8857;3368:25464;3434:42119">
                            +18
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2921:8253">
            <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-node-id="2911:17986">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap" data-node-id="2911:17982">
                Popular cafes in La Jolla
              </p>
              <div className="relative shrink-0 size-[24px]" data-node-id="2911:17983" data-name="chevron-right">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[10px] items-center justify-center left-[calc(50%+0.5px)] top-1/2 w-[5px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as CSSProperties}>
                  <div className="flex-none rotate-90">
                    <div className="h-[5px] relative w-[10px]" data-node-id="I2911:17983;101:2045" data-name="Icon">
                      <div className="absolute inset-[-15%_-7.5%]">
                        <img alt="" className="block max-w-none size-full" src={imgIcon9} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-x-auto overflow-y-clip relative shrink-0 w-full" data-node-id="2911:18169">
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3549:28695" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3549:28695;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame367} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28695;3421:8851">
                    <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/25,0px)] items-center justify-center px-[8px] py-[var(--scale\/25,1px)] relative rounded-[20px] shrink-0" data-node-id="I3549:28695;3421:8852" data-name="cardTag">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28695;3421:8852;3365:25414">
                        Not open
                      </p>
                    </div>
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3549:28695;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28695;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25347">
                      Pinpoint Cafe
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3549:28695;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28695;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42110">
                        1.2 mi
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42113">
                          8.0
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle3} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle10} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3549:28695;3421:8857;3368:25464;3434:42119">
                          +16
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3549:28572" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3549:28572;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame368} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28572;3421:8851">
                    <CardTag className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" />
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3549:28572;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28572;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25347">
                      The Forum
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[10px]" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25431">
                        <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25431;3365:25351">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse83} />
                        </div>
                        <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[6px] text-[color:var(--text\/body,black)]" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25431;3365:25352">
                          P
                        </p>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3549:28572;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28572;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42110">
                        0.3 mi
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42113">
                          8.4
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle8} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle11} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3549:28572;3421:8857;3368:25464;3434:42119">
                          +12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3549:28645" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3549:28645;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame369} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28645;3421:8851">
                    <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" data-node-id="I3549:28645;3421:8852" data-name="cardTag">
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                    </div>
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3549:28645;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28645;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25347">
                      Mom’s Cafe
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3549:28645;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3549:28645;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42110">
                        2.3 mi
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42113">
                          7.3
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle3} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle10} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3549:28645;3421:8857;3368:25464;3434:42119">
                          +16
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start pb-[16px] relative shrink-0 w-full" data-node-id="2921:8255">
            <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-node-id="2921:8256">
              <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black whitespace-nowrap" data-node-id="2921:8257">
                Explore cafes in North Park
              </p>
              <div className="relative shrink-0 size-[24px]" data-node-id="2921:8258" data-name="chevron-right">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[10px] items-center justify-center left-[calc(50%+0.5px)] top-1/2 w-[5px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as CSSProperties}>
                  <div className="flex-none rotate-90">
                    <div className="h-[5px] relative w-[10px]" data-node-id="I2921:8258;101:2045" data-name="Icon">
                      <div className="absolute inset-[-15%_-7.5%]">
                        <img alt="" className="block max-w-none size-full" src={imgIcon9} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center overflow-x-auto overflow-y-clip relative shrink-0 w-full" data-node-id="2921:8259">
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3550:28867" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3550:28867;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame370} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28867;3421:8851">
                    <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" data-node-id="I3550:28867;3421:8852" data-name="cardTag">
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" type="not filled" />
                    </div>
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3550:28867;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28867;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25347">
                      Copa Vida Cafe
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3550:28867;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28867;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42110">
                        6.7 mi
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42113">
                          7.3
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle5} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle11} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3550:28867;3421:8857;3368:25464;3434:42119">
                          +12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0 w-[164px]" data-node-id="3550:28910" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-full" data-node-id="I3550:28910;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame371} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28910;3421:8851">
                    <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/25,0px)] items-center justify-center px-[8px] py-[var(--scale\/25,1px)] relative rounded-[20px] shrink-0" data-node-id="I3550:28910;3421:8852" data-name="cardTag">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28910;3421:8852;3365:25414">
                        Not open
                      </p>
                    </div>
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-full" data-node-id="I3550:28910;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28910;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25347">
                      Up2You Cafe
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[10px]" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25431">
                        <div className="-translate-y-1/2 absolute aspect-[8/8] left-0 right-0 top-1/2" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25431;3365:25351">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse83} />
                        </div>
                        <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[12%_38%_28%_32%] leading-[normal] not-italic text-[6px] text-[color:var(--text\/body,black)]" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25431;3365:25352">
                          P
                        </p>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3550:28910;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28910;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42110">
                        7.2 mi
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42113">
                          7.2
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle5} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle9} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle11} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3550:28910;3421:8857;3368:25464;3434:42119">
                          +12
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="3550:28784" data-name="cafeCard">
                <div className="content-stretch drop-shadow-[0px_0px_1.95px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] h-[154px] items-start px-[var(--scale\/200,8px)] py-[8px] relative rounded-[var(--scale\/500,20px)] shrink-0 w-[164px]" data-node-id="I3550:28784;3421:8850">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[var(--scale\/500,20px)] size-full" src={imgFrame366} />
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28784;3421:8851">
                    <div className="bg-[var(--surface\/page,white)] content-stretch drop-shadow-[0px_4px_3.65px_rgba(0,0,0,0.25)] flex gap-[var(--scale\/50,2px)] items-center justify-center px-[8px] py-[var(--scale\/100,4px)] relative rounded-[20px] shrink-0" data-node-id="I3550:28784;3421:8852" data-name="cardTag">
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" />
                      <UserIcon className="h-[9px] relative shrink-0 w-[6px]" type="not filled" />
                    </div>
                    <Heart className="relative shrink-0 size-[19px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--scale\/25,1px)] items-start px-[var(--scale\/100,4px)] relative shrink-0 w-[164px]" data-node-id="I3550:28784;3421:8857" data-name="cardInfo">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28784;3421:8857;3368:25477" data-name="cardName">
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] leading-[var(--paragraph-md\/line-height,20px)] max-w-[99px] overflow-hidden relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] text-ellipsis whitespace-nowrap" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25347">
                      Drift Cafe
                    </p>
                    <div className="content-stretch flex gap-[var(--scale\/100,4px)] items-center relative shrink-0" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25348">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25349" data-name="wifi-on">
                        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25349;101:3141" data-name="Icon">
                          <div className="absolute inset-[-8.12%_-5.42%_-8.13%_-5.42%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon10} />
                          </div>
                        </div>
                      </div>
                      <div className="relative shrink-0 size-[11px]" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25353" data-name="plug-01">
                        <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3550:28784;3421:8857;3368:25477;3365:25353;101:4649" data-name="Icon">
                          <div className="absolute inset-[-6.25%_-8.59%]">
                            <img alt="" className="block max-w-none size-full" src={imgIcon11} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I3550:28784;3421:8857;3368:25464" data-name="Card Cafe Secondary Info">
                    <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-center relative shrink-0" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42109">
                      <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[0] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42110">
                        <span className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[var(--paragraph-xsm\/line-height,16px)] not-italic">7.4</span>
                        <span className="leading-[var(--paragraph-xsm\/line-height,16px)]">{` mi`}</span>
                      </p>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42111">
                        <div className="relative shrink-0 size-[9px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42112" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42112;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
                          </div>
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[color:var(--text\/subheader,#999)] text-[length:var(--paragraph-xsm\/font-size,12px)] whitespace-nowrap" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42113">
                          7.5
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex h-[15px] items-center justify-end pr-[4px] relative shrink-0 w-[37px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42114">
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42115" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle12} width="15" />
                      </div>
                      <div className="mr-[-4px] relative shrink-0 size-[15px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42116" data-name="Friend Circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle13} width="15" />
                      </div>
                      <div className="content-stretch flex flex-col gap-[10px] items-start mr-[-4px] px-px relative shrink-0 size-[15px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42126">
                        <div className="absolute left-0 size-[15px] top-0" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42118" data-name="Friend Circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="15" src={imgFriendCircle14} width="15" />
                        </div>
                        <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] h-[11px] leading-[var(--paragraph-xsm\/line-height,16px)] relative shrink-0 text-[7px] text-[color:var(--surface\/page,white)] w-[12px]" data-node-id="I3550:28784;3421:8857;3368:25464;3434:42119">
                          +10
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
      <div hidden className="-translate-x-1/2 absolute bg-white border-[#d9d9d9] border-solid border-t bottom-0 content-stretch flex flex-col h-[94px] items-center left-1/2 px-[40px] py-[15px] w-[402px]" data-node-id="3040:21316">
        <div className="content-stretch flex gap-[100px] items-center relative shrink-0" data-node-id="I3040:21316;3040:21296">
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[32px]" data-node-id="I3040:21316;3040:21293">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21316;3040:21277" data-name="home-04">
              <div className="absolute inset-[12.5%]" data-node-id="I3040:21316;3040:21277;2193:2968;101:2315" data-name="Icon">
                <div className="absolute inset-[-5.56%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon12} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black w-[min-content]" data-node-id="I3040:21316;3040:21276">
              Home
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[41px]" data-node-id="I3040:21316;3040:21294">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21316;3040:21282" data-name="bell-02">
              <div className="absolute inset-[12.5%_16.67%]" data-node-id="I3040:21316;3040:21282;2193:2954;101:3170" data-name="Icon">
                <div className="absolute inset-[-5.56%_-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon13} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21316;3040:21281">
              Activity
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[34px]" data-node-id="I3040:21316;3040:21295">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21316;3040:21287" data-name="user-profile-02">
              <div className="absolute inset-[10%]" data-node-id="I3040:21316;3040:21287;2193:2961;101:4121" data-name="Icon">
                <div className="absolute inset-[-5.21%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon14} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21316;3040:21286">
              Profile
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col h-[86px] items-start left-px pb-[18px] pt-[12px] px-[16px] top-[55px] w-[401px]" data-node-id="2975:21652">
        <SearchAndFilter className="h-[56px] relative shrink-0 w-full" />
      </div>
      <div className="-translate-x-1/2 absolute bg-white blur-[1.5px] h-[57px] left-1/2 overflow-clip top-0 w-[402px]" data-node-id="2909:17891">
        <div className="absolute bg-[#fffefd] h-[59px] left-0 top-0 w-[402px]" data-node-id="2909:17892" data-name="Status Bar - iPhone">
          <div className="-translate-y-1/2 absolute h-[54px] left-0 right-[64.25%] top-1/2" data-node-id="I2909:17892;523:41289" data-name="Time">
            <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] inset-[33.96%_36.71%_25.3%_36.96%] leading-[22px] text-[17px] text-[color:var(--labels\/primary,black)] text-center whitespace-nowrap" data-node-id="I2909:17892;523:41290" style={{ fontVariationSettings: "'wdth' 100" }}>
              9:41
            </p>
          </div>
          <div className="-translate-y-1/2 absolute h-[54px] left-[64.25%] right-0 top-1/2" data-node-id="I2909:17892;523:41291" data-name="Levels">
            <div className="-translate-x-1/2 absolute bottom-[33.33%] contents left-[calc(50%+24.41px)] top-[42.59%]" data-node-id="I2909:17892;523:41292" data-name="Battery">
              <div className="-translate-x-1/2 absolute border border-[var(--labels\/primary,black)] border-solid bottom-[33.33%] left-[calc(50%+23.64px)] opacity-35 rounded-[4.3px] top-[42.59%] w-[25px]" data-node-id="I2909:17892;523:41293" data-name="Border" />
              <div className="-translate-x-1/2 absolute bottom-[41.01%] left-[calc(50%+37.81px)] top-[51.45%] w-[1.328px]" data-node-id="I2909:17892;523:41294" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="-translate-x-1/2 absolute bg-[var(--labels\/primary,black)] bottom-[37.04%] left-[calc(50%+23.64px)] rounded-[2.5px] top-[46.3%] w-[21px]" data-node-id="I2909:17892;523:41295" data-name="Capacity" />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.4%] left-[calc(50%-4.98px)] top-[43.77%] w-[17.142px]" data-node-id="I2909:17892;523:41296" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.77%] left-[calc(50%-30.65px)] top-[43.58%] w-[19.2px]" data-node-id="I2909:17892;523:41297" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
          </div>
        </div>
      </div>
      <HomeIndicator className="-translate-x-1/2 absolute bottom-0 h-[34px] left-[calc(50%-0.5px)] w-[401px]" />
    </div>
  );
}