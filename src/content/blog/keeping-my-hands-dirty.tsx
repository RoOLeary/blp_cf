import type { ReactNode } from "react";
import {
  Callout,
  H2,
  H3,
  Lead,
  List,
  P,
  PullQuote,
} from "@/components/blog/prose";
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

function Body() {
  return (
    <>
      <Lead>
        Whilst most sensible people were winding down for Christmas, I found
        myself knee-deep in database migrations, API endpoints, mobile
        application builds and the occasional mysterious error.
      </Lead>
      <P>
        I&apos;ll be honest: this year has very much been &ldquo;thuas seal,
        thíos seal&rdquo;.
      </P>
      <P>
        On the one hand, I launched{" "}
        <ExtLink href="https://cogar.ie">Cogar</ExtLink> on my own and have
        been working steadily to keep it in the air, whilst setting myself a
        number of other technical benchmarks against which to measure my
        progress and push myself forward.
      </P>
      <P>
        On the other hand, it&apos;s come at a considerable personal and
        financial cost, and I alas I&apos;m in increasingly dire need of
        finding work.
      </P>
      <P>
        What&apos;s become particularly apparent over the past few months is
        just how much the ground has shifted beneath the software engineering
        industry.
      </P>
      <P>
        Companies are operating with smaller teams, expectations of individual
        engineers are changing, and experienced developers are finding
        themselves competing in an increasingly crowded job market. Roles that
        would once have felt relatively attainable now seem considerably
        harder to secure. After spending much of my working life in this
        industry, it&apos;s a rather disorientating experience.
      </P>
      <P>
        AI has undoubtedly played a part in that transformation, although
        there are broader economic and commercial factors at play too.
        That&apos;s not a wholesale criticism of AI either. The reality is
        that software engineering and AI have become inextricably linked.
        Whatever side of the argument you sit on, you must also recognise the
        enormous opportunities it presents, but for some of us this is more
        challenging than for others.
      </P>
      <P>
        It&apos;s also simply an acknowledgement of the changes happening
        around us.
      </P>
      <P>
        The challenge, particularly for those of us who&apos;ve been around
        the block a few times, is figuring out where we fit into this evolving
        landscape.
      </P>
      <P>
        For me, part of that has meant continuing to build things, challenging
        myself technically and embracing new ways of working, rather than
        relying exclusively on what I&apos;ve done in the past.
      </P>
      <P>
        I&apos;m fundamentally a Developer. An Engineer and a Builder. And
        being between jobs doesn&apos;t mean being between projects.
      </P>
      <P>
        Over the Christmas &ldquo;break&rdquo;, I&apos;ve been working on a
        number of increasingly substantial product ideas. It&apos;s been an
        opportunity to experiment with technologies, revisit some familiar
        architectural approaches, explore new ones and remind myself why I got
        into engineering in the first place.
      </P>
      <PullQuote>
        I like building things. Particularly things that might actually be
        useful to somebody.
      </PullQuote>

      <H2 id="cogar">Cogar: The realities of running a product</H2>
      <P>
        For those unfamiliar with it,{" "}
        <ExtLink href="https://cogar.ie">Cogar</ExtLink> is an Irish-language
        social networking platform that I founded with the rather ambitious
        objective of normalising the use of Irish online.
      </P>
      <Callout>It now has over 5,275 users.</Callout>
      <P>
        Grand, so Cogar isn&apos;t a Christmas project as such, it provides
        the backdrop to much of the work I&apos;ve been doing lately.
      </P>
      <P>
        Building and operating a (non-AI) social platform as a solo founder
        has been an education in itself. Beyond the application development,
        there&apos;s infrastructure, moderation, regulatory compliance,
        analytics, advertising, user acquisition, customer support and the
        continuous challenge of prioritising what actually needs to be built
        next.
      </P>
      <P>
        And the bills. And the admin. And the compliance. And the regulations.
        And more bills. And skipping the odd meal. And barely making rent. And
        the fear. And the panic. And the joy. And the gratitude.
      </P>
      <P>
        The realities of bootstrapping a business aren&apos;t always
        particularly glamorous, despite what your average LinkedIn
        feed-of-bollocks might have you believe.
      </P>
      <P>
        There are, of course, the engineering challenges too. Maintaining
        native applications across iOS and Android, managing releases, dealing
        with production issues, maintaining infrastructure and ensuring that
        new functionality doesn&apos;t break existing functionality.
      </P>
      <P>
        There&apos;s a considerable difference between building an application
        and operating a product that thousands of people actually use.
      </P>
      <P>
        Cogar has given me the opportunity to experience both. In real-time.
        With real people. Safety off.
      </P>
      <P>
        And despite the challenges, seeing people use something you&apos;ve
        built, particularly something you genuinely believe in, remains an
        enormously rewarding experience.
      </P>

      <H2 id="ple">Plé: Exploring the events space</H2>
      <P>
        During my time at Web Summit and The Next Web, and through various
        freelance projects over the years, I gained a considerable amount of
        experience working with ticketing platforms and event technology.
      </P>
      <P>
        I&apos;ve experienced some of the complexities of integrating these
        systems into existing digital products, as well as some of the
        limitations of relying on third-party systems to deliver a broader
        event experience.
      </P>
      <P>
        It&apos;s an area I&apos;ve been interested in revisiting for quite
        some time.
      </P>
      <P>
        Over Christmas, I&apos;ve been developing Plé, an integrated event
        management, ticketing and mobile engagement platform, which I based
        off of &ldquo;<PostLink slug="comhdhail-agus-cisean">Comhdháil</PostLink>&rdquo;{" "}
        - which is an App geared to a slightly different sub-vertical
        of the events space.
      </P>
      <P>
        The premise is relatively straightforward: give event organisers the
        tools they need to operate an event, whilst providing attendees with a
        genuinely useful mobile experience before, during and after it.
      </P>
      <P>The platform encompasses two primary applications.</P>

      <H3 id="ple-mobile">The mobile application</H3>
      <P>
        Built using React Native and Expo, the application provides attendees
        with access to events, schedules, speakers, personal profiles and
        digital tickets.
      </P>
      <P>
        The objective is to create something that feels like a dedicated event
        application rather than a website awkwardly shoehorned into a mobile
        interface.
      </P>

      <H3 id="ple-back-office">The back office</H3>
      <P>
        Built using Laravel, Livewire and Flux, the administrative platform is
        designed to manage the underlying business operations:
      </P>
      <List
        items={[
          "Events and venues",
          "Speakers and talks",
          "Programme scheduling",
          "Ticket types and inventory",
          "Customers and orders",
          "Digital ticket issuance",
          "QR-code check-in",
          "Reporting",
        ]}
      />
      <P>
        What makes this particularly interesting from an engineering
        perspective is the underlying domain modelling.
      </P>
      <P>
        A ticket isn&apos;t an order. An order isn&apos;t a payment. A speaker
        isn&apos;t a talk. A talk isn&apos;t necessarily confined to a single
        speaker.
      </P>
      <P>
        These distinctions might seem obvious, but getting the relationships
        right at the outset makes an enormous difference to how easily a
        product can evolve.
      </P>
      <P>
        There are also considerations around ticket availability, concurrent
        transactions, payment processing, refunds, cancellations, check-ins
        and the lifecycle of an order.
      </P>
      <P>
        It&apos;s substantially more involved than building a nice-looking
        interface with a button that says &ldquo;Buy Ticket&rdquo;.
      </P>
      <P>
        The mobile experience is ultimately a consumer of that underlying
        domain, exposed through a structured API.
      </P>

      <H2 id="raidio">
        Raidió ahem...Gaelach: An exercise in digital transformation
      </H2>
      <P>
        Another project I&apos;ve been working on is a speculative digital
        platform for an Irish-language community radio station.
      </P>
      <P>
        As someone with an obvious interest in the Irish language, technology
        and community-driven initiatives, it&apos;s a project that appeals to
        me on a number of levels.
      </P>
      <P>
        The idea is to explore what a cohesive, modern digital ecosystem for a
        community radio station could look like. In real-life, I love the
        station. I do not love the web experience...and trying to listen
        online when submerged in the outernet is problematic at best. Not with
        an app though! So I built one!
      </P>
      <P>
        But rather than approaching it as simply a website redesign or a
        mobile application, I&apos;ve actually been developing three
        interconnected applications.
      </P>

      <H3 id="raidio-website">The public-facing website</H3>
      <P>
        A bilingual, (Irish-first) website built using Next.js and TypeScript,
        deployed to Cloudflare Workers (because Fuuuuuuuuuck Vercel).
      </P>
      <P>
        The website encompasses programme discovery, presenter profiles, live
        broadcasting, schedules, podcasts, news and editorial content.
      </P>
      <P>
        One particularly interesting challenge has been implementing a
        persistent audio player that allows listeners to continue listening to
        the station whilst navigating between pages.
      </P>
      <P>
        There are also the considerations that come with developing a
        genuinely bilingual application. Localised routes, translated
        editorial content, accessibility, language switching and the
        relationship between the language of the interface and the language of
        the underlying content.
      </P>
      <P>
        In18n is something that needs to be considered at an architectural
        level, rather than bolted on at the end of a project.
      </P>

      <H3 id="raidio-mobile">The mobile application</H3>
      <P>
        A React Native and Expo application providing a native listening
        experience.
      </P>
      <P>
        Beyond live broadcasting, the application explores programme
        discovery, podcasts, favourites, playlists, reminders and more
        personalised listening experiences.
      </P>
      <P>
        Both the mobile application and website consume the same underlying
        data and APIs.
      </P>

      <H3 id="raidio-admin">The administrative platform</H3>
      <P>This is (arguably) the most interesting part of the project.</P>
      <P>
        Built using Laravel, Livewire and Flux, the administration platform
        acts as a headless CMS and manages the station&apos;s editorial and
        broadcasting data.
      </P>
      <P>
        Programmes, presenters, schedules, news, pages, podcasts, media and
        station configuration can all be managed centrally.
      </P>
      <P>
        The distinction between a programme, a scheduled slot, a broadcast and
        a recording is particularly important here. They&apos;re related
        concepts, but they serve different purposes within the system.
      </P>
      <P>
        A programme is an editorial entity. A scheduled slot represents an
        intention to broadcast something at a particular time. A broadcast
        represents an actual transmission. A recording is an audio asset that
        can subsequently be made available to listeners.
      </P>
      <P>
        Getting that underlying architecture right means the website and
        mobile application don&apos;t need to independently figure out
        what&apos;s currently on air, when a programme is next scheduled or
        who presents it.
      </P>
      <Callout>The backend becomes the single source of truth.</Callout>
      <P>
        It also opens up some particularly interesting possibilities around
        listening analytics, understanding audience behaviour in the context
        of individual programmes, and providing the station with more
        meaningful information about its digital listenership.
      </P>
      <P>
        To be clear, this project hasn&apos;t been formally commissioned.
        It&apos;s an initiative I&apos;ve undertaken myself to explore the
        possibilities.
      </P>
      <P>It&apos;s also been immense fun to build.</P>

      <H2 id="laravel">Rediscovering Laravel (and PHP)</H2>
      <P>
        *Osna....y&apos;know, as a veteran of the Code Wars of years gone
        by...I&apos;m just going to say it. PHP gets a lot of shit.
      </P>
      <P>
        Let&apos;s unpack that a bit. Granted, <em>some</em> of it is
        justified. Some of it is historical. Some of it is the rather peculiar
        (and oftern fucking annoying) tribalism that has always existed within
        software engineering.
      </P>
      <P>
        Inconsistent function naming, loose comparisons, type coercion,
        historically questionable API design, security issues and decades of
        poorly maintained legacy applications...not to mention WordPress have
        all contributed to its reputation.
      </P>
      <P>
        And admittedly, the critical PHP2Shell vulnerabilities disclosed in
        October 2026 certainly didn&apos;t do that reputation any favours.
      </P>
      <P>
        But judging modern PHP exclusively on the basis of its historical
        shortcomings feels a little like judging modern JavaScript on the
        basis of your experiences writing jQuery way back when in the glory
        days of 2009.
      </P>
      <P>The language has evolved considerably.</P>
      <P>
        Modern PHP provides a substantially more sophisticated type system,
        typed properties, enums, attributes, constructor property promotion,
        readonly classes and a host of other language features that make
        writing structured, maintainable applications considerably more
        pleasant.
      </P>
      <P>
        Composer provides a mature dependency management ecosystem. Tools such
        as PHPStan and Pest make static analysis and automated testing readily
        accessible.
      </P>
      <P>And then there&apos;s Laravel. Let&apos;s not forget Laravel.</P>
      <P>
        Having spent a considerable amount of time in the JavaScript and
        TypeScript ecosystem, particularly with React and React Native,
        it&apos;s been refreshing to revisit a framework that provides such a
        comprehensive foundation for building applications.
      </P>
      <P>
        Authentication, authorisation, relational data modelling, validation,
        queues, scheduled jobs, storage, notifications and database migrations
        are all first-class concerns.
      </P>
      <P>
        These are capabilities that I&apos;d otherwise frequently find myself
        stitching together from various libraries and services.
      </P>
      <P>
        There&apos;s a lot to be said for working within an ecosystem where so
        many of those architectural decisions have already been considered,
        documented and battle-tested.
      </P>

      <H2 id="livewire">Livewire and the appeal of simplicity</H2>
      <P>
        There&apos;s something wonderfully familiar about a Livewire
        single-file component: PHP at the top, markup underneath.
      </P>
      <P>
        It almost feels like going back to the early days of PHP development,
        albeit with a rather more sophisticated reactive architecture
        underneath.
      </P>
      <P>
        Coming from React, many of the concepts are immediately familiar.
        Component state, event handlers, reactive updates and reusable UI
        components.
      </P>
      <P>
        The difference is that much of the component logic is handled
        server-side.
      </P>
      <P>
        Livewire handles the communication between the browser and the server,
        reconstructs the component&apos;s state, executes the relevant actions
        and updates the interface.
      </P>
      <P>
        Combine that with Flux and you have a rather powerful toolkit for
        developing substantial administrative applications without introducing
        an entirely separate frontend application.
      </P>
      <P>
        I&apos;m not suggesting that server-driven interfaces are inherently
        superior to client-side applications. Both have their respective
        strengths and weaknesses.
      </P>
      <P>
        There&apos;s simply something refreshing about not having to introduce
        another application, another state management layer, another set of
        API endpoints and another deployment pipeline when all you&apos;re
        trying to do is build an interface for managing some database records.
      </P>
      <P>
        Not every interface needs to be a client-side JavaScript application.
      </P>
      <PullQuote>Sometimes, you just need a fucking form that works.</PullQuote>

      <H2 id="architecture">A recurring architectural pattern</H2>
      <P>
        Although Cogar, Plé and the AHEM....radio platform serve very
        different purposes, I&apos;ve found myself repeatedly gravitating
        towards a similar set of engineering principles.
      </P>
      <List
        items={[
          "A clearly defined product domain.",
          "A well-structured relational database.",
          "A centralised backend responsible for business logic.",
          "Administrative interfaces designed around operational requirements.",
          "Structured APIs that expose functionality and data.",
          "Independent customer-facing web and mobile applications.",
        ]}
      />
      <P>
        I&apos;m increasingly interested in this separation between the
        operational platform and the customer experience.
      </P>
      <P>
        The back office might not be the most glamorous part of a product, but
        it&apos;s frequently where the business actually happens. That said, I
        have used and overused my ADHD powers to style it up real nice.
      </P>
      <P>
        A beautifully designed mobile application is all well and good, but
        somebody needs to manage the content, configure the events, process
        the orders, schedule the programmes or deal with the things that
        inevitably go wrong.
      </P>
      <P>These are product experiences in their own right.</P>
      <P>
        And they&apos;re often considerably more interesting engineering
        problems than they might initially appear.
      </P>
      <P>
        I&apos;ve also been exploring how much of this architecture could be
        made reusable across different products. Not in the sense of building
        some enormous, generic framework that attempts to solve every
        conceivable problem, but in identifying recurring patterns and
        developing sensible foundations from which new products can be built.
      </P>
      <P>
        Authentication. Permissions. Media management. Localisation. Content
        management. API architecture.
      </P>
      <P>
        There&apos;s little virtue in repeatedly reinventing the wheel. Even
        if it&apos;s really only for shits and giggles.
      </P>

      <H2 id="ai">The elephant in the room: AI</H2>
      <P>
        It would be somewhat disingenuous to discuss the amount of work
        I&apos;ve undertaken without acknowledging the role of AI-assisted
        development.
      </P>
      <P>
        For non-Cogar projects, this has by necessity become an integral part
        of how I work.
      </P>
      <P>
        I use AI to plan and explore architectural approaches, challenge
        assumptions, scaffold functionality, investigate errors, review
        implementations and work through unfamiliar domains.
      </P>
      <P>
        It significantly reduces the friction between having an idea and being
        able to experiment with it.
      </P>
      <P>
        That doesn&apos;t mean every suggestion is correct, every generated
        component is maintainable or every architectural recommendation makes
        sense within the context of a particular product.
      </P>
      <P>
        I&apos;ve spent plenty of time debugging AI-generated code, untangling
        unnecessary abstractions and asking why something that was working
        perfectly well five minutes ago has suddenly stopped working.
      </P>
      <P>Sound familiar?</P>
      <P>The engineering fundamentals still matter.</P>
      <P>
        Understanding data relationships matters. Security matters.
        Understanding the difference between state and persistence matters.
        Knowing where business logic belongs matters.
      </P>
      <P>
        And, perhaps most importantly, understanding the problem you&apos;re
        actually trying to solve matters.
      </P>
      <Callout>
        The ability to generate vast amounts of code is not necessarily the
        same thing as the ability to engineer a product.
      </Callout>
      <P>
        What I&apos;ve found particularly useful is approaching AI-assisted
        development as an iterative process rather than a single,
        all-encompassing instruction.
      </P>
      <P>
        Define the problem. Establish the context. Identify the constraints.
        Break the implementation into manageable pieces. Review the output.
        Test it. Challenge it where necessary.
      </P>
      <P>
        Sometimes that means rejecting an entire implementation because the
        underlying approach doesn&apos;t make sense.
      </P>
      <P>Sometimes it means writing the fucking thing yourself.</P>
      <P>
        But any idiot could tell you that when used effectively and correctly,
        AI-assistance is a force multiplier and has dramatically accelerated
        my ability to implement ideas, without removing the need to understand
        them.
      </P>
      <P>
        There&apos;s a rather peculiar irony in all of this: the same
        technology that&apos;s contributing to the upheaval in the industry in
        which I&apos;m trying to find employment is also enabling me to
        undertake some of the most interesting and productive engineering work
        I&apos;ve done in quite some time.
      </P>
      <P>
        Both things can be true. Both can fucking suck too. But don&apos;t
        blame me, blame capitalism.
      </P>

      <H2 id="product-engineering">
        Product engineering rather than simply software development
      </H2>
      <P>
        The common thread between these projects isn&apos;t necessarily a
        particular technology stack.
      </P>
      <P>
        It&apos;s the process of taking an idea and working through the
        various stages involved in turning it into something useful.
      </P>
      <List
        items={[
          "Understanding the problem.",
          "Getting to grips with the domain.",
          "Identifying the business requirements.",
          "Modelling the data and defining the relationships.",
          "Building the operational tools.",
          "Designing the APIs.",
          "Developing the customer-facing experiences.",
          "Deploying, testing, debugging and iterating.",
        ]}
      />
      <P>I genuinely enjoy that entire process.</P>
      <P>
        It&apos;s probably why I&apos;ve increasingly gravitated towards
        describing myself as a Product Engineer rather than identifying
        exclusively as a frontend developer, backend developer or engineering
        manager.
      </P>
      <P>
        I&apos;m interested in the product as a whole, and I enjoy getting my
        hands dirty wherever there&apos;s a problem to be solved.
      </P>
      <P>
        The boundaries between those traditional roles are becoming
        increasingly blurred, particularly within smaller organisations.
      </P>
      <P>I&apos;m quite comfortable with that.</P>

      <H2 id="the-job-bit">And now, the job bit</H2>
      <P>As I mentioned at the outset, I&apos;m looking for work.</P>
      <P>
        Ideally, I&apos;d love to join a small, ambitious team where engineers
        are encouraged to take ownership of problems, understand the business
        and contribute across the product development lifecycle.
      </P>
      <P>
        I&apos;m particularly interested in opportunities involving React
        Native, Expo, React, Next.js, Laravel or some combination thereof,
        although I&apos;m certainly not religious about technology stacks.
      </P>
      <P>
        I&apos;ve worked in startups, established businesses, engineering
        leadership positions and hands-on development roles. At this point in
        my career, it&apos;s the hands-on business of building products that
        particularly excites me.
      </P>
      <P>I don&apos;t need a grandiose job title.</P>
      <P>
        I want to work with good people, solve interesting problems, build
        useful things and, rather importantly, make a living doing so.
      </P>
      <P>
        If you&apos;re building something interesting, or know somebody who
        is, I&apos;d genuinely love to have a conversation.{" "}
        <Link
          href="/#contact"
          className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
        >
          Get in touch
        </Link>.
      </P>
      <PullQuote>In the meantime, I&apos;ll keep my hands dirty.</PullQuote>
      <P>Athbhliain faoi mhaise daoibh go léir!</P>
      <P>Rónán</P>
    </>
  );
}

export const handsDirty: Post = {
  slug: "keeping-my-hands-dirty",
  title: "Keeping My Hands Dirty",
  subtitle: "’Tis the Season of Product Engineering",
  description:
    "A Christmas of product engineering: running Cogar, building Plé and a speculative radio platform, rediscovering Laravel, and looking for the next hands-on role.",
  date: "2026-12-31",
  readingMinutes: 13,
  tags: ["Product engineering", "Cogar", "Laravel", "React Native"],
  toc: [
    { id: "cogar", label: "Cogar: The realities of running a product" },
    { id: "ple", label: "Plé: Exploring the events space" },
    { id: "raidio", label: "Raidió ahem...Gaelach" },
    { id: "laravel", label: "Rediscovering Laravel (and PHP)" },
    { id: "livewire", label: "Livewire and the appeal of simplicity" },
    { id: "architecture", label: "A recurring architectural pattern" },
    { id: "ai", label: "The elephant in the room: AI" },
    {
      id: "product-engineering",
      label: "Product engineering rather than simply software development",
    },
    { id: "the-job-bit", label: "And now, the job bit" },
  ],
  Body,
};
