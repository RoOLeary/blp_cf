import type { ReactNode } from "react";
import { GalleryGrid } from "@/components/blog/gallery-grid";
import { H2, H3, Lead, List, P, Video } from "@/components/blog/prose";
import { Link } from "@/i18n/navigation";
import type { Post } from "./types";

function PostLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/journal/${slug}`}
      className="italic underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
    >
      {children}
    </Link>
  );
}

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
    >
      {children}
    </a>
  );
}

function Body() {
  return (
    <>
      <Lead>
        Some thoughts on Mobile development with React Native, reusable architecture and the
        development of my next generation of mobile applications.
      </Lead>
      <P>
        I&apos;ve developed quite an affinity for React Native over the years.
        Of the various technologies I&apos;ve worked with throughout my career,
        it&apos;s one I particularly enjoy working with, not least because of
        how substantially the ecosystem has matured.
      </P>
      <P>
        The combination of Expo and the advent of React Native&apos;s{" "}
        <ExtLink href="https://reactnative.dev/architecture/landing-page">
          New Architecture
        </ExtLink>
        , which became the default (waaaaaaaaay back in pre-history) with React
        Native 0.76 in October 2024, was
        something of a game-changer for those of us developing mobile
        applications with TypeScript.
      </P>
      <P>
        The introduction of Fabric, TurboModules, JSI and the removal of the
        traditional asynchronous bridge represented a substantial architectural
        shift. Communication between JavaScript and native code became more
        direct, rendering capabilities improved, and the integration of native
        functionality became more sophisticated.
      </P>
      <P>
        React Native was never strictly a hybrid technology in the traditional,
        WebView-based sense, but the distinction between what could reasonably
        be achieved through cross-platform development and what previously
        necessitated dedicated native development became considerably less
        pronounced.
      </P>
      <P>And, ultimately, it&apos;s the end user who benefits from that.</P>
      <P>
        Nobody downloading an application particularly cares whether it was
        developed in Swift, Kotlin or TypeScript. They care that it&apos;s
        responsive, intuitive, reliable and behaves as they&apos;d expect an
        application on their device to behave.
      </P>
      <P>The technology is, quitely rightly...a means to that end.</P>

      <H2 id="technological-preferences">Some technological preferences</H2>
      <P>
        React Native, Expo, TypeScript and Zustand have become my preferred
        weapons of choice for mobile application development.
      </P>
      <P>
        Granted, I&apos;m a &ldquo;horses for courses&rdquo; kind of nerd. The
        tool should meet the task; that said, I&apos;m not a Cylon. I have my
        preferences. In an age where the machines are taking over completely,
        allow me my little bit of joy.
      </P>
      <P>
        I&apos;m particularly fond of Zustand. Having worked with various
        approaches to state management over the years, I appreciate its relative
        simplicity, its minimal overhead and the absence of unnecessary
        abstraction. A shout-out to RTK Query as well: for server state, caching
        and data-fetching orchestration, it has more than earned its keep on
        projects where that stack was the right fit.
      </P>
      <P>
        The ability to construct discrete, purpose-specific stores, selectively
        subscribe to state, persist relevant information locally and incorporate
        middleware where appropriate lends itself particularly well to mobile
        development.
      </P>
      <P>
        Not everything needs to reside in global state, of course. Nor should a
        state management library necessarily double as your entire data-fetching
        and caching architecture. These are distinct concerns, and I tend to
        treat them as such.
      </P>
      <P>
        Expo Router, meanwhile, provides a consistent approach to structuring
        navigation, layouts, nested stacks, deep linking and modal presentation.
      </P>
      <P>
        Then there&apos;s the broader Expo ecosystem: development builds,{" "}
        <code className="font-mono text-[0.95em]">expo-dev-client</code>, EAS
        Build, EAS Submit and EAS Update. Combined with App Store Connect,
        TestFlight and Google Play Console, there&apos;s a reasonably cohesive
        workflow available to a developer from initial development through to
        production distribution and subsequent maintenance.
      </P>
      <P>
        That&apos;s not to suggest that the complexities of mobile development
        have disappeared. Anyone who&apos;s spent an afternoon wrestling with
        provisioning profiles, native dependencies or an unnecessarily cryptic
        App Store rejection will attest to that.
      </P>
      <P>But the tooling has matured considerably.</P>

      <H2 id="mobile-framework">Developing my own little mobile framework</H2>
      <P>
        Over the course of developing, deploying and maintaining mobile
        applications, I&apos;ve accumulated a <em>fairly</em> substantial
        collection of
        components, utilities, architectural conventions and reusable patterns.
      </P>
      <P>
        Rather than continually revisiting the same engineering decisions with
        every new project, I&apos;ve been gradually consolidating these into
        what I consider to be my next generation of mobile project starters.
      </P>
      <P>
        It&apos;s effectively my own little mobile development framework. Not a
        framework in the literal sense of the word, but a collection of
        technologies, conventions and tooling assembled with a particular
        development methodology in mind.
      </P>
      <P>
        These aren&apos;t off-the-shelf templates, nor are they particularly
        prescriptive about what the finished product needs to be.
      </P>
      <P>
        They&apos;re foundations, developed over time with a considerable degree
        of care and precision, informed by the practicalities of developing and
        operating mobile applications.
      </P>
      <P>
        The idea is relatively simple: establish the engineering foundations
        once, refine them continuously, and allow each subsequent project to
        benefit from the experience of its predecessors.
      </P>
      <P>
        There are currently three rather distinct examples of my approach to
        mobile development in my portfolio:
      </P>
      <List
        items={[
          <>
            <strong>Cogar</strong>: an established, live social media
            application.
          </>,
          <>
            <strong>The Busy Little Pixels mobile scaffold</strong>: my
            general-purpose mobile application foundation.
          </>,
          <>
            <strong>Cultúr27</strong>: a domain-specific implementation of that
            foundation, developed around events and cultural programmes.
          </>,
        ]}
      />
      <P>Each demonstrates something slightly different.</P>

      <H2 id="mobile-scaffold">The Busy Little Pixels mobile scaffold</H2>
      <P>
        Every mobile application, irrespective of its intended audience or
        purpose, requires a certain amount of groundwork.
      </P>
      <P>
        Navigation, application layouts, typography, theming, accessibility,
        environment configuration, state management, persistence, error handling,
        build configurations and release management.
      </P>
      <P>
        It&apos;s remarkably easy to underestimate how much time can be
        consumed by repeatedly establishing these foundations.
      </P>
      <P>
        The Busy Little Pixels mobile scaffold is my attempt to consolidate
        much of that work into a reusable, extensible starting point.
      </P>
      <P>It incorporates:</P>
      <List
        items={[
          "React Native, Expo and TypeScript.",
          "Expo Router with nested stacks, tabs and modal routes.",
          "Full-screen drawer navigation.",
          "Zustand stores and persistence patterns.",
          "Reusable components and layout conventions.",
          "Light and dark themes.",
          "Accessibility considerations, haptics and reduced-motion preferences.",
          "Environment and build configurations.",
          "Development, preview and production release workflows.",
          "The Busy Little Pixels visual identity.",
        ]}
      />
      <P>
        The visual identity itself (Outfit typography, high contrast, red accents
        and a predominantly monochromatic palette) provides a consistent
        aesthetic across my demonstration projects, although it&apos;s readily
        interchangeable depending on the requirements of a particular product.
      </P>

      <H3 id="scaffold-gallery">A look at the scaffold</H3>
      <Video
        src="/mobile-scaffold/walkthrough.mp4"
        poster="/mobile-scaffold/explore.png"
        alt="Screen recording of the Busy Little Pixels mobile scaffold: tabs, drawer, modals and library navigation"
        label="Walkthrough"
      >
        A quick pass through the scaffold on device.
      </Video>
      <GalleryGrid
        label="Screenshots"
        images={[
          {
            src: "/mobile-scaffold/explore.png",
            alt: "Busy Little Pixels mobile scaffold Explore screen",
            caption:
              "The general-purpose starting point, demonstrating navigation, reusable components and application structure.",
          },
          {
            src: "/mobile-scaffold/drawer.png",
            alt: "Full-screen navigation drawer",
            caption:
              "A configurable navigation hierarchy, independent of the eventual product domain.",
          },
          {
            src: "/mobile-scaffold/settings.png",
            alt: "Application settings with accessibility toggles",
            caption:
              "Accessibility preferences, application configuration and version information accounted for from the outset.",
          },
        ]}
      />
      <P>
        The objective isn&apos;t necessarily to have an application developed in
        record time. It&apos;s to reduce the amount of time spent solving
        problems I&apos;ve already solved, allowing me to devote considerably
        more attention to the peculiarities of the product itself.
      </P>
      <P>
        And there&apos;s a certain satisfaction in continually refining
        one&apos;s own tooling.
      </P>
      <P>
        Something as seemingly insignificant as improving a reusable list
        component, revisiting a persistence strategy or refining a navigation
        transition can have implications for every subsequent application.
      </P>

      <H2 id="cultur27">Cultúr27: a more practical application</H2>
      <P>
        Cultúr27 is an example of taking that underlying foundation and
        applying it to a particular product proposition.
      </P>
      <P>
        It&apos;s a demonstration companion application for a fictional
        seventeen-day Irish-language cultural festival taking place in March
        2027.
      </P>
      <P>The festival is fictional. The engineering is real.</P>
      <P>
        I&apos;ve long thought there&apos;s considerable scope for dedicated
        mobile applications within the events and cultural sectors, particularly
        in the context of festivals and programmes which take place over an
        extended period.
      </P>
      <P>
        A downloadable PDF is grand, but it doesn&apos;t necessarily lend itself
        to discovery, personalisation or continuous engagement.
      </P>
      <P>
        An application which accompanies somebody throughout the duration of a
        festival can offer considerably more.
      </P>
      <P>
        Cultúr27 incorporates programme listings, individual event pages, search
        and filtering, venue information, booking flows, personal schedules and
        configurable content. It&apos;s also bilingual, with Irish as the default
        application language.
      </P>
      <P>
        Localisation is something I&apos;ve become particularly accustomed to
        accounting for from the outset. Retrofitting multilingual functionality
        into an established application is an unnecessarily painful exercise,
        particularly when language influences layout, navigation, content and the
        manner in which information is presented.
      </P>

      <H3 id="cultur27-gallery">A look at Cultúr27</H3>
      <Video
        src="/cultur27/walkthrough.mp4"
        poster="/cultur27/home.png"
        alt="Screen recording of Cultúr27: festival home, programme, search, schedule and profile in Irish"
        label="Walkthrough"
      >
        Programme browsing, saving events and the flows a festival attendee
        actually uses.
      </Video>
      <GalleryGrid
        label="Screenshots"
        alwaysCarousel
        images={[
          {
            src: "/cultur27/home.png",
            alt: "Cultúr27 festival home screen in Irish",
            caption:
              "An introduction to the festival, with access to the programme, schedules, venues, bookings and assistance.",
          },
          {
            src: "/cultur27/programme-day.png",
            alt: "Cultúr27 day-by-day programme",
            caption:
              "A day-by-day programme, with categorisation and discovery throughout the duration of the festival.",
          },
          {
            src: "/cultur27/event-detail.png",
            alt: "Cultúr27 individual event listing",
            caption:
              "Event information, with options to save, share or enquire further.",
          },
          {
            src: "/cultur27/search.png",
            alt: "Cultúr27 search and discovery",
            caption:
              "Search across events, categories and the wider programme.",
          },
          {
            src: "/cultur27/my-schedule.png",
            alt: "Cultúr27 personal schedule",
            caption:
              "A personalised itinerary, persisted between application sessions.",
          },
        ]}
      />
      <P>
        There&apos;s an interesting product engineering consideration here,
        too, in respect of retention.
      </P>
      <P>
        What constitutes a reason to return to an application over the course of
        seventeen days?
      </P>
      <P>
        Discovering events, building a personal itinerary, receiving relevant
        reminders, accommodating programme changes and finding information in the
        context of one&apos;s immediate circumstances are all relatively
        straightforward propositions.
      </P>
      <P>
        Collectively, however, they transform the application from a static
        reference into something with recurring utility.
      </P>

      <H2 id="ai">A smattering of AI</H2>
      <P>
        Cultúr27 also provides an opportunity to experiment with the integration
        of AI and agentic functionality within a fairly conventional mobile
        application.
      </P>
      <P>
        I&apos;m interested in the technology, although I&apos;m equally
        interested in establishing where its introduction is actually warranted.
      </P>
      <P>
        Search, filtering, scheduling, booking management and application
        navigation are largely deterministic operations. We&apos;ve been
        developing these sorts of functionality perfectly adequately for quite
        some time.
      </P>
      <P>
        There&apos;s little merit in introducing an LLM into a process simply for
        the sake of having introduced an LLM into a process.
      </P>
      <P>
        Contextual enquiries, on the other hand, present a slightly more
        interesting proposition.
      </P>
      <P>
        <em>
          What&apos;s happening this evening? Are there any events suitable for
          children tomorrow? I&apos;d like to attend a traditional music session
          after this particular event. What are my options?
        </em>
      </P>
      <P>
        An assistant with access to the festival&apos;s programme, venue
        information and relevant scheduling data could be genuinely useful in
        these circumstances.
      </P>
      <P>
        The intention is that such an assistant would operate within a clearly
        defined remit, drawing upon curated application data and exposing only
        the capabilities necessary to fulfil that remit.
      </P>
      <P>
        This ties into some of my other experimentation around{" "}
        <PostLink slug="everything-is-within-scope">SCOPE</PostLink> (Situation,
        Capabilities, Orchestration, Permissions and Evaluation) and the
        practical integration of agentic functionality into existing software
        architectures.
      </P>
      <P>
        The assistant can retrieve information, make suggestions and explain
        things. It shouldn&apos;t have unrestricted access to the database, nor
        should it be quietly making bookings or modifying somebody&apos;s
        itinerary without their authorisation.
      </P>
      <P>
        Importantly, it&apos;s also an optional component of the underlying
        architecture.
      </P>
      <P>
        If a particular application doesn&apos;t necessitate AI functionality,
        there&apos;s absolutely no reason why it should inherit it.
      </P>

      <H2 id="distribution">Development, distribution and maintenance</H2>
      <P>
        One of the more important considerations in developing these project
        starters is ensuring that they&apos;re structured for actual
        distribution and subsequent operation.
      </P>
      <P>
        Developing something which runs quite nicely in an iOS simulator is one
        thing. Getting it onto thousands of different devices, running different
        operating system versions, and maintaining it thereafter is another.
      </P>
      <P>My preferred development and distribution workflow incorporates:</P>
      <List
        items={[
          <>
            <strong>Expo development builds and expo-dev-client</strong>:
            working against the application&apos;s actual native runtime
            throughout development.
          </>,
          <>
            <strong>EAS Build</strong>: repeatable native builds for iOS and
            Android.
          </>,
          <>
            <strong>EAS Submit</strong>: uploading application binaries for
            distribution.
          </>,
          <>
            <strong>EAS Update</strong>: over-the-air delivery of compatible
            JavaScript and asset updates.
          </>,
          <>
            <strong>App Store Connect</strong>: TestFlight, application
            submissions, version management and iOS distribution.
          </>,
          <>
            <strong>Google Play Console</strong>: internal and closed testing,
            staged rollouts, production releases and Android distribution.
          </>,
          <>
            <strong>CI/CD</strong>: automating repeatable aspects of testing,
            validation, building and deployment.
          </>,
          <>
            <strong>Environment separation</strong>: maintaining distinct
            development, preview and production configurations.
          </>,
        ]}
      />
      <P>
        This is largely the same operational methodology I employ with Cogar.
      </P>
      <P>
        I&apos;m particularly appreciative of the possibilities afforded by OTA
        updates, although there are important distinctions to be made between
        remote content, application configuration, JavaScript updates and
        changes to the underlying native runtime.
      </P>
      <P>
        They aren&apos;t interchangeable, and an architecture needs to account
        for those distinctions, as well as the respective app stores&apos;
        policies.
      </P>
      <P>
        In the context of a festival application, for instance, changing the
        venue of a poetry reading on Thursday afternoon shouldn&apos;t require a
        new application release of any description.
      </P>
      <P>
        Addressing a compatible JavaScript bug might warrant an OTA update.
        Introducing a new native dependency, however, would necessitate a new
        native build.
      </P>
      <P>
        These considerations influence how I structure an application long before
        it ever finds its way onto an app store.
      </P>

      <H2 id="agentic-architecture">
        Established architecture in the age of agentic development
      </H2>
      <P>
        There&apos;s another, increasingly pertinent, benefit to developing
        one&apos;s own application foundations: how effectively they lend
        themselves to AI-assisted engineering.
      </P>
      <P>
        I make use of agentic development tools, and I&apos;m increasingly
        conscious of the importance of the context within which those tools
        operate.
      </P>
      <P>
        A documented architecture, established conventions, reusable components,
        clearly defined state management patterns and consistent application
        structure are all useful irrespective of whether a human or an agent is
        developing a particular feature.
      </P>
      <P>
        Rather than repeatedly asking an agent to determine how an application
        should be structured, I&apos;m providing it with an established structure
        within which to work.
      </P>
      <P>
        The architectural decisions have, for the most part, already been made.
      </P>
      <P>
        If I have an established convention for state management, I&apos;d rather
        an agent adhere to that convention than introduce an entirely different
        one simply because it happened to be the most convenient solution to the
        immediate problem.
      </P>
      <P>
        Similarly, I don&apos;t particularly want three different approaches to
        modal presentation, four competing button components and an entirely
        novel interpretation of application theming by the time I&apos;ve
        developed my fifth feature.
      </P>
      <P>
        The engineering principles haven&apos;t fundamentally changed. If
        anything, consistency, documentation and architectural discipline have
        become more important.
      </P>

      <H2 id="cogar">Where Cogar fits into all of this</H2>
      <P>
        Cogar is by far the most substantial demonstration of my mobile
        development capabilities.
      </P>
      <P>
        It&apos;s an independently developed social media platform with
        thousands of registered users, incorporating messaging, content feeds,
        multimedia, notifications, community functionality, moderation,
        localisation and the various complexities associated with operating a
        live social platform.
      </P>
      <P>
        But Cogar is also one particular product, developed to address one
        particular set of requirements.
      </P>
      <P>
        Much of what I&apos;ve learnt through its development and subsequent
        operation informs the architecture of these newer projects.
      </P>
      <P>The scaffold demonstrates how I approach starting an application.</P>
      <P>
        Cultúr27 demonstrates how that foundation can be adapted to a particular
        domain.
      </P>
      <P>
        Cogar demonstrates what happens when an application makes its way into the
        hands of several thousand people and becomes an ongoing engineering
        responsibility.
      </P>
      <P>
        There are different considerations at each of those stages, and I rather
        enjoy the entirety of that process.
      </P>

      <H2 id="whats-next">What&apos;s next?</H2>
      <P>
        I intend to continue expanding this little ecosystem of mine, developing
        further domain-specific project starters around event management,
        ticketing, media, community platforms and other areas which I find
        interesting.
      </P>
      <P>The underlying foundation will continue to evolve in tandem.</P>
      <P>
        There&apos;s a practical commercial proposition in all of this, of
        course. The ability to take an idea, configure an established
        engineering foundation around its requirements, develop the product,
        distribute it and subsequently maintain it is a useful capability for an
        independent developer or a small product studio.
      </P>
      <P>
        But there&apos;s also a degree of personal interest in seeing how far I
        can refine the process.
      </P>
      <P>
        How much of mobile development can be made repeatable without making the
        products themselves formulaic? How much can be abstracted without
        introducing unnecessary abstraction? How effectively can established
        engineering practices accommodate the emergence of agentic development?
      </P>
      <P>
        These are interesting questions, and ones I&apos;ll continue to explore
        through actually building things.
      </P>
      <P>
        I&apos;ve been developing software for quite a number of years now.
        There remains something particularly satisfying about starting with an
        idea and eventually having a functioning application sitting on my phone.
      </P>
      <P>That particular novelty hasn&apos;t worn off yet.</P>
      <P>
        You can explore the projects in the{" "}
        <Link
          href="/#work"
          className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
        >
          Mobile App Development
        </Link>{" "}
        section of my portfolio. Cogar itself remains available at{" "}
        <ExtLink href="https://cogar.ie">cogar.ie</ExtLink>.
      </P>
    </>
  );
}

export const mobileDemos: Post = {
  slug: "mobile-scaffold-and-cultur27",
  title: "Mobile Engineering: From Scaffold to Product",
  subtitle:
    "Some thoughts on React Native, reusable architecture and the development of my next generation of mobile applications.",
  description:
    "React Native, Expo, Zustand and reusable mobile foundations: the Busy Little Pixels scaffold, Cultúr27, agentic helpers, and the same CI/CD and OTA discipline as production apps like Cogar.",
  date: "2026-12-10",
  readingMinutes: 14,
  draft: true,
  tags: ["Mobile", "React Native", "Expo", "Product engineering"],
  toc: [
    { id: "technological-preferences", label: "Some technological preferences" },
    {
      id: "mobile-framework",
      label: "Developing my own little mobile framework",
    },
    {
      id: "mobile-scaffold",
      label: "The Busy Little Pixels mobile scaffold",
    },
    { id: "scaffold-gallery", label: "A look at the scaffold" },
    {
      id: "cultur27",
      label: "Cultúr27: a more practical application",
    },
    { id: "cultur27-gallery", label: "A look at Cultúr27" },
    { id: "ai", label: "A smattering of AI" },
    {
      id: "distribution",
      label: "Development, distribution and maintenance",
    },
    {
      id: "agentic-architecture",
      label: "Established architecture in the age of agentic development",
    },
    { id: "cogar", label: "Where Cogar fits into all of this" },
    { id: "whats-next", label: "What's next?" },
  ],
  Body,
};