import { Section } from "@/components/layout/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilityChips } from "@/components/sections/CapabilityChips";
import { WorkShowcase } from "@/components/shared/WorkShowcase";
import { DesignApproachCarousel } from "@/components/sections/DesignApproachCarousel";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { TrustSection } from "@/components/sections/TrustSection";
import { BlogCarousel } from "@/components/sections/BlogCarousel";
import { NewsletterCTA } from "@/components/shared/NewsletterCTA";
import { ContactCTA } from "@/components/shared/ContactCTA";
import { BookingCTA } from "@/components/shared/BookingCTA";
import { CvLinks } from "@/components/shared/CvLinks";
import { ReachOutSteps } from "@/components/sections/ReachOutSteps";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaLink } from "@/components/ui/CtaLink";
import { getAllWork, getAllBlogPosts } from "@/lib/content";
import { features } from "@/lib/features";

export default async function HomePage() {
  const [workItems, posts] = await Promise.all([
    getAllWork(),
    features.blog ? getAllBlogPosts() : Promise.resolve([]),
  ]);
  // Home surfaces curate by `featured` and order by `order` (priority);
  // the /work listing still shows everything.
  const featuredProjects = workItems.filter((w) => w.featured);
  const stackItems = featuredProjects.length > 0 ? featuredProjects : workItems;
  const featuredWork = stackItems[0];

  return (
    <>
      <Section>
        <HeroSection />
      </Section>

      {/* Projects — evidence first */}
      <Section className="pt-0">
        <SectionIntro headline="Can he help me design something amazing?">
          See for yourself. Here&apos;s <strong>the work</strong> and{" "}
          <strong>what it changed</strong> for the people using it 👇
        </SectionIntro>
        {featuredWork && (
          <div className="mt-10">
            <ProjectsStack workItems={stackItems} />
            <div className="mt-14 flex flex-col items-center gap-4 text-center">
              <span className="text-3xl" aria-hidden>
                🍀
              </span>
              <p className="text-h3 font-semibold text-title">
                And that&apos;s not all.
              </p>
              <CtaLink href="/work" variant="secondary">
                View all work
              </CtaLink>
            </div>
          </div>
        )}
      </Section>

      {/* About — the person behind the work */}
      <Section>
        <SectionIntro headline="Who's behind the work?">
          Glad you asked. <strong>The short version:</strong>
        </SectionIntro>
        <div className="mt-12">
          <AboutSection />
        </div>
      </Section>

      {/* What he does — breadth at a glance */}
      <Section>
        <SectionIntro headline="What does he actually do?">
          I turn <strong>ideas into products people understand</strong>. The
          day-to-day craft covers the whole journey:
        </SectionIntro>
        <div className="mt-12">
          <CapabilityChips />
        </div>
      </Section>

      {/* Services — concrete ways to engage */}
      <Section>
        <SectionIntro headline="How can he help your product?">
          Four ways to work together, whether you&apos;re{" "}
          <strong>starting fresh</strong> or <strong>fixing what exists</strong>
          .
        </SectionIntro>
        <div className="mt-12">
          <ServicesShowcase />
        </div>
      </Section>

      {/* Design approach — the thinking behind the work */}
      <Section className="pb-0">
        <DesignApproachCarousel>
          <SectionIntro headline="Why does his design approach work?">
            Because it starts with <strong>people, not pixels</strong>. Five
            principles guide every project:
          </SectionIntro>
        </DesignApproachCarousel>
      </Section>

      {/* Skilled / proof */}
      {featuredWork && (
        <Section>
          <SectionIntro headline="Is he skilled enough?">
            Claims are cheap. Here&apos;s <strong>one project, end to end</strong>
            , with the numbers it moved.
          </SectionIntro>
          <div className="mt-12">
            <WorkShowcase work={featuredWork} metrics="below" />
          </div>
        </Section>
      )}

      {/* Trust / proof terminals */}
      <TrustSection />

      {/* Insights */}
      {features.blog && posts.length > 0 && (
        <Section>
          <SectionIntro headline="What does he think about design?">
            Notes from the desk: <strong>ideas, process, and opinions</strong>{" "}
            in progress.
          </SectionIntro>
          <div className="mt-12">
            <BlogCarousel posts={posts} />
          </div>
        </Section>
      )}

      {/* Newsletter */}
      {features.newsletter && (
        <Section>
          <NewsletterCTA />
        </Section>
      )}

      {/* Reach-out journey */}
      <Section>
        <SectionIntro headline="What happens if I reach out?">
          No forms, no hoops. <strong>Three steps</strong>, from hello to
          kickoff.
        </SectionIntro>
        <div className="mt-16">
          <ReachOutSteps />
        </div>
        <CvLinks className="mt-14" />
      </Section>

      {/* FAQ */}
      <Section>
        <SectionIntro headline="Still have questions?">
          Totally fair. <strong>Straight answers</strong> to the ones founders
          ask most.
        </SectionIntro>
        <div className="mt-12">
          <FaqSection />
        </div>
      </Section>

      {/* Booking — the primary conversion ask */}
      <Section>
        <BookingCTA />
      </Section>

      {/* Contact */}
      <Section>
        <ContactCTA />
      </Section>
    </>
  );
}
