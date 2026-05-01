'use client';

import type { CSSProperties } from "react";

const imgEllipse103 = "/assets/1f192a50e879d14c9cfb585da8d90385012d7b4b.svg";
const imgEllipse102 = "/assets/f427071c297f285140701bb57e80d7da24812817.svg";
const imgComponent105 = "/assets/71d4b8a854622c8dca38f8feb85ea443961ea484.svg";
const imgIcon = "/assets/6b43c5f757274183fe13364c349ba1e4d437902c.svg";
const imgEllipse101 = "/assets/2c1f5988d6c3cf11d51f7f4ab58f3c0b13710144.svg";
const imgUnion = "/assets/0434f80f62d094b36cca25d512d0e7054cc72ddc.svg";
const imgEllipse99 = "/assets/49debff410ff2a41ba9ae009791bd5da20fb9ba2.png";
const imgRectangle308 = "/assets/594de4a37740a25e82773f5f0faacc8463184bbc.png";
const imgFrame415 = "/assets/c3342fa6514e52746491735dcef8caed49303125.png";
const imgComponent61 = "/assets/336d890dc5a0936a2bbca3c6618140fa32a776f6.png";
const imgComponent62 = "/assets/12ceb67f3f7f1a5bc67720d52ae9b3b43ade00e5.png";
const imgComponent63 = "/assets/020bf27efbdd50dcefd1c073f62940434969f3bd.png";
const imgImage369 = "/assets/5aab5459786b226d5d70e39a1dfa0e817fee1e4d.png";
const imgImage370 = "/assets/7b42a429df9aff6087ba5b07c5c27e503d99d60f.png";
const imgFrame506 = "/assets/f75dc4277de8f9bca186662d578407130e7e6bc6.png";
const imgImage371 = "/assets/f23eb893348f59a0eef3df0739393d997b419cfd.png";
const imgImage372 = "/assets/d495770d0267cedae5b16251917058b823da7c94.png";
const imgFrame507 = "/assets/18feca02126c8f7154464ddcb21b1b180522eb87.png";
const imgFrame508 = "/assets/1dd8adef678c3243b47164404920d9cc930f3440.png";
const imgImage373 = "/assets/d0400c167c2b5599f72e19a01b70f51fb477fb65.png";
const imgFrame509 = "/assets/af577e822d70b2ede0c938757cbab8876123e32a.png";
const imgEllipse98 = "/assets/0175a9d599b4be89a1138103216eab80a0f651e1.svg";
const imgIcon1 = "/assets/629656276b2ab8482ac0951d100b607e57c6b3b1.svg";
const imgIcon2 = "/assets/0e46ca1d154961deaaec526598effa337ef67cdc.svg";
const imgIcon3 = "/assets/5174745e111dfabdf9d96ec1acce0723065262f3.svg";
const imgIcon4 = "/assets/233c1ec9a6b844090e4f8ce884c7962c07ff10e3.svg";
const imgSeating = "/assets/0891e5c441c4b964bcf1f52eefcf99cef28e4400.svg";
const imgIcon5 = "/assets/373f6fcd104db6f4f1db0b81b84c222078b055f4.svg";
const imgEllipse82 = "/assets/e916f61d942c878bd14b487529271fdbf93a5cc7.svg";
const imgToilet = "/assets/e7a7df3b61f59592a03e81b58ecf1f7b95ea6c17.svg";
const imgIcon6 = "/assets/dada26d8e0621358805ef7b7bf014cddb65caf41.svg";
const imgCap = "/assets/1c20d2f006ef96ab88d90905d9706f0a2dd86b7e.svg";
const imgWifi = "/assets/6c7b4c2ac95579b49aded47ad36cf1254ee8725e.svg";
const imgCellularConnection = "/assets/cb6de852323d113519b7831622db575e7b7f3d4c.svg";
const imgIcon7 = "/assets/c747248c4cbb740bcdca5d903b8ca9929585ea81.svg";
const imgIcon8 = "/assets/6741091eccd41b5fa99021045896d0f36e5c2919.svg";
const imgIcon9 = "/assets/1a867d95097c62caa167a98200bc963c3d058636.svg";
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

function Rectangle({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white h-px relative w-[361px]"} data-node-id="2205:4440">
      <div className="absolute bg-[#eaeaea] inset-0" data-node-id="2191:2528" />
    </div>
  );
}
type FrameProps = {
  className?: string;
  property1?: "Default";
};

function Frame({ className, property1 = "Default" }: FrameProps) {
  return (
    <div className={className || "overflow-clip relative size-[15px]"} data-node-id="2341:8817">
      <div className="absolute inset-[33.33%]" data-node-id="2341:8804">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse103} />
      </div>
      <div className="absolute inset-[26.67%]" data-node-id="2341:8805">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse102} />
      </div>
    </div>
  );
}
type InfoTagProps = {
  className?: string;
  state?: "Default";
};

