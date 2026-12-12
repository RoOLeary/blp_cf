import type { ReactNode } from "react";
import { GalleryGrid } from "@/components/blog/gallery-grid";
import { Callout, H2, H3, Lead, List, P, Video } from "@/components/blog/prose";
import { Link } from "@/i18n/navigation";
import type { Post } from "./types";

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
        Two further additions to my growing little family of mobile
        applications.
      </Lead>
      <Callout>
        <ExtLink href="https://xn--comhdhil-eza.busylittlepixels.com/">
          Comhdháil
        </ExtLink>
        {" — "}conference and events.{" "}
        <ExtLink href="https://xn--cisen-0qa.busylittlepixels.com/">Ciseán</ExtLink>
        {" — "}storefront and shopping. Both live now.
      </Callout>
      <P>
        Conference apps, news apps, in-house companions for events.
        That&apos;s where I started with mobile development, way back when.
      </P>
      <P>
        A fairly substantial chunk of my professional career was spent working
        at the intersection of media, technology and events. My years at{" "}
        <ExtLink href="https://thenextweb.com">The Next Web</ExtLink> (as it
        then was) afforded me the opportunity to develop a variety of
        applications in that particular space.
      </P>
      <P>
        News applications, conference companions, internal tools and the like.
        Some were consumer-facing, others were of little interest to anybody
        outside the organisation, but God help you if they weren&apos;t working
        on the morning of a conference.
      </P>
      <P>
        Factor in a few years spent magpie-ing elsewhere in the wonderful world
        of software development.
      </P>
      <P>
        My time at <ExtLink href="https://picnic.app/">Picnic</ExtLink> here in
        the Netherlands also warrants a mention. Granted, my focus there was
        predominantly on the web side of things, including bridging the gap
        between the various web properties and the mobile application. Working
        within a business where the mobile experience was so central to the
        entire operation did, however, rekindle my interest in mobile
        development.
      </P>
      <P>
        Something about it appealed to the nerd in me again. N&apos;fheadar.
      </P>
      <P>
        When I returned to mobile development in earnest, two and a half years
        ago, I found it had never been easier (with or without Cylon
        assistance) to develop genuinely rich mobile experiences.
      </P>
      <P>
        Things had come on considerably in the intervening years, both in terms
        of the technology itself and the tooling available to develop,
        distribute and maintain mobile applications.
      </P>
      <P>I&apos;ve been having quite a bit of fun with it ever since.</P>

      <H2 id="why-these-two">So, why these two?</H2>
      <P>Allow me to introduce two of my latest works:</P>
      <List
        items={[
          <>
            <strong>
              <ExtLink href="https://xn--comhdhil-eza.busylittlepixels.com/">
                Comhdháil
              </ExtLink>
            </strong>{" "}
            — a configurable application framework for conferences and
            professional events.
          </>,
          <>
            <strong>
              <ExtLink href="https://xn--cisen-0qa.busylittlepixels.com/">Ciseán</ExtLink>
            </strong>{" "}
            — a white-label application framework for mobile commerce.
          </>,
        ]}
      />
      <P>
        Given my professional background in conferences, media and e-commerce,
        both seemed fairly obvious candidates for the next iteration of my
        mobile development portfolio. They&apos;re domains I&apos;m familiar
        with, both technically and operationally, and ones in which I&apos;ve
        developed a few opinions over the years.
      </P>
      <P>
        As I&apos;ve touched upon in previous articles, I&apos;ve spent a
        considerable amount of time developing and refining my own foundations
        for mobile application development. I&apos;m now taking that a step
        further by developing more specialised frameworks, pre-loaded with the
        functionality associated with particular types of applications.
      </P>
      <P>The objective is to get to a point where I can, quite literally, plug in and play.</P>
      <P>
        If the opportunity arises to develop a conference application, I&apos;d
        rather be in a position to start with a functioning programme,
        directory, networking facility and digital pass than spend the first
        fortnight developing variations of things I&apos;ve already developed
        several times before.
      </P>
      <P>
        Equally, much as I appreciate AI-assisted development, I&apos;m not
        particularly enamoured with the idea of firing a comprehensive list of
        requirements at an LLM every time I start a new project and inviting
        the inevitable avalanche of AI-generated slop into my repository.
      </P>
      <P>
        There&apos;s a great deal to be said for having an established, tested
        and familiar codebase, with clearly defined architectural conventions
        and functional boundaries, particularly when working with AI.
      </P>
      <P>
        I&apos;m doing a fair bit of that work now so that I can get to the
        good stuff a little faster later on.
      </P>
      <P>
        The branding, the interfaces, the integrations, the experimentation and
        the peculiarities of a given project that make it interesting in its
        own right.
      </P>

      <H2 id="comhdhail">Comhdháil — the fundamentals are the same</H2>
      <P>
        <em>
          <span lang="ga">Comhdháil</span>: the Irish word for a conference,
          assembly or gathering.
        </em>
      </P>
      <P>
        For the purposes of demonstrating{" "}
        <ExtLink href="https://xn--comhdhil-eza.busylittlepixels.com/">
          Comhdháil
        </ExtLink>
        , I&apos;ve created NS26, a fictitious three-day technology summit
        taking place at the Convention Centre in Dublin, from 12–14 March 2027.
      </P>
      <Callout>
        The conference is entirely fabricated. The functional and operational
        considerations that informed the development of the application are
        anything but.
      </Callout>

      <H3 id="different-product">Same functional ballpark, slightly different game</H3>
      <P>
        It would have been relatively straightforward to take my existing
        festival companion application, throw in a few keynote speakers,
        change the branding and call it a conference app.
      </P>
      <P>
        There&apos;s certainly a considerable degree of functional overlap
        between the two. The nature of the experience, however, is sufficiently
        different to merit its own dedicated approach.
      </P>
      <P>
        A cultural festival taking place over a fortnight is largely an exercise
        in discovery. People explore what&apos;s happening, find events of
        interest, familiarise themselves with venues and gradually build out a
        personal itinerary.
      </P>
      <P>
        A professional conference is a rather more condensed affair.
      </P>
      <P>
        You&apos;ve three days, multiple concurrent tracks, exhibitors, speakers,
        press, sponsors, thousands of delegates and an operations team
        attempting to keep the whole thing ticking over.
      </P>
      <P>
        You&apos;ve also got a delegate who wants to know where they&apos;re
        supposed to be in ten minutes, who that person they met at lunch was,
        and whether they&apos;ve enough time to grab a coffee before the next
        session.
      </P>
      <P>
        There&apos;s a practical immediacy to the experience that needs to be
        reflected in the application, both in terms of functionality and how
        readily accessible that functionality is.
      </P>
      <P>And, invariably, something will have changed.</P>

      <H3 id="walkthrough">Comhdháil — application walkthrough</H3>
      <Video
        src="/comhdhail/walkthrough.mp4"
        poster="/comhdhail/home.png"
        alt="Screen recording of Comhdháil: home, directory, networking, badge, sessions and news"
        label="Walkthrough"
      >
        Home, directory, a connection request, badge pass, the drawer, a
        session, and the live news feed — about a minute on device.
      </Video>
      <P>
        The NS26 build is live on{" "}
        <ExtLink href="https://xn--comhdhil-eza.busylittlepixels.com/">
          comhdáil.busylittlepixels.com
        </ExtLink>
        .
      </P>

      <H3 id="comhdhail-features">A little look around</H3>
      <P>
        Comhdháil incorporates much of the functionality that I&apos;d consider
        useful in the context of a professional conference:
      </P>
      <List
        items={[
          <>
            <strong>Personalised home</strong>: live news ticker, relevant
            sessions, quick access to the delegate&apos;s pass and commonly used
            functionality.
          </>,
          <>
            <strong>Programme</strong>: multiple days and tracks, personal
            schedules, clash warnings, reminders and session-specific Q&amp;A.
          </>,
          <>
            <strong>Directory</strong>: searchable listings of speakers,
            delegates, exhibitors, companies and sessions.
          </>,
          <>
            <strong>Networking</strong>: profiles, connection requests and the
            facility to attach a personal note.
          </>,
          <>
            <strong>Digital passes</strong>: QR-based identification, check-in
            functionality and differentiated access.
          </>,
          <>
            <strong>News and communications</strong>: programme changes,
            announcements and logistical information.
          </>,
          <>
            <strong>Role-based functionality</strong>: different experiences and
            permissions for delegates, speakers, press, exhibitors and
            operational staff.
          </>,
        ]}
      />
      <GalleryGrid
        label="Comhdháil — application screenshots"
        alwaysCarousel
        images={[
          {
            src: "/comhdhail/home.png",
            alt: "Comhdháil home with live ticker, pass card and featured sessions",
            caption:
              "Personalised home: live ticker, pass access and the sessions that matter today.",
          },
          {
            src: "/comhdhail/sessions.png",
            alt: "Comhdháil programme by day and track",
            caption:
              "Programme by day and track, with pinning and session Q&amp;A.",
          },
          {
            src: "/comhdhail/session.png",
            alt: "Session detail with save, reminder and ask-a-question",
            caption: "Session detail: speakers, reminders and on-stage Q&amp;A.",
          },
          {
            src: "/comhdhail/connect.png",
            alt: "Speaker profile with in-app connection request",
            caption:
              "Networking with a note attached — before you lose them in the hall.",
          },
          {
            src: "/comhdhail/badge.png",
            alt: "Comhdháil badge pass QR code",
            caption: "Digital pass: full-screen QR for doors and lounges.",
          },
          {
            src: "/comhdhail/news.png",
            alt: "Comhdháil news feed with programme and logistics updates",
            caption:
              "News and logistics when the programme moves faster than the printed agenda.",
          },
          {
            src: "/comhdhail/profile.png",
            alt: "Delegate profile with pinned count, event code and access level",
            caption: "Delegate profile, access level and on-site tools.",
          },
          {
            src: "/comhdhail/drawer.png",
            alt: "Comhdháil navigation drawer with directory and on-site tools",
            caption: "Directory and on-site tools, independent of the tab bar.",
          },
        ]}
      />
      <P>
        There&apos;s nothing particularly revolutionary about any of that, nor
        does there need to be.
      </P>
      <P>
        I&apos;ve had occasion to work with a number of third-party conference
        platforms over the years and, in my experience, they don&apos;t often
        (read: rarely) quite hit the mark.
      </P>
      <P>
        They&apos;re generally quite comprehensive on paper. In practice,
        there&apos;s invariably a degree of compromise involved in trying to
        shoehorn the operational requirements of an organisation into the
        functional constraints of somebody else&apos;s application.
      </P>
      <P>
        By the second day of the conference, half of the functionality that the
        application was commissioned to provide is being facilitated by a
        WhatsApp group.
      </P>
      <P>Sin scéal eile.</P>

      <H2 id="cisean">Ciseán — something for the shoppers</H2>
      <P>
        <em>
          <span lang="ga">Ciseán</span>: the Irish word for a basket.
        </em>
      </P>
      <P>
        The second application concerns itself with mobile commerce, a space in
        which my time at Picnic afforded me an appreciation of some of the
        complexities lurking beneath an ostensibly straightforward shopping
        experience.
      </P>
      <P>
        The end user is throwing a carton of milk into a basket. Behind the
        scenes, there are considerations in respect of product availability,
        pricing, identity, persistence, fulfilment and a whole host of other
        things.
      </P>
      <P>The user, quite understandably, just wants their milk.</P>
      <P>
        Much as with Comhdháil, there are a number of established functional and
        UX conventions associated with shopping applications that can be
        developed independently of the brand, catalogue or commercial
        infrastructure that will ultimately underpin them.
      </P>
      <P>
        I&apos;m also of the opinion that a mobile shopping application should
        be a little more than an existing e-commerce website shoehorned into a
        WebView.
      </P>
      <P>
        There&apos;s quite a bit of scope for doing interesting things with
        product discovery, personalisation, notifications, local persistence
        and the ongoing relationship with a customer.
      </P>
      <P>Ciseán incorporates the following:</P>
      <List
        items={[
          "Product catalogues, collections and merchandising.",
          "Product search and discovery.",
          "Individual product listings.",
          "Shopping bag and purchase flows.",
          "Account management and order history.",
          "An optional, permission-controlled AI shopping assistant.",
        ]}
      />

      <H3 id="cisean-walkthrough">Ciseán — application walkthrough</H3>
      <Video
        src="/mobile-frameworks/frameworks-walkthrough.mp4"
        poster="/cisean/01-home.png"
        alt="Screen recording of the Ciseán storefront reference build: catalog, bag, and assistant"
        label="Walkthrough"
      >
        Catalog, product detail, bag, assistant and account — the storefront
        demonstration from the combined on-device recording.
      </Video>
      <GalleryGrid
        label="Ciseán — application screenshots"
        alwaysCarousel
        images={[
          {
            src: "/cisean/01-home.png",
            alt: "Ciseán store home with collections and featured products",
            caption:
              "Home: collections, featured lines and the merchandising story at the top of the funnel.",
          },
          {
            src: "/cisean/02-search.png",
            alt: "Ciseán product search",
            caption: "Search and discovery across the catalog.",
          },
          {
            src: "/cisean/03-product.png",
            alt: "Ciseán product detail",
            caption: "Product detail: variants, media and the path to bag.",
          },
          {
            src: "/cisean/04-cart.png",
            alt: "Ciseán shopping bag",
            caption: "Shopping bag and the commerce moment the framework is built around.",
          },
          {
            src: "/cisean/05-assistant.png",
            alt: "Ciseán shopping assistant",
            caption:
              "An optional assistant with clear permissions — on when configured, absent when not.",
          },
          {
            src: "/cisean/06-profile.png",
            alt: "Ciseán account and orders",
            caption: "Account, orders and the ongoing customer relationship.",
          },
        ]}
      />
      <P>
        The idea isn&apos;t to develop another proprietary e-commerce ecosystem.
      </P>
      <P>
        An organisation may already have a perfectly adequate means of managing
        its catalogue, stock, customer accounts and transactions. Ideally, the
        application would integrate with those existing services.
      </P>
      <P>
        The mobile application is another interface into that business, and
        there&apos;s quite a bit of room for experimentation in terms of how
        that interface might work.
      </P>

      <H2 id="configurable">Configurable by design</H2>
      <P>
        I&apos;m a little wary of the word <em>template</em>.
      </P>
      <P>
        Anybody who&apos;s spent a sufficient amount of time developing software
        will probably be familiar with the consequences of copying an existing
        project, changing a few things and hoping for the best.
      </P>
      <P>
        Six weeks later, you&apos;re wondering why last year&apos;s sponsor is
        still appearing in the navigation drawer.
      </P>
      <P>
        What I&apos;m endeavouring to develop is a series of functionally
        specialised frameworks with a considerable degree of flexibility in
        terms of their implementation.
      </P>
      <P>
        In the context of Comhdháil, for example, that means accommodating
        differences in:
      </P>
      <List
        items={[
          "Branding, typography and visual identity.",
          "Event dates, venues and programme structures.",
          "Tracks, session types and associated functionality.",
          "Networking preferences and directory visibility.",
          "User roles, permissions and access levels.",
          "The inclusion or exclusion of entire functional modules.",
          "Language and localisation.",
          "Backend services, authentication and third-party integrations.",
          "Associated administrative and management interfaces.",
        ]}
      />
      <P>
        A one-day community event probably doesn&apos;t need a dedicated media
        lounge. A trade exhibition might place greater emphasis on its
        exhibitors and networking functionality than on its programme of talks.
      </P>
      <P>
        Similarly, a retailer might have absolutely no interest in incorporating
        an AI-powered shopping assistant. Grand. Leave it out.
      </P>
      <P>
        The underlying architecture should accommodate those decisions without
        necessitating a substantial rewrite.
      </P>
      <P>
        This is also where the logical separation of UI components, application
        state, business logic and data services becomes particularly important.
        The individual elements of functionality should be sufficiently
        self-contained to be included, excluded, extended or repurposed without
        inadvertently introducing a dependency on something entirely unrelated.
      </P>
      <P>
        It makes for a considerably more maintainable application and,
        incidentally, a much more manageable environment in which to avail of
        AI-assisted development.
      </P>

      <H2 id="application-management">
        From content management to application management
      </H2>
      <P>I&apos;m an erstwhile CMS specialist.</P>
      <P>
        A good many years of my career were spent developing content management
        solutions for universities, financial institutions, government
        departments and the occasional European Union website.
      </P>
      <P>
        Much of that work involved developing the structures, interfaces and
        permissions that afforded non-technical people the ability to manage
        relatively complex digital properties independently of their
        development teams.
      </P>
      <P>
        Develop the website, develop the means by which its content could be
        managed and, all going well, the organisation could get on with its
        business without having to ring a developer every time somebody spotted
        a typo.
      </P>
      <P>
        Over the past couple of years, I&apos;ve found myself revisiting that
        particular discipline in a slightly different context.
      </P>
      <P>
        We&apos;re still managing content, but we&apos;re also managing the
        application itself.
      </P>
      <P>
        <ExtLink href="https://cogar.ie">Cogar</ExtLink> has afforded me a
        particularly interesting opportunity to explore this. In developing and
        maintaining a live mobile application, I&apos;ve also had to develop
        the accompanying management infrastructure.
      </P>
      <P>
        That encompasses everything from conventional content and user management
        to application configuration, functional availability, permissions,
        moderation and other operational considerations.
      </P>
      <P>
        I&apos;ve become quite interested in the notion of an{" "}
        <strong>Application Management System</strong>, and how that might be
        applied more generically to the various applications I&apos;m
        developing.
      </P>
      <P>Take a conference companion, for instance.</P>
      <P>
        You have the delegate&apos;s mobile application, potentially a separate
        interface for speakers or press, a check-in facility and an
        administrative interface for the operations team.
      </P>
      <P>
        Each is interacting with the same underlying data and services, but
        with markedly different functional requirements and permissions.
      </P>
      <P>
        Then there are the infrastructural considerations. I&apos;m particularly
        fond of Supabase and PostgreSQL, but an organisation may have an
        existing identity provider, an established CRM or a perfectly functional
        backend of its own.
      </P>
      <P>
        Maintaining a logical separation between the interfaces, the
        application logic and the underlying services affords a considerable
        degree of flexibility in that regard.
      </P>
      <P>There&apos;s plenty of scope for further exploration there, chomh maith.</P>

      <H2 id="distribution">The decidedly less glamorous bits</H2>
      <P>
        An integral part of developing these frameworks has been establishing a
        consistent means of building, distributing, updating and maintaining
        them.
      </P>
      <P>
        Again, this is where I&apos;m particularly appreciative of Expo and the
        surrounding EAS ecosystem, alongside App Store Connect, TestFlight and
        Google Play Console.
      </P>
      <P>
        There are three distinct types of change to account for when developing
        and maintaining a mobile application:
      </P>
      <List
        items={[
          <>
            <strong>Content and configuration</strong>: remotely managed data,
            programme changes, catalogues, announcements and configurable
            functionality.
          </>,
          <>
            <strong>Application logic and presentation</strong>: compatible
            JavaScript and asset updates that can be distributed over the air
            using EAS Update.
          </>,
          <>
            <strong>Native functionality</strong>: changes to the native runtime
            or dependencies that require a new application binary.
          </>,
        ]}
      />
      <P>
        The distinction is particularly pertinent in the context of a conference
        application.
      </P>
      <P>
        If a speaker changes rooms at half past nine on a Saturday morning, the
        programme team should be able to reflect that immediately through their
        management interface.
      </P>
      <P>
        If there&apos;s an issue with how that information is being presented
        within the application, I may be able to address it over the air.
      </P>
      <P>
        If I&apos;m introducing a new native dependency, that&apos;s a different
        kettle of fish altogether.
      </P>
      <P>
        Having the infrastructure, conventions and processes in place to
        accommodate all of that from the outset makes life considerably easier
        further down the line.
      </P>
      <P>
        Much of that work is invisible in the little demonstration videos, but
        it&apos;s a fairly substantial part of what I&apos;ve been developing.
      </P>

      <H2 id="family">A growing little family</H2>
      <P>My mobile application portfolio is gradually taking on a life of its own.</P>
      <List
        items={[
          <>
            <strong>Cogar</strong> is, of course, the live social and community
            application, and the source of a considerable amount of practical
            experience in developing, deploying and maintaining mobile
            applications.
          </>,
          <>
            <strong>Comhdháil</strong> concerns itself with conferences,
            professional events and the various operational considerations
            associated with them.
          </>,
          <>
            <strong>Ciseán</strong> is an exploration of mobile commerce,
            product discovery and customer engagement.
          </>,
        ]}
      />
      <P>
        I&apos;ll be adding further applications to the collection, including
        ticketing, media, membership and other domain-specific frameworks.
      </P>
      <P>And yes, they&apos;ll probably all have Irish names. Ar ndóigh.</P>
      <P>
        There&apos;s a commercial consideration to all of this, naturally
        enough. Having much of the groundwork already done makes the prospect
        of developing a dedicated mobile application considerably more
        accessible to organisations that might not otherwise have the resources
        to commission one.
      </P>
      <P>
        For the moment, though, I&apos;m enjoying the exercise in its own
        right. Each application affords me an opportunity to explore a
        different set of requirements, experiment with functionality and
        further refine the underlying architecture.
      </P>
      <P>
        I&apos;m gradually accumulating a fairly comprehensive collection of
        things that I won&apos;t have to develop from scratch again.
      </P>
      <P>
        Less reinventing the wheel, fewer opportunities for the Cylons to make
        an absolute hames of my codebase, and considerably more time for the
        interesting bits.
      </P>
      <P>Sin é. Ar aghaidh linn.</P>
      <P>
        Comhdháil and Ciseán are both available to explore in the{" "}
        <Link
          href="/#work"
          className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
        >
          Mobile App Development
        </Link>{" "}
        section of my portfolio at{" "}
        <ExtLink href="https://busylittlepixels.com">Busy Little Pixels</ExtLink>
        . Try{" "}
        <ExtLink href="https://xn--comhdhil-eza.busylittlepixels.com/">
          comhdáil.busylittlepixels.com
        </ExtLink>{" "}
        and{" "}
        <ExtLink href="https://xn--cisen-0qa.busylittlepixels.com/">Ciseán</ExtLink>.
      </P>
      <P>
        Cogar, meanwhile, continues to do its own thing over at{" "}
        <ExtLink href="https://cogar.ie">cogar.ie</ExtLink>.
      </P>
    </>
  );
}

