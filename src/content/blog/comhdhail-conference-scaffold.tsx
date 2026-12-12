import type { ReactNode } from "react";
import { GalleryGrid } from "@/components/blog/gallery-grid";
import { Callout, H2, H3, Lead, List, P, PullQuote, Video } from "@/components/blog/prose";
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
        Conference apps, news apps, in-house companions for events: that&apos;s
        where I started with mobile dev, waaaay back in the dark ages.
      </Lead>
      <P>
        A decent stretch of my career has been spent in that world. Years at
        The Next Web, as it then was, across media, events and the in-house
        mobile applications that sat beside them. Corporate work of the same
        shape: the programme in your pocket, the live ticker, the thing you
        open between sessions because the printed agenda is already wrong.
      </P>
      <P>
        I was writing those applications when React Native was still a
        relatively new kid on the block. News products that had to feel like a
        publisher. Conference products that had to survive a floor. Internal
        apps that nobody would put on a billboard, but which the operations
        team would feel immediately if they went down on the morning of day
        one.
      </P>
      <P>
        Factor in a few years&apos; gap while I was off magpie-ing something
        else. When I returned to mobile development in earnest, two and a half
        years ago, I found it had never been easier — even without AI — to
        create rich mobile experiences.
      </P>
      <P>
        The problems have not changed much. Badge at the door. Clashes in the
        programme. A name you meant to catch after the keynote. A schedule
        that moved fifteen minutes while you were in the queue for coffee. A
        newsroom that needs the same application to behave like a news
        application, not a brochure with push notifications taped on.
      </P>
      <P>
        What has changed is that I no longer want to start that work from a
        blank repository. I wrote recently about{" "}
        <PostLink slug="mobile-scaffold-and-cultur27">
          the Busy Little Pixels mobile foundation
        </PostLink>{" "}
        and Cultúr27, a festival companion for a fictional Irish-language
        programme. That piece was about the engineering groundwork: navigation,
        theming, persistence, releases, and what happens when you point the
        same foundation at a particular domain.
      </P>
      <P>
        This is me coming back to the domain I started in, with that
        groundwork in place.
      </P>
      <P>
        <strong>Comhdháil</strong> is a plug-and-play framework for conferences
        and events: badge, programme, network and live ops. The demonstration
        event is NS26, a fictional three-day summit at the Convention Centre in
        Dublin. The floor plan is invented. The jobs on the floor I have
        watched — and shipped for — before.
      </P>
      <Callout>
        The conference is fictional. The operational problem is one I have
        been solving, on and off, for years.
      </Callout>

      <H2 id="different-product">Same ballpark, dedicated approach</H2>
      <P>
        It would have been tempting to reskin Cultúr27, swap in some keynote
        titles, and call it a conference app. That would have been a mistake.
      </P>
      <P>
        A multi-day cultural festival is a discovery problem. People browse,
        save a handful of events, build an itinerary, and come back over days
        or a fortnight. Language, venues and a sense of occasion do most of
        the work.
      </P>
      <P>
        This is certainly the same functional ballpark. Programme, venues, a
        personal schedule, something in your pocket when the printed agenda is
        already wrong. The game, though, is subtle enough in nuance to merit
        its own dedicated approach.
      </P>
      <P>
        A professional conference is an operations problem, compressed into
        seventy-two hours. Delegates need to get through a door. They need to
        know which of three overlapping tracks they actually meant to sit in.
        They need to find a speaker, an exhibitor, a press contact, or the
        person they spoke to at lunch whose name they have already forgotten.
        They need to hear that the opening has moved, that lost property is at
        the cloak desk, that the media lounge is live in the west atrium.
      </P>
      <P>
        The companion application has to behave like a tool you pick up between
        sessions, not a brochure you consulted once on the train.
      </P>
      <PullQuote>
        You don&apos;t browse a conference. You survive it, preferably with a
        better agenda than the one you arrived with.
      </PullQuote>
      <P>
        That nuance is why Comhdháil exists as its own framework, rather than
        as a content pack on top of the festival app. Same foundation: React
        Native, Expo, TypeScript, Expo Router, the Busy Little Pixels visual
        language. A dedicated shape for the game actually being played.
      </P>

      <H2 id="comhdhail">Comhdháil, NS26</H2>
      <P>
        The demonstration is a three-day summit, 12–14 March 2027, themed
        around product, platform and people. The attendee in the recordings is
        me, as a delegate, with a badge, five pinned sessions, and the usual
        slightly optimistic plan for the day.
      </P>
      <P>
        The name is deliberate. <span lang="ga">Comhdháil</span> is Irish for
        conference, assembly, gathering. Cogar means a whisper. Cultúr27 wears
        the language in the product. I like products that know where they come
        from, even when the interface of a particular deployment happens to be
        in English.
      </P>
      <P>
        NS26 is a code, not a brand I intend to take to market. It stands in
        for whatever the next real event is called. The interesting question is
        how much of the application can be swapped — identity, dates, tracks,
        copy, access roles, which modules are even present — without
        dismantling the thing.
      </P>

      <H3 id="walkthrough">A pass through the floor</H3>
      <Video
        src="/comhdhail/walkthrough.mp4"
        poster="/comhdhail/home.png"
        alt="Screen recording of Comhdháil, a plug-and-play framework for conferences and events: home, search, speakers, badge, sessions, news and profile"
        label="Walkthrough"
      >
        Home, directory, a connection request, badge pass, the drawer, a
        session, and the live news feed — about a minute on device.
      </Video>
      <GalleryGrid
        label="Screenshots"
        alwaysCarousel
        images={[
          {
            src: "/comhdhail/home.png",
            alt: "Comhdháil home with live ticker, pass card and featured sessions",
            caption:
              "A personalised home: live ticker, a pass you can open in one tap, and the sessions that matter today.",
          },
          {
            src: "/comhdhail/sessions.png",
            alt: "Comhdháil programme by day and track",
            caption:
              "Programme by day and track. Hearts pin a session to your agenda; a toggle pre-submits a question for the on-stage Q&A.",
          },
          {
            src: "/comhdhail/session.png",
            alt: "Session detail with save, reminder and ask-a-question",
            caption:
              "Session detail: speakers, a reminder, and Q&A that sends as you — not as a generic delegate.",
          },
          {
            src: "/comhdhail/connect.png",
            alt: "Speaker profile with in-app connection request",
            caption:
              "Networking is a first-class flow. Toggle connect, add a note, send the request before you lose them in the hall.",
          },
          {
            src: "/comhdhail/badge.png",
            alt: "Comhdháil badge pass QR code",
            caption:
              "The badge lives in the phone. Full-screen QR for session doors, the media lounge, and express entry.",
          },
          {
            src: "/comhdhail/news.png",
            alt: "Comhdháil news feed with programme and logistics updates",
            caption:
              "When the opening moves fifteen minutes, the application should know before the queue does.",
          },
          {
            src: "/comhdhail/profile.png",
            alt: "Delegate profile with pinned count, event code and access level",
            caption:
              "A delegate profile: pinned sessions, event code, access level, and the on-site tools underneath.",
          },
          {
            src: "/comhdhail/drawer.png",
            alt: "Comhdháil navigation drawer with directory and on-site tools",
            caption:
              "Directory, on-site tools and account, independent of whichever tabs a particular event turns on.",
          },
        ]}
      />
      <P>
        The live NS26 demonstration is{" "}
        <ExtLink href="https://comhdail.busylittlepixels.com/">here</ExtLink>.
      </P>

      <H2 id="whats-in-it">What the scaffold actually does</H2>
      <P>
        The walkthrough is a minute of tapping. Underneath it is a fairly
        opinionated map of conference work.
      </P>
      <List
        items={[
          <>
            <strong>Home</strong>: a greeting, a live ticker of what is
            happening on the floor, and a carousel of the next useful action
            — build your schedule, open your pass, get to a featured session.
          </>,
          <>
            <strong>Programme</strong>: days, tracks, clash warnings, pinning
            to a personal agenda, and per-session Q&amp;A that can be armed
            before you sit down.
          </>,
          <>
            <strong>Directory</strong>: one search across speakers, delegates,
            exhibitors and sessions. Company pages carry booth location, the
            people on the stand, and the talks they are giving.
          </>,
          <>
            <strong>Networking</strong>: a connection request with a note,
            tied to the person you actually met, not a pile of scanned
            LinkedIn URLs you will never open.
          </>,
          <>
            <strong>On-site</strong>: badge QR for doors and lounges, a
            scanner for check-in, a media lounge for press, and camera access
            that is asked for on the screen that needs it — not at launch.
          </>,
          <>
            <strong>News</strong>: programme changes, logistics, saved
            updates. The application of record for &ldquo;where do I actually
            go now?&rdquo;
          </>,
          <>
            <strong>Access</strong>: the demonstration attendee is a Delegate.
            Speakers, press, exhibitors and crew are different shapes of the
            same identity, not a second application.
          </>,
        ]}
      />
      <P>
        None of this is exotic. Conference applications have been doing
        versions of it for years, often badly, often as a PDF with extra
        steps, often commissioned too late and abandoned the Monday after. I
        have worked with enough third-party conference tools to know they do
        not often — read: rarely — hit the mark. Close enough to demo. Rarely
        close enough for the floor. You spend the event in a group chat that
        is doing the job the application was bought to do.
      </P>
      <P>
        The point of a framework is that those flows are already designed,
        already wired, and already sitting on a release pipeline. What changes
        per event is the configuration, not the argument about whether you need
        a badge screen.
      </P>

      <H2 id="configurable">Configurable, not cloned</H2>
      <P>
        I am wary of the word template. Templates tend to leak. You start with
        a tidy starter and six weeks later you have a fork you are frightened
        to touch, because the last event&apos;s sponsors are still hardcoded in
        a tab bar.
      </P>
      <P>
        A scaffold, as I am using the term, is the opposite of that. The
        product shape is stable. The event is data.
      </P>
      <P>For Comhdháil, that means the following are intended to be swapped:</P>
      <List
        items={[
          "Name, identity, palette and typography — or keep the Busy Little Pixels language if the event wants that sharpness.",
          "Dates, venue, timezone, and the event code on the badge.",
          "Tracks, session types, and whether Q&A, reminders or clash warnings are on.",
          "Who may appear in the directory, and whether networking is open, opt-in, or off.",
          "Access roles: delegate, speaker, press, exhibitor, crew.",
          "Which modules ship at all. A one-day community meetup does not need a media lounge. A trade show might not need Q&A.",
          "Copy and language. Irish-first, English-first, or both, decided before the first screen is typeset — not bolted on afterwards.",
          "Which interfaces are in play: the delegate app, a speaker or press view, the back-office programme desk.",
          "Where the application actually lives: hosted backend, existing identity provider, the organisation's own Postgres, a CRM that is not going anywhere.",
        ]}
      />
      <P>
        What does not get reinvented is the unglamorous remainder: nested
        navigation, persistence, accessibility, haptics, environment
        separation, EAS builds, TestFlight, Play tracks, and over-the-air
        updates that can move a session without moving a binary.
      </P>
      <P>
        That last distinction matters on a conference floor. Changing the
        venue of a fireside on Saturday morning is content. It should not wait
        on App Review. Changing how the scanner talks to the door is a native
        concern. The architecture has to know the difference, or you will
        spend the event explaining to operations why the application still
        thinks Hall B is Hall A.
      </P>

      <H2 id="application-management">From CMS to application management</H2>
      <P>
        I am an erstwhile CMS specialist. Content models, editorial workflows,
        the unglamorous business of letting people who are not engineers
        change what the public sees without waiting on a release. Universities,
        banks, government, the occasional European Union website. For a long
        time that was the job: manage the content, and the application would
        more or less look after itself.
      </P>
      <P>
        In recent years the function has morphed. We still need to manage
        content. We also need to manage applications. Identity and roles.
        Which modules are live. Which interface a person is looking at — the
        delegate phone in the hall, the speaker view, the programme desk at
        07:00 moving a session before doors. Which infrastructure the thing is
        talking to, because that is an option, not a religion.
      </P>
      <P>
        Postgres here. A hosted backend there. An identity provider the
        organisation already pays for. A CRM that is not going to be replaced
        for the sake of a three-day summit. The interesting work is the layer
        that holds those choices together so you are not rewriting the product
        every time the hosting conversation changes.
      </P>
      <P>
        That is what I mean by an application management system. Not a CMS
        with extra buttons. The interfaces people use, the infrastructure
        underneath, and the configuration that lets a programme team run the
        event without waiting on engineering to invent a badge screen again.
      </P>
      <List
        items={[
          "How does a person sign in, and what does their access level unlock — on the floor and in the back office?",
          "Where does programme data live, and who is allowed to change it at 07:00 on day two?",
          "Which backend is this deployment actually using, and what happens if the next event uses a different one?",
          "Which updates are content, which are JavaScript, and which need a new native binary?",
        ]}
      />
      <P>
        Answer those once, properly, and a new event is a configuration pass
        plus the design work the event actually deserves. Fail to answer them,
        and every conference becomes a custom application with a countdown
        timer and a shrinking budget — or, more often, a third-party tool that
        looked comprehensive in the sales deck and felt like a compromise by
        Wednesday afternoon.
      </P>
      <Callout>
        The framework is the product shape. Application management is how it
        stays honest while the floor is live.
      </Callout>
      <P>
        <ExtLink href="https://cogar.ie">Cogar</ExtLink> taught me the
        production half of that: a live product, real users, identity, content,
        releases. Comhdháil is the same discipline pointed at events.
        Cultúr27 is the festival shape. The Busy Little Pixels starter is the
        unmarked case: a foundation with no domain opinion yet.
      </P>
      <P>
        There is a commercial reading of all this, and I am not pretending
        otherwise. Events, festivals, member organisations and cultural
        programmes are full of teams who need a genuine application and do not
        need a twelve-month build. They also do not need another off-the-shelf
        conference product that almost works. A configurable framework, with
        interfaces and infrastructure treated as first-class options, is a
        more honest offer than a pitch deck and a blank repository.
      </P>
      <P>
        It is also, for me, a way of not repeating myself. I have limited
        enthusiasm for solving badge-pass layout for a fourth time.
      </P>

      <H2 id="family">Where this sits in the family</H2>
      <P>
        Taken together, the showcase is becoming a small catalogue of shapes:
      </P>
      <List
        items={[
          <>
            <strong>Cogar</strong>: the live social product, and the
            production discipline behind the application management thinking.
          </>,
          <>
            <strong>The Busy Little Pixels mobile scaffold</strong>: the
            unmarked foundation.
          </>,
          <>
            <strong>Cultúr27</strong>: a festival companion — discovery,
            itinerary, bilingual content, optional helpers.
          </>,
          <>
            <strong>Comhdháil</strong>: a conference companion — access,
            programme operations, networking, live comms on the floor.
          </>,
        ]}
      />
      <P>
        Each one is a demonstration, not a prison. A real deployment might
        take the conference badge and the festival itinerary and leave the
        media lounge behind. The point of making the shapes explicit is that
        you can see what you are composing, instead of discovering six weeks
        in that you have accidentally built a social network with a timetable
        taped to the front.
      </P>
      <P>
        I will keep adding to the catalogue: ticketing, media, community,
        membership. The constraint is the same every time. If a domain does
        not change the product shape, it does not get a new scaffold. It gets
        configuration.
      </P>

      <H2 id="whats-next">What I want from the next event</H2>
      <P>
        The useful test is not whether NS26 looks convincing in a simulator.
        It is whether a real programme team could populate this, brand it, and
        put it in delegates&apos; pockets without waiting on me to invent
        navigation again.
      </P>
      <P>
        That is the work now: tightening the configuration surface, making the
        management interfaces boringly reliable, keeping backend options
        honest, and keeping the frameworks strict about what they are for.
        Strictness is what makes them fast. Everything optional is a meeting.
        Everything decided is a ship date.
      </P>
      <P>
        If you want the longer argument about React Native, Expo, Zustand and
        why I bother with foundations at all, it is in{" "}
        <PostLink slug="mobile-scaffold-and-cultur27">
          Mobile Engineering: From Scaffold to Product
        </PostLink>
        . This post is the illustration of the latest shape — and of the
        application management around it.
      </P>
      <P>
        You can see the family in the{" "}
        <Link
          href="/#work"
          className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
        >
          Mobile App Development
        </Link>{" "}
        section of my portfolio. The NS26 demonstration is at{" "}
        <ExtLink href="https://comhdail.busylittlepixels.com/">
          comhdail.busylittlepixels.com
        </ExtLink>
        . Cogar remains at{" "}
        <ExtLink href="https://cogar.ie">cogar.ie</ExtLink>.
      </P>
    </>
  );
}

export const comhdhail: Post = {
  slug: "comhdhail-conference-scaffold",
  title: "Comhdháil: a Plug-and-Play Framework for Conferences/Events",
  subtitle:
    "A plug-and-play framework for conferences and events — badge, programme, network and live ops.",
  description:
    "Conference apps and news apps are where I started with mobile, way back. Comhdháil is a plug-and-play framework for conferences and events — interfaces, infrastructure options, and application management rather than another third-party tool that almost works.",
  date: "2026-12-12",
  readingMinutes: 11,
  tags: ["Mobile", "React Native", "Expo", "Cogar", "Product engineering"],
  toc: [
    {
      id: "different-product",
      label: "Same ballpark, dedicated approach",
    },
    { id: "comhdhail", label: "Comhdháil, NS26" },
    { id: "walkthrough", label: "A pass through the floor" },
    { id: "whats-in-it", label: "What the scaffold actually does" },
    { id: "configurable", label: "Configurable, not cloned" },
    { id: "application-management", label: "From CMS to application management" },
    { id: "family", label: "Where this sits in the family" },
    { id: "whats-next", label: "What I want from the next event" },
  ],
  Body,
};