function InfoTag({ className, state = "Default" }: InfoTagProps) {
  return (
    <div className={className || "bg-[var(--surface\\/page,white)] border border-[var(--border\\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\\/300,12px)] py-[var(--scale\\/200,8px)] relative rounded-[10px]"} data-node-id="3409:8746">
      <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="3409:8740" data-name="tagInfo">
        <div className="relative shrink-0 size-[23px]" data-node-id="I3409:8740;3409:8734" data-name="Component 105">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
          <div className="absolute inset-[17.24%_15.52%_13.79%_15.52%]" data-node-id="I3409:8740;3409:8734;3409:8655" data-name="plug-01">
            <div className="absolute inset-[10.42%_20.99%_9.58%_20.83%]" data-node-id="I3409:8740;3409:8734;3409:8655;101:4649" data-name="Icon">
              <div className="absolute inset-[-5.91%_-8.13%]">
                <img alt="" className="block max-w-none size-full" src={imgIcon} />
              </div>
            </div>
          </div>
        </div>
        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3409:8740;3409:8650">
          Outlets
        </p>
      </div>
    </div>
  );
}
type AddButtonProps = {
  className?: string;
  property1?: "notadded";
};

function AddButton({ className, property1 = "notadded" }: AddButtonProps) {
  return (
    <div className={className || "relative size-[22px]"} data-node-id="2987:22316">
      <div className="absolute aspect-[26/26] left-0 right-0 top-0" data-node-id="2987:22307">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse101} />
      </div>
      <div className="absolute inset-[21.43%]" data-node-id="2987:22308" data-name="Union">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
      </div>
    </div>
  );
}