export const comhdhail: Post = {
  slug: "comhdhail-agus-cisean",
  title: "Brass Tacks: Comhdháil & Ciseán",
  subtitle:
    "Two further additions to my growing little family of mobile applications.",
  description:
    "Announcing Comhdháil and Ciseán — configurable frameworks for conferences and mobile commerce, pre-loaded so the work shifts to branding, experience and commercialisation.",
  date: "2026-12-12",
  readingMinutes: 18,
  tags: ["Mobile", "React Native", "Expo", "Cogar", "Product engineering"],
  toc: [
    { id: "why-these-two", label: "So, why these two?" },
    { id: "comhdhail", label: "Comhdháil — the fundamentals are the same" },
    {
      id: "different-product",
      label: "Same functional ballpark, slightly different game",
    },
    { id: "walkthrough", label: "Comhdháil — walkthrough" },
    { id: "comhdhail-features", label: "A little look around" },
    { id: "cisean", label: "Ciseán — something for the shoppers" },
    { id: "cisean-walkthrough", label: "Ciseán — walkthrough" },
    { id: "configurable", label: "Configurable by design" },
    {
      id: "application-management",
      label: "From content management to application management",
    },
    { id: "distribution", label: "The decidedly less glamorous bits" },
    { id: "family", label: "A growing little family" },
  ],
  Body,
};