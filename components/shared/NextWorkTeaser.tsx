import Link from "next/link";
import type { DeviceType, Work } from "@/types";
import { DeviceFrame } from "@/components/shared/DeviceFrame";
import { DemoTag } from "@/components/shared/DemoTag";

interface NextWorkTeaserProps {
  work: Work;
}

/** Frame width per device so the phone doesn't stretch to the desktop's span. */
const FRAME_WIDTH: Record<DeviceType, string> = {
  desktop: "w-[92%] max-w-3xl",
  tablet: "w-[58%] max-w-md",
  mobile: "w-[34%] max-w-[14rem]",
};

/**
 * The work detail footer teaser from the Figma: "Next project" over the
 * project name on bare sand, with the device mock clipped at the section's
 * bottom edge. The framed device matches the project's primary device
 * (desktop / tablet / mobile), falling back to desktop. On hover the mock
 * rises toward the title. Server Component.
 */
export function NextWorkTeaser({ work }: NextWorkTeaserProps) {
  const { slug, title } = work;
  const covers = work.covers ?? (work.cover ? { desktop: work.cover } : {});
  const device: DeviceType = work.deviceType ?? "desktop";
  const shot =
    covers[device] ?? covers.desktop ?? covers.tablet ?? covers.mobile ?? work.cover ?? "";

  return (
    <Link
      href={`/work/${slug}`}
      className="group block text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <span className="text-sm font-medium text-body">Next project</span>
      <h2 className="mt-2 text-h2 font-bold text-title">{title}</h2>
      {work.demo && (
        <div className="mt-3 flex justify-center">
          <DemoTag />
        </div>
      )}
      <div className="h-[300px] sm:h-[360px] pt-16 -mt-8 overflow-hidden ">
        <div className="relative mx-auto w-[92%] max-w-3xl transition-transform duration-500 ease-out group-hover:-translate-y-5">
          <div
            aria-hidden
            className="absolute -inset-x-10 -top-8 bottom-0 -z-10"
            style={{
              background:
                "radial-gradient(70% 80% at 50% 40%, #dff2d4 0%, rgba(242,238,228,0) 75%)",
            }}
          />
          <DeviceFrame
            type={device}
            screenshot={shot}
            alt={`${title} — ${device}`}
            className={`mx-auto drop-shadow-[0_30px_55px_rgba(26,26,26,0.32)] ${FRAME_WIDTH[device]}`}
          />
        </div>
      </div>
    </Link>
  );
}
