"use client";

import type { CSSProperties } from "react";
import { useCallback, useState } from "react";

const imgEllipse99 =
  "/assets/8bbdcf04c16f1f4e1872a70de3d56069399adec3.svg";
const imgVector = "/assets/0c4b0ceb6e87ec70e47ba5c82d360521abce796b.svg";
const imgVector1 =
  "/assets/455e557945394c157d1d3ea9f6b80d9b89aca4e7.svg";
const imgVector2 =
  "/assets/4fe69492755e15b6f1063508da17b0d94604889e.svg";
const imgVector3 =
  "/assets/594746ef3488cd0185087ab3793856d4c98ee2f4.svg";
const imgVector4 =
  "/assets/6831da09ca753ea8ca660ff091162444462ab599.svg";

/** Mask silhouette from Figma (SVG asset). */
export const ambiMaskSvg =
  "/assets/6d8822b536d61e604c2cd9a7895c600e98f84ca7.svg";

const VIDEO_FALLBACK = "/videos/ambi-mask.mp4";

/**
 * Hero frame exported from Figma (node `3122:14170`).
 * Add `web/public/videos/ambi-mask.mp4` for masked playback; otherwise a solid fallback renders.
 */
export function AmbiFrame312214170() {
  const maskStyle = {
    maskImage: `url('${ambiMaskSvg}')`,
  } satisfies CSSProperties;

  return (
    <div className="relative isolate aspect-[402/874] w-full bg-[#25461e]" data-node-id="3122:14170">
      <div className="absolute inset-0 overflow-hidden" data-node-id="3122:14171">
        <div
          aria-hidden
          className="absolute left-[123.35px] top-[-128px] flex h-[674px] w-[376.948px] -translate-x-1/4 items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22426"
        >
          <div className="flex-none rotate-[12.74deg]">
            <div className="relative h-[636.155px] w-[242.621px]">
              <div className="absolute inset-[-12.58%_-32.97%]">
                <img alt="" className="block size-full max-w-none" src={imgEllipse99} />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute left-[-281px] top-[-142px] flex h-[665.917px] w-[655.488px] items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22427"
        >
          <div className="flex-none rotate-[-15.55deg]">
            <div className="relative h-[544px] w-[529px]" data-name="Vector">
              <div className="absolute inset-[-7.35%_-7.56%]">
                <img alt="" className="block size-full max-w-none" src={imgVector} />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute left-[-20px] top-[-210px] flex h-[674.604px] w-[664.63px] items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22441"
        >
          <div className="flex-none rotate-[-163.05deg]">
            <div className="relative h-[544px] w-[529px]" data-name="Vector">
              <div className="absolute inset-[-7.35%_-7.56%]">
                <img alt="" className="block size-full max-w-none" src={imgVector1} />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute left-[-167px] top-[365px] flex h-[752.043px] w-[736.924px] items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22439"
        >
          <div className="flex-none rotate-[-170.99deg]">
            <div className="relative h-[659.741px] w-[641.549px]" data-name="Vector">
              <div className="absolute inset-[-6.06%_-6.23%]">
                <img alt="" className="block size-full max-w-none" src={imgVector2} />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute left-[-356.99px] top-[171.84px] flex h-[748.236px] w-[751.471px] items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22435"
        >
          <div className="flex-none rotate-[-126.23deg]">
            <div className="relative h-[544px] w-[529px]" data-name="Vector">
              <div className="absolute inset-[-7.35%_-7.56%]">
                <img alt="" className="block size-full max-w-none" src={imgVector3} />
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="absolute left-[-356.99px] top-[171.84px] flex h-[748.236px] w-[751.471px] items-center justify-center"
          style={
            {
              "--transform-inner-width": "1200",
              "--transform-inner-height": "19",
            } as CSSProperties
          }
          data-node-id="I3122:14171;2397:22437"
        >
          <div className="flex-none rotate-[-126.23deg]">
            <div className="relative h-[544px] w-[529px]" data-name="Vector">
              <div className="absolute inset-[-7.35%_-7.56%]">
                <img alt="" className="block size-full max-w-none" src={imgVector4} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute contents left-[103px] top-[389px]" data-node-id="3122:14172">
        <MaskedVideoBlock maskStyle={maskStyle} />
      </div>
    </div>
  );
}

function MaskedVideoBlock({ maskStyle }: { maskStyle: CSSProperties }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const handleError = useCallback(() => setVideoFailed(true), []);

  return (
    <div
      className="mask-alpha mask-no-clip mask-no-repeat mask-intersect absolute left-[-199px] top-[-377px] h-[1628px] w-[800px] [mask-position:303.226px_776.04px] [mask-size:193.847px_59.76px] [webkit-mask-position:303.226px_776.04px] [webkit-mask-size:193.847px_59.76px]"
      data-node-id="3122:14174"
      style={maskStyle}
    >
      {videoFailed ? (
        <div className="absolute inset-0 bg-[#143214]" />
      ) : (
        <video
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute size-full max-w-none object-cover"
          controlsList="nodownload"
          onError={handleError}
        >
          <source src={VIDEO_FALLBACK} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
