import Image from "next/image";
import Link from "next/link";
import type { DeviceType, Work, WorkCovers } from "@/types";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { WorkInfoRow } from "@/components/shared/WorkInfoRow";
import { DemoTag } from "@/components/shared/DemoTag";
import { DeviceCovers } from "@/components/shared/DeviceCovers";

interface WorkRowProps {
  work: Work;
  /** Full-bleed banner fill behind the device. */
  bannerColor?: string;
}

/**
 * One project on the work listing: centered brand lockup, the one-line pitch,
 * the info row, then a full-bleed banner with the product framed in a single
 * centered device, floating over a background image (a project screen, or a
 * dedicated `bannerImage`) — falling back to the banner color. The banner
 * links to the project; hovering lifts the device.
 */
export function WorkRow({
  work,
  bannerColor,
}: WorkRowProps) {
  const { slug, title, description, logo } = work;
  const covers = work.covers ?? (work.cover ? { desktop: work.cover } : {});
  const device: DeviceType = work.deviceType ?? "desktop";
  const banner =
    bannerColor ?? work.banner ?? work.accent ?? "#30e060";

  // Center device only — strip the flanking covers.
  const centerSrc = covers[device] ?? covers.desktop ?? work.cover ?? "";
  const centerCovers: WorkCovers = { [device]: centerSrc };

  // The image behind the device. Opt-in per project via `bannerImage`;
  // otherwise the banner stays a solid brand color.
  const backdrop = work.bannerImage ?? "";

  return (
    <section className="py-24 md:py-30">
      <div className="w-full px-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-page flex-col items-center gap-8 text-center">
        {work.demo && (
          <MotionReveal>
            <DemoTag />
          </MotionReveal>
        )}
        <MotionReveal>
          {logo ? (
            <Image
              src={logo}
              alt={`${title} logo`}
              width={196}
              height={74}
              className="h-14 w-auto sm:h-[68px]"
            />
          ) : (
            <span className="text-h3 font-bold uppercase tracking-tight text-title">
              {title}
            </span>
          )}
        </MotionReveal>
        <MotionReveal delay={0.08}>
          <p className="max-w-xl text-balance text-lead text-title">
            {description}
          </p>
        </MotionReveal>
        <MotionReveal delay={0.16}>
          <WorkInfoRow work={work} />
        </MotionReveal>
        </div>
      </div>

      {/* Banner: a touch wider than the page container (not full-bleed), the
          centered device floating over a brand color or backdrop image. */}
      <MotionReveal className="mt-24 md:mt-30">
        <div className="w-full px-5 sm:px-8">
          <Link
            href={`/work/${slug}`}
            aria-label={`Read the ${title} project`}
            className="group mx-auto block w-full max-w-[1140px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <div
              className="relative flex justify-center overflow-clip rounded-card py-12 md:py-16"
              style={backdrop ? undefined : { backgroundColor: banner }}
            >
              {backdrop && (
                <>
                  <Image
                    src={backdrop}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(min-width: 1140px) 1140px, 100vw"
                    className="object-cover"
                  />
                  {/* Light scrim only — keep the backdrop image visible while
                      giving the centered device enough contrast. */}
                  <div aria-hidden className="absolute inset-0 bg-ink/15" />
                </>
              )}
              <DeviceCovers
                covers={centerCovers}
                deviceType={work.deviceType}
                title={title}
                slug={slug}
                className="relative z-10 w-[86%] max-w-[52rem] drop-shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-2"
              />
            </div>
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