export function AmbiCafeFigma() {
  return (
    <div className="bg-[#fffefe] relative size-full" data-node-id="2948:18237" data-name="encanto cafe inside page">
      <div className="absolute content-stretch flex flex-col h-[854px] items-center left-[14px] pt-[147px] top-[-74px] w-[374px]" data-node-id="2987:39933">
        <div className="content-stretch flex flex-col gap-[39px] items-start relative shrink-0 w-full" data-node-id="3202:19652">
          <div className="content-stretch flex flex-col gap-[21px] items-start relative shrink-0 w-full" data-node-id="2987:39932">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="2987:39931">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2948:18492">
                <div className="blur-[4px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18493" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18493;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[6px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18494" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18494;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[8px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18495" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18495;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[4px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18496" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18496;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[6px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18497" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18497;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[8px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18498" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18498;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[4px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18499" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18499;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[6px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18500" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18500;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[8px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18501" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18501;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[4px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18502" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18502;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[6px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18503" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18503;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="blur-[8px] col-1 h-[316px] ml-0 mt-0 relative row-1 w-[373.275px]" data-node-id="2948:18504" data-name="Mask group">
                  <div className="-translate-y-1/2 absolute aspect-[510/510] flex items-center justify-center left-[-29.37%] right-[-29.37%] top-1/2" style={{ containerType: "size" }}>
                    <div className="flex-none h-[100cqh] rotate-180 w-[100cqw]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[111px_118px] mask-size-[378px_364px] relative size-full" data-node-id="I2948:18504;2255:5573" style={{ maskImage: `url('${imgEllipse98}')` }}>
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="592.5" src={imgEllipse99} width="592.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-1 h-[311px] ml-[2px] mt-[2px] relative rounded-[20px] row-1 w-[370px]" data-node-id="2948:18491">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgRectangle308} />
              </div>
              <div className="border border-[#f5f5f5] border-solid col-1 content-stretch drop-shadow-[0px_0px_2.85px_rgba(0,0,0,0.4)] flex h-[75px] items-center justify-center ml-[274px] mt-[222px] p-[27px] relative rounded-[16px] row-1 w-[82px]" data-node-id="2958:19236">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgFrame415} />
                <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-shadow-[0px_0px_7.3px_black] text-white whitespace-nowrap" data-node-id="2958:19126">
                  +23
                </p>
              </div>
              <button className="bg-white col-1 content-stretch cursor-pointer drop-shadow-[0px_0px_2.85px_rgba(0,0,0,0.4)] flex items-center ml-[19px] mt-[19px] p-[6px] relative rounded-[20.5px] row-1 size-[41px]" data-node-id="2983:13027">
                <div className="relative shrink-0 size-[29px]" data-node-id="2983:13024" data-name="arrow-left">
                  <div className="absolute inset-[20.83%_16.67%]" data-node-id="I2983:13024;101:1943" data-name="Icon">
                    <div className="absolute inset-[-5.91%_-5.17%]">
                      <img alt="" className="block max-w-none size-full" src={imgIcon1} />
                    </div>
                  </div>
                </div>
              </button>
            </div>
            <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-full" data-node-id="2983:13032">
              <div className="content-stretch flex flex-col gap-[11px] items-start relative shrink-0 w-full" data-node-id="2983:13031">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="2983:13030">
                  <div className="content-stretch flex gap-[14px] items-end relative shrink-0" data-node-id="2983:13029">
                    <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap" data-node-id="2948:18908">
                      Encanto Cafe
                    </p>
                    <div className="content-stretch flex gap-[9px] items-start relative shrink-0" data-node-id="2983:13028">
                      <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="2948:18909">
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] whitespace-nowrap" data-node-id="2948:18910">
                          0.5 mi
                        </p>
                        <div className="h-[2px] shrink-0 w-px" data-node-id="2948:18911" />
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="2948:18925">
                        <div className="relative shrink-0 size-[11px]" data-node-id="2948:18926" data-name="star-02">
                          <div className="absolute inset-[10%_8.06%]" data-node-id="I2948:18926;101:5354" data-name="Icon">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
                          </div>
                        </div>
                        <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] whitespace-nowrap" data-node-id="2948:18927">
                          7.3
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-node-id="2948:18915">
                    <AddButton className="block cursor-pointer relative shrink-0 size-[22px]" />
                    <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="3040:21595" data-name="heart">
                      <div className="absolute inset-[19.75%_9.75%_11.72%_10%]" data-node-id="I3040:21595;101:2286" data-name="Icon">
                        <div className="absolute inset-[-3.91%_-3.34%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon3} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="2948:18912">
                  <p className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[0] relative shrink-0 text-[0px] text-black" data-node-id="2948:18913">
                    <span className="leading-[normal] text-[14px]">{`Open `}</span>
                    <span className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] text-[14px]">7AM - 5PM</span>
                  </p>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] relative shrink-0 text-[#959595] text-[12px]" data-node-id="2948:18914">
                    1261 Prospect St Ste 1 San Diego, CA 92037
                  </p>
                </div>
              </div>
              <button className="content-stretch cursor-pointer flex flex-col gap-[5px] items-start relative shrink-0 w-[260px]" data-node-id="2948:18930">
                <div className="content-stretch flex items-center pr-[5px] relative shrink-0" data-node-id="2948:18931">
                  <div className="mr-[-5px] relative shrink-0 size-[31px]" data-node-id="2948:18932" data-name="Component 61">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="31" src={imgComponent61} width="31" />
                  </div>
                  <div className="mr-[-5px] relative shrink-0 size-[31px]" data-node-id="2948:18933" data-name="Component 62">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="31" src={imgComponent62} width="31" />
                  </div>
                  <div className="border border-solid border-white content-stretch flex flex-col items-center justify-center mr-[-5px] px-[7px] py-[8px] relative rounded-[15.5px] shrink-0 size-[31px]" data-node-id="2948:18934" data-name="Component 63">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[15.5px]">
                      <div className="absolute bg-[#f6f6f6] inset-0 rounded-[15.5px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[15.5px] size-full" src={imgComponent63} />
                    </div>
                    <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-left text-white whitespace-nowrap" data-node-id="I2948:18934;2200:3300">
                      +3
                    </p>
                  </div>
                </div>
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[14px] text-black text-left w-[min-content]" data-node-id="2948:18935">
                  <span className="leading-[normal]">{`Reviewed by `}</span>
                  <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal]">Kinsley</span>
                  <span className="leading-[normal]">{`, `}</span>
                  <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal]">Jason</span>
                  <span className="leading-[normal]">{`, and `}</span>
                  <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal]">3 others</span>
                </p>
              </button>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2983:13033">
            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black w-full" data-node-id="2948:18940">
              Amenities
            </p>
            <div className="content-start flex flex-wrap gap-[8px] h-[133px] items-start relative shrink-0 w-full" data-node-id="2948:18958">
              <InfoTag className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" />
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:18851" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:18851;3409:8740" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="I3549:18851;3409:8740;3409:8734" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <div className="absolute inset-[17.24%_15.52%_13.79%_15.52%]" data-node-id="I3549:18851;3409:8740;3409:8734;3409:8655" data-name="Property 1=Default">
                      <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-node-id="I3549:18851;3409:8740;3409:8734;3409:8655;3434:31450" data-name="Icon">
                        <div className="absolute inset-[-9.46%_-6.3%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon4} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:18851;3409:8740;3409:8650">
                    WiFi
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:28278" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="3549:28285" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="3549:28291" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <div className="absolute inset-[26.09%_39.13%]" data-node-id="3549:28293" data-name="seating">
                      <div className="absolute inset-[-6.82%_-15%]">
                        <img alt="" className="block max-w-none size-full" src={imgSeating} />
                      </div>
                    </div>
                  </div>
                  <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="3549:28287">
                    Seating
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:18867" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:18867;3409:8740" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="I3549:18867;3409:8740;3409:8734" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <div className="absolute inset-[17.24%_15.52%_13.79%_15.52%]" data-node-id="I3549:18867;3409:8740;3409:8734;3409:8655" data-name="Property 1=Default">
                      <div className="absolute inset-[13.52%_10%]" data-node-id="I3549:18867;3409:8740;3409:8734;3409:8655;3434:31455" data-name="Icon">
                        <div className="absolute inset-[-6.48%_-5.91%]">
                          <img alt="" className="block max-w-none size-full" src={imgIcon5} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:18867;3409:8740;3409:8650">
                    Air Conditioning
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:28295" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="3549:28303" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="3549:28310" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <div className="absolute inset-[17.24%_15.52%_13.79%_15.52%]" data-node-id="3549:28315" data-name="parkingIcon">
                      <div className="-translate-y-1/2 absolute aspect-[8/8] left-[9.02%] right-[9.02%] top-[calc(50%-0.4px)]" data-node-id="3549:28316">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse82} />
                      </div>
                      <p className="absolute font-['Inter:Bold',sans-serif] font-bold inset-[17.65%_35.33%_22.35%_34.67%] leading-[normal] not-italic text-[8px] text-black" data-node-id="3549:28317">
                        P
                      </p>
                    </div>
                  </div>
                  <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="3549:28305">
                    Parking
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:28318" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="3549:28325" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="3549:28331" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <div className="absolute inset-[26.09%_30.43%]" data-node-id="3549:28333" data-name="toilet">
                      <div className="absolute inset-[-5%_-6.11%]">
                        <img alt="" className="block max-w-none size-full" src={imgToilet} />
                      </div>
                    </div>
                  </div>
                  <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/disabled,#b2b2b2)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="3549:28327">
                    Restrooms
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2983:13035">
            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black w-full" data-node-id="2948:19002">
              Environment
            </p>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="2983:13034">
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:28336" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28336;3409:8740" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28336;3409:8740;3409:8734" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28336;3409:8740;3409:8734;3409:8662">
                      2.2
                    </p>
                  </div>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28336;3409:8740;3409:8650">
                    Table space
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="3549:28358" data-name="Info Tag">
                <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28358;3409:8740" data-name="tagInfo">
                  <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28358;3409:8740;3409:8734" data-name="Component 105">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                    <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28358;3409:8740;3409:8734;3409:8662">
                      6.0
                    </p>
                  </div>
                  <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28358;3409:8740;3409:8650">
                    Noise level
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2983:13036">
            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black w-full" data-node-id="2948:19036">
              Live Busy Times
            </p>
            <div className="bg-white border border-[#f2f2f2] border-solid content-start flex flex-wrap gap-y-0 items-start pl-[14px] pr-[144px] py-[18px] relative rounded-[10px] shrink-0 w-full" data-node-id="2948:19037">
              <div className="content-stretch flex flex-col gap-[10px] items-center mr-[-130px] relative shrink-0 w-[342px]" data-node-id="I2948:19037;2363:6849">
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[0] min-w-full not-italic relative shrink-0 text-[16px] text-black w-[min-content]" data-node-id="I2948:19037;2363:6850">
                  <span className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal]">Still a good time to head out</span>
                  <span className="leading-[normal]">{` before it reaches its peak.`}</span>
                </p>
                <div className="bg-[#f2f2f2] h-px shrink-0 w-full" data-node-id="I2948:19037;2363:6851" />
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I2948:19037;2363:6852">
                  <div className="col-1 flex h-[106px] items-center justify-center ml-[51px] mt-px relative row-1 w-px" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as CSSProperties}>
                    <div className="-rotate-90 flex-none">
                      <div className="bg-black h-px rounded-[1px] w-[106px]" data-node-id="I2948:19037;2363:6853" />
                    </div>
                  </div>
                  <div className="border border-[#dbdbdb] border-dashed col-1 h-px ml-[3px] mt-0 row-1 w-[334px]" data-node-id="I2948:19037;2363:6854" />
                  <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[6px] place-items-start relative row-1" data-node-id="I2948:19037;2363:6855">
                    <div className="col-1 content-stretch flex gap-[7.5px] h-[93px] items-end ml-[1.5px] mt-[8px] relative row-1" data-node-id="I2948:19037;2363:6856">
                      <div className="bg-[#e8e8e8] h-[43px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6857" />
                      <div className="bg-[#e8e8e8] h-[43px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6858" />
                      <div className="bg-black h-[57px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6859" />
                      <div className="bg-[#e8e8e8] h-[71px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6860" />
                      <div className="bg-[#e8e8e8] h-[81px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6861" />
                      <div className="bg-[#e8e8e8] h-[87px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6862" />
                      <div className="bg-[#e8e8e8] h-[74px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6863" />
                      <div className="bg-[#e8e8e8] h-[57px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6864" />
                      <div className="bg-[#e8e8e8] h-[47px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6865" />
                      <div className="bg-[#e8e8e8] h-[64px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6866" />
                      <div className="bg-[#e8e8e8] h-[36px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-[14px]" data-node-id="I2948:19037;2363:6867" />
                    </div>
                    <div className="col-1 font-['Hanken_Grotesk:Regular',sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[45px] mt-[107px] not-italic place-items-start relative row-1 text-[12px] text-black text-center whitespace-nowrap" data-node-id="I2948:19037;2363:6868">
                      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1" data-node-id="I2948:19037;2363:6869">
                        9a
                      </p>
                      <p className="col-1 leading-[normal] ml-[64px] mt-0 relative row-1" data-node-id="I2948:19037;2363:6870">
                        12p
                      </p>
                      <p className="col-1 leading-[normal] ml-[129px] mt-0 relative row-1" data-node-id="I2948:19037;2363:6871">
                        3p
                      </p>
                      <p className="col-1 leading-[normal] ml-[193px] mt-0 relative row-1" data-node-id="I2948:19037;2363:6872">
                        6p
                      </p>
                      <p className="col-1 leading-[normal] ml-[258px] mt-0 relative row-1" data-node-id="I2948:19037;2363:6873">
                        9p
                      </p>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[100px] place-items-start relative row-1" data-node-id="I2948:19037;2363:6874">
                      <div className="bg-black col-1 h-[2px] ml-0 mt-0 row-1 w-[337px]" data-node-id="I2948:19037;2363:6875" />
                      <div className="col-1 content-stretch flex gap-[64px] items-center ml-[51px] mt-0 relative row-1" data-node-id="I2948:19037;2363:6876">
                        <div className="bg-black h-[4px] shrink-0 w-px" data-node-id="I2948:19037;2363:6877" />
                        <div className="bg-black h-[4px] shrink-0 w-px" data-node-id="I2948:19037;2363:6878" />
                        <div className="bg-black h-[4px] shrink-0 w-px" data-node-id="I2948:19037;2363:6879" />
                        <div className="bg-black h-[4px] shrink-0 w-px" data-node-id="I2948:19037;2363:6880" />
                        <div className="bg-black h-[4px] shrink-0 w-px" data-node-id="I2948:19037;2363:6881" />
                      </div>
                    </div>
                    <div className="col-1 h-[100px] ml-[113.85px] mt-0 rounded-tl-[20px] rounded-tr-[20px] row-1 w-[18.65px]" data-node-id="I2948:19037;2363:6882" />
                    <div className="col-1 h-[100px] ml-[134.5px] mt-0 rounded-tl-[20px] rounded-tr-[20px] row-1 w-[18.65px]" data-node-id="I2948:19037;2363:6883" />
                  </div>
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[11px] items-center left-[226px] top-[86px]" data-node-id="I2948:19037;2363:6884">
                <Frame className="overflow-clip relative shrink-0 size-[15px]" />
                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I2948:19037;2363:6886">
                  <span className="font-['Hanken_Grotesk:Bold',sans-serif] leading-[normal]">Live:</span>
                  <span className="leading-[normal]">{` Getting busier`}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2983:13037">
            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black w-full" data-node-id="2983:13038">
              Friends’ reviews on Encanto Cafe
            </p>
            <div className="content-stretch flex flex-col gap-[24px] items-center justify-center relative shrink-0 w-full" data-node-id="2983:13039">
              <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-[370px]" data-node-id="3549:28365" data-name="post">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3549:28365;3409:22161">
                  <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28365;3409:22242">
                    <div className="border border-[var(--surface\/page,white)] border-solid relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[31px]" data-node-id="I3549:28365;3409:22242;3409:21735" data-name="image 369">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[1000000px] size-full" src={imgImage369} />
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[length:var(--paragraph-md\/font-size,16px)] text-black whitespace-nowrap" data-node-id="I3549:28365;3409:22242;3409:21737">
                      Kinsley
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[43px] relative shrink-0 w-[370px]" data-node-id="I3549:28365;3409:22166">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3549:28365;3409:22166;3409:21785">
                      <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3549:28365;3409:22166;3409:21786">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3549:28365;3409:22166;3409:21787">
                          <div className="relative shrink-0 size-[118px]" data-node-id="I3549:28365;3409:22166;3409:21788" data-name="Search Bar/Tile">
                            <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3549:28365;3409:22166;3409:21788;3409:8772">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame415} />
                            </div>
                          </div>
                          <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3549:28365;3409:22166;3409:21789">
                            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3549:28365;3409:22166;3409:21789;2987:23849">
                              <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28365;3409:22166;3409:21789;2987:23850" data-name="star-02">
                                <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28365;3409:22166;3409:21789;2987:23850;101:5354" data-name="Icon">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                                </div>
                              </div>
                            </div>
                            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28365;3409:22166;3409:21789;2298:6916">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3549:28365;3409:22166;3409:21793">
                          <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3549:28365;3409:22166;3409:21794">
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28365;3409:22166;3409:21795" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28365;3409:22166;3409:21795;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28365;3409:22166;3409:21795;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28365;3409:22166;3409:21795;3409:8740;3409:8734;3409:8662">
                                    4
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28365;3409:22166;3409:21795;3409:8740;3409:8650">
                                  Noise level
                                </p>
                              </div>
                            </div>
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28365;3409:22166;3409:21796" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28365;3409:22166;3409:21796;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28365;3409:22166;3409:21796;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28365;3409:22166;3409:21796;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28365;3409:22166;3409:21796;3409:8740;3409:8650">
                                  Table space
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3549:28365;3409:22166;3409:21797">
                            Notes: super cute shop with an oldie vibe
                          </p>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I3549:28365;3409:22166;3409:21798">
                        5/12/25
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Rectangle className="bg-white h-px relative shrink-0 w-[361px]" />
              <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-[370px]" data-node-id="3549:28507" data-name="post">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3549:28507;3409:22161">
                  <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28507;3409:22242">
                    <div className="border border-[var(--surface\/page,white)] border-solid relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[31px]" data-node-id="I3549:28507;3409:22242;3409:21735" data-name="image 369">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[1000000px] size-full" src={imgImage370} />
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[length:var(--paragraph-md\/font-size,16px)] text-black whitespace-nowrap" data-node-id="I3549:28507;3409:22242;3409:21737">
                      Jason
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[43px] relative shrink-0 w-[370px]" data-node-id="I3549:28507;3409:22166">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3549:28507;3409:22166;3409:21785">
                      <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3549:28507;3409:22166;3409:21786">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3549:28507;3409:22166;3409:21787">
                          <div className="relative shrink-0 size-[118px]" data-node-id="I3549:28507;3409:22166;3409:21788" data-name="Search Bar/Tile">
                            <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3549:28507;3409:22166;3409:21788;3409:8772">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame506} />
                            </div>
                          </div>
                          <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3549:28507;3409:22166;3409:21789">
                            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3549:28507;3409:22166;3409:21789;2987:23849">
                              <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28507;3409:22166;3409:21789;2987:23850" data-name="star-02">
                                <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28507;3409:22166;3409:21789;2987:23850;101:5354" data-name="Icon">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                                </div>
                              </div>
                            </div>
                            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28507;3409:22166;3409:21789;2298:6916">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3549:28507;3409:22166;3409:21793">
                          <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3549:28507;3409:22166;3409:21794">
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28507;3409:22166;3409:21795" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28507;3409:22166;3409:21795;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28507;3409:22166;3409:21795;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28507;3409:22166;3409:21795;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28507;3409:22166;3409:21795;3409:8740;3409:8650">
                                  Noise level
                                </p>
                              </div>
                            </div>
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28507;3409:22166;3409:21796" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28507;3409:22166;3409:21796;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28507;3409:22166;3409:21796;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28507;3409:22166;3409:21796;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28507;3409:22166;3409:21796;3409:8740;3409:8650">
                                  Table space
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3549:28507;3409:22166;3409:21797">
                            Notes: at here. ate my cute lil pastry. then pulled out my laptop to do some work. the vibes are just good and relaxing!!
                          </p>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I3549:28507;3409:22166;3409:21798">
                        5/2/25
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Rectangle className="bg-white h-px relative shrink-0 w-[361px]" />
              <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-[370px]" data-node-id="3549:28472" data-name="post">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3549:28472;3409:22161">
                  <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28472;3409:22242">
                    <div className="border border-[var(--surface\/page,white)] border-solid relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[31px]" data-node-id="I3549:28472;3409:22242;3409:21735" data-name="image 369">
                      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[1000000px]">
                        <img alt="" className="absolute max-w-none object-cover rounded-[1000000px] size-full" src={imgImage371} />
                        <img alt="" className="absolute max-w-none object-cover rounded-[1000000px] size-full" src={imgImage372} />
                      </div>
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="I3549:28472;3409:22242;3409:21737">
                      Mariah
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[43px] relative shrink-0 w-[370px]" data-node-id="I3549:28472;3409:22166">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3549:28472;3409:22166;3409:21785">
                      <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3549:28472;3409:22166;3409:21786">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3549:28472;3409:22166;3409:21787">
                          <div className="relative shrink-0 size-[118px]" data-node-id="I3549:28472;3409:22166;3409:21788" data-name="Search Bar/Tile">
                            <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3549:28472;3409:22166;3409:21788;3409:8772">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame507} />
                            </div>
                          </div>
                          <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3549:28472;3409:22166;3409:21789">
                            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3549:28472;3409:22166;3409:21789;2987:23849">
                              <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28472;3409:22166;3409:21789;2987:23850" data-name="star-02">
                                <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28472;3409:22166;3409:21789;2987:23850;101:5354" data-name="Icon">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                                </div>
                              </div>
                            </div>
                            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28472;3409:22166;3409:21789;2298:6916">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3549:28472;3409:22166;3409:21793">
                          <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3549:28472;3409:22166;3409:21794">
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28472;3409:22166;3409:21795" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28472;3409:22166;3409:21795;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28472;3409:22166;3409:21795;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28472;3409:22166;3409:21795;3409:8740;3409:8734;3409:8662">
                                    4
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28472;3409:22166;3409:21795;3409:8740;3409:8650">
                                  Noise level
                                </p>
                              </div>
                            </div>
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28472;3409:22166;3409:21796" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28472;3409:22166;3409:21796;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28472;3409:22166;3409:21796;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28472;3409:22166;3409:21796;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28472;3409:22166;3409:21796;3409:8740;3409:8650">
                                  Table space
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3549:28472;3409:22166;3409:21797">{`Notes: Get a look at this view!!! Like what?? So cute. So much good lighting coming in. `}</p>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I3549:28472;3409:22166;3409:21798">
                        4/23/25
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Rectangle className="bg-white h-px relative shrink-0 w-[361px]" />
              <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-[370px]" data-node-id="3549:28435" data-name="post">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3549:28435;3409:22161">
                  <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28435;3409:22242">
                    <div className="border border-[var(--surface\/page,white)] border-solid relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[31px]" data-node-id="I3549:28435;3409:22242;3409:21735" data-name="image 369">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[1000000px] size-full" src={imgImage371} />
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="I3549:28435;3409:22242;3409:21737">
                      Ben
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[43px] relative shrink-0 w-[370px]" data-node-id="I3549:28435;3409:22166">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3549:28435;3409:22166;3409:21785">
                      <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3549:28435;3409:22166;3409:21786">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3549:28435;3409:22166;3409:21787">
                          <div className="relative shrink-0 size-[118px]" data-node-id="I3549:28435;3409:22166;3409:21788" data-name="Search Bar/Tile">
                            <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3549:28435;3409:22166;3409:21788;3409:8772">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame508} />
                            </div>
                          </div>
                          <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3549:28435;3409:22166;3409:21789">
                            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3549:28435;3409:22166;3409:21789;2987:23849">
                              <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28435;3409:22166;3409:21789;2987:23850" data-name="star-02">
                                <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28435;3409:22166;3409:21789;2987:23850;101:5354" data-name="Icon">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                                </div>
                              </div>
                            </div>
                            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28435;3409:22166;3409:21789;2298:6916">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3549:28435;3409:22166;3409:21793">
                          <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3549:28435;3409:22166;3409:21794">
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28435;3409:22166;3409:21795" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28435;3409:22166;3409:21795;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28435;3409:22166;3409:21795;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28435;3409:22166;3409:21795;3409:8740;3409:8734;3409:8662">
                                    4
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28435;3409:22166;3409:21795;3409:8740;3409:8650">
                                  Noise level
                                </p>
                              </div>
                            </div>
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28435;3409:22166;3409:21796" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28435;3409:22166;3409:21796;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28435;3409:22166;3409:21796;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28435;3409:22166;3409:21796;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28435;3409:22166;3409:21796;3409:8740;3409:8650">
                                  Table space
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3549:28435;3409:22166;3409:21797">
                            Notes: came here to do some work and it was lovely seeing the flow of customers. everything is just so soft and calm here, and it’s reflecting in the service and environment.
                          </p>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I3549:28435;3409:22166;3409:21798">
                        4/12/25
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <Rectangle className="bg-white h-px relative shrink-0 w-[361px]" />
              <div className="content-stretch flex gap-[var(--scale\/300,0px)] items-start relative shrink-0 w-[370px]" data-node-id="3549:28400" data-name="post">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/300,12px)] items-start min-w-px relative" data-node-id="I3549:28400;3409:22161">
                  <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28400;3409:22242">
                    <div className="border border-[var(--surface\/page,white)] border-solid relative rounded-[1000000px] shadow-[0px_0px_4px_0px_rgba(255,187,0,0.25)] shrink-0 size-[31px]" data-node-id="I3549:28400;3409:22242;3409:21735" data-name="image 369">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[1000000px] size-full" src={imgImage373} />
                    </div>
                    <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] whitespace-nowrap" data-node-id="I3549:28400;3409:22242;3409:21737">
                      Megan
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--scale\/0,0px)] items-center pl-[43px] relative shrink-0 w-[370px]" data-node-id="I3549:28400;3409:22166">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--scale\/400,16px)] items-start min-w-px relative" data-node-id="I3549:28400;3409:22166;3409:21785">
                      <div className="content-stretch flex flex-col gap-[var(--scale\/400,16px)] items-start relative shrink-0 w-full" data-node-id="I3549:28400;3409:22166;3409:21786">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I3549:28400;3409:22166;3409:21787">
                          <div className="relative shrink-0 size-[118px]" data-node-id="I3549:28400;3409:22166;3409:21788" data-name="Search Bar/Tile">
                            <div className="absolute content-stretch flex inset-0 items-end p-[var(--scale\/100,4px)] rounded-[10px]" data-node-id="I3549:28400;3409:22166;3409:21788;3409:8772">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgFrame509} />
                            </div>
                          </div>
                          <div className="border border-[#93ef30] border-solid content-stretch flex gap-[4px] h-[25px] items-center justify-center px-[8px] py-[6px] relative rounded-[15.5px] shrink-0" data-node-id="I3549:28400;3409:22166;3409:21789">
                            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I3549:28400;3409:22166;3409:21789;2987:23849">
                              <div className="relative shrink-0 size-[9px]" data-node-id="I3549:28400;3409:22166;3409:21789;2987:23850" data-name="star-02">
                                <div className="absolute inset-[10%_8.06%]" data-node-id="I3549:28400;3409:22166;3409:21789;2987:23850;101:5354" data-name="Icon">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
                                </div>
                              </div>
                            </div>
                            <p className="font-['Hanken_Grotesk:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28400;3409:22166;3409:21789;2298:6916">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[var(--scale\/300,12px)] items-start relative shrink-0 w-full" data-node-id="I3549:28400;3409:22166;3409:21793">
                          <div className="content-stretch flex gap-[var(--scale\/200,8px)] items-start relative shrink-0 w-full" data-node-id="I3549:28400;3409:22166;3409:21794">
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28400;3409:22166;3409:21795" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28400;3409:22166;3409:21795;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28400;3409:22166;3409:21795;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28400;3409:22166;3409:21795;3409:8740;3409:8734;3409:8662">
                                    5
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28400;3409:22166;3409:21795;3409:8740;3409:8650">
                                  Noise level
                                </p>
                              </div>
                            </div>
                            <div className="bg-[var(--surface\/page,white)] border border-[var(--border\/light,#f2f2f2)] border-solid content-stretch flex flex-col items-start justify-center px-[var(--scale\/300,12px)] py-[var(--scale\/200,8px)] relative rounded-[10px] shrink-0" data-node-id="I3549:28400;3409:22166;3409:21796" data-name="Info Tag">
                              <div className="content-stretch flex gap-[var(--scale\/300,12px)] items-center relative shrink-0" data-node-id="I3549:28400;3409:22166;3409:21796;3409:8740" data-name="tagInfo">
                                <div className="relative shrink-0 size-[23px]" data-node-id="I3549:28400;3409:22166;3409:21796;3409:8740;3409:8734" data-name="Component 105">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent105} />
                                  <p className="absolute font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:SemiBold',sans-serif)] font-[var(--font-weight\/semibold,normal)] inset-[15.22%_32.61%_15.22%_36.96%] leading-[var(--paragraph-xsm\/line-height,16px)] text-[color:var(--text\/body,black)] text-[length:var(--paragraph-xsm\/font-size,12px)] text-center whitespace-nowrap" data-node-id="I3549:28400;3409:22166;3409:21796;3409:8740;3409:8734;3409:8662">
                                    3
                                  </p>
                                </div>
                                <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[14px] text-[color:var(--text\/body,black)] whitespace-nowrap" data-node-id="I3549:28400;3409:22166;3409:21796;3409:8740;3409:8650">
                                  Table space
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="font-[family-name:var(--font-family\/hanken-grotesk,'Hanken_Grotesk:Regular',sans-serif)] font-[var(--font-weight\/regular,normal)] leading-[var(--paragraph-md\/line-height,20px)] relative shrink-0 text-[color:var(--text\/body,black)] text-[length:var(--paragraph-md\/font-size,16px)] w-full" data-node-id="I3549:28400;3409:22166;3409:21797">
                            Notes: I’ve never been to a spot with this aesthetic. It was quite a nice change of pace. Felt calm and simple. Not exactly my vibe tho
                          </p>
                        </div>
                      </div>
                      <p className="font-['Hanken_Grotesk:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#959595] text-[12px] w-full" data-node-id="I3549:28400;3409:22166;3409:21798">
                        4/3/25
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-white blur-[1.5px] h-[57px] left-1/2 overflow-clip top-0 w-[402px]" data-node-id="3021:11767">
        <div className="absolute bg-[#fffefd] h-[59px] left-0 top-0 w-[402px]" data-node-id="3021:11768" data-name="Status Bar - iPhone">
          <div className="-translate-y-1/2 absolute h-[54px] left-0 right-[64.25%] top-1/2" data-node-id="I3021:11768;523:41289" data-name="Time">
            <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] inset-[33.96%_36.71%_25.3%_36.96%] leading-[22px] text-[17px] text-[color:var(--labels\/primary,black)] text-center whitespace-nowrap" data-node-id="I3021:11768;523:41290" style={{ fontVariationSettings: "'wdth' 100" }}>
              9:41
            </p>
          </div>
          <div className="-translate-y-1/2 absolute h-[54px] left-[64.25%] right-0 top-1/2" data-node-id="I3021:11768;523:41291" data-name="Levels">
            <div className="-translate-x-1/2 absolute bottom-[33.33%] contents left-[calc(50%+24.41px)] top-[42.59%]" data-node-id="I3021:11768;523:41292" data-name="Battery">
              <div className="-translate-x-1/2 absolute border border-[var(--labels\/primary,black)] border-solid bottom-[33.33%] left-[calc(50%+23.64px)] opacity-35 rounded-[4.3px] top-[42.59%] w-[25px]" data-node-id="I3021:11768;523:41293" data-name="Border" />
              <div className="-translate-x-1/2 absolute bottom-[41.01%] left-[calc(50%+37.81px)] top-[51.45%] w-[1.328px]" data-node-id="I3021:11768;523:41294" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="-translate-x-1/2 absolute bg-[var(--labels\/primary,black)] bottom-[37.04%] left-[calc(50%+23.64px)] rounded-[2.5px] top-[46.3%] w-[21px]" data-node-id="I3021:11768;523:41295" data-name="Capacity" />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.4%] left-[calc(50%-4.98px)] top-[43.77%] w-[17.142px]" data-node-id="I3021:11768;523:41296" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="-translate-x-1/2 absolute bottom-[33.77%] left-[calc(50%-30.65px)] top-[43.58%] w-[19.2px]" data-node-id="I3021:11768;523:41297" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-white border-[#d9d9d9] border-solid border-t content-stretch flex flex-col h-[94px] items-center left-1/2 px-[40px] py-[15px] top-[780px] w-[402px]" data-node-id="3040:21352">
        <div className="content-stretch flex gap-[100px] items-center relative shrink-0" data-node-id="I3040:21352;3040:21296">
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[32px]" data-node-id="I3040:21352;3040:21293">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21352;3040:21277" data-name="home-04">
              <div className="absolute inset-[12.5%]" data-node-id="I3040:21352;3040:21277;2193:2968;101:2315" data-name="Icon">
                <div className="absolute inset-[-5.56%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon7} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black w-[min-content]" data-node-id="I3040:21352;3040:21276">
              Home
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[41px]" data-node-id="I3040:21352;3040:21294">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21352;3040:21282" data-name="bell-02">
              <div className="absolute inset-[12.5%_16.67%]" data-node-id="I3040:21352;3040:21282;2193:2954;101:3170" data-name="Icon">
                <div className="absolute inset-[-5.56%_-6.25%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon8} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21352;3040:21281">
              Activity
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[34px]" data-node-id="I3040:21352;3040:21295">
            <div className="relative shrink-0 size-[24px]" data-node-id="I3040:21352;3040:21287" data-name="user-profile-02">
              <div className="absolute inset-[10%]" data-node-id="I3040:21352;3040:21287;2193:2961;101:4121" data-name="Icon">
                <div className="absolute inset-[-5.21%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon9} />
                </div>
              </div>
            </div>
            <p className="font-['Hanken_Grotesk:Regular',sans-serif] h-[16px] leading-[normal] min-w-full not-italic relative shrink-0 text-[#959595] text-[12px] w-[min-content]" data-node-id="I3040:21352;3040:21286">
              Profile
            </p>
          </div>
        </div>
      </div>
      <HomeIndicator className="-translate-x-1/2 absolute bottom-0 h-[34px] left-[calc(50%-0.5px)] w-[401px]" />
    </div>
  );
}