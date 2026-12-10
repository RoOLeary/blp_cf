import type { ReactNode } from "react";
import { Callout, H2, Lead, P, PullQuote } from "@/components/blog/prose";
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

function Body() {
  return (
    <>
      <Lead>
        It&apos;s a question I&apos;ve been thinking about recently as I&apos;ve
        started looking at new professional opportunities in an increasingly challenging market.
      </Lead>
      <Callout>&ldquo;Can you explain this gap on your CV?&rdquo;</Callout>
      <P>
        It&apos;s a perfectly reasonable question. Except, in my case, the gap
        isn&apos;t really a gap at all.
      </P>
      <P>
        Over the past year and a half or so, I&apos;ve been doing some of the
        most demanding work of my career. Not because I stepped away from
        engineering, but because I wanted to practise a different kind of it.
      </P>
      <P>
        For most of the last sixteen years I&apos;ve been a software and mobile
        developer: writing the code, leading the team, shipping other
        people&apos;s products. That work still matters to me. What I wanted
        was to get closer to the whole product: what to build, why it should
        exist, how the pieces fit together, and whether the thing in people&apos;s
        hands actually does what we hoped.
      </P>
      <P>
        Product engineering, in other words. And the only honest way I know to
        learn that is to do it.
      </P>

      <H2 id="what-the-period-actually-was">What this period actually was</H2>
      <P>
        If you squint at a CV, independent work can look like a blank. No
        employer logo. No tidy job title. A stretch of time that recruiters
        are trained to treat with suspicion.
      </P>
      <P>The work itself was not blank.</P>
      <P>
        I shipped{" "}
        <a
          href="https://cogar.ie"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline decoration-red-600 decoration-2 underline-offset-4 transition-colors hover:text-red-600"
        >
          Cogar
        </a>
        , a live Irish-language social network on iOS and Android, now used by
        more than 5,200 people. I built{" "}
        <PostLink slug="introducing-scope-studio">ScopeStudio</PostLink>, an
        AI-assisted specification tool for turning rough product ideas into
        engineering instructions. And I pulled Busy Little Pixels and my own
        name into one professional identity, so the work sits under Rónán the
        human rather than a studio brand that made it look like I had wandered
        off in the hills.
      </P>
      <Callout>
        Three threads, one job: practising product engineering in public, on
        real products, while I figure out how I want to work next.
      </Callout>

      <H2 id="cogar">Cogar: a product, not a pitch</H2>
      <P>
        I&apos;m Irish, from Dublin, although I&apos;ve been living in
        Amsterdam for quite a few years now.
      </P>
      <P>
        Like many Irish people, I grew up with the language around me.
        It&apos;s taught in our schools, adorns our road signs and forms an
        intrinsic part of our national identity. Irish was something I was
        always quite good at, and I made a conscious effort to ensure that it
        remained a part of my everyday life, rather than something I&apos;d
        left behind in the classroom. For a long time, I managed just that.
      </P>
      <P>Then I moved to the Netherlands.</P>
      <P>
        Opportunities to actually speak the language became few and far
        between. I&apos;d still read the odd book{" "}
        <span lang="ga">as Gaeilge</span> and listen to Irish-language radio
        when I had the time. Gradually, though, life got in the way. Other
        priorities, other distractions, and an ever-growing sense of distance
        from something that had always been quite important to me.
      </P>
      <P>
        I was something of a lurker on social media, and Gael Twitter (before
        the fall) represented one of my few remaining, albeit tentative,
        connections to the Irish-speaking community. In retrospect, it was
        probably the catalyst for the original idea.
      </P>
      <P>
        Wouldn&apos;t it be great, though, if there were a little corner of
        the internet where this was the norm, rather than the exception?
        Somewhere where Irish wasn&apos;t a niche, a novelty or even
        necessarily the subject of conversation, but simply the language in
        which the conversation happened.
      </P>
      <P>Imagine.</P>
      <P>
        Now, if only there were a software developer of some description who
        might be able to do something about that&hellip;
      </P>
      <P>
        There&apos;s a contradiction that has bothered me for years. We
        celebrate Irish as an important part of who we are, but often treat it
        as something that belongs in classrooms, examinations, official
        documents or particular cultural settings.
      </P>
      <P>
        I wanted to challenge that. Not by building another language-learning
        app, but by creating somewhere people could simply <em>use</em> Irish.
        Talk about your day, share a photograph, complain about the weather,
        discover music, make friends, have a completely pointless conversation.
        The same things people do on social media every day, except through{" "}
        <span lang="ga">Gaeilge</span>.
      </P>
      <Callout>
        My ambition with Cogar is to help make Irish feel like a living,
        breathing, everyday language. Not something you study, but something
        you use.
      </Callout>
      <P>
        The choice of platform was deliberate. If you want to normalise a
        language, put it where people already spend their time. Nobody needs
        to learn how to use social media before they can participate. So rather
        than asking people to adopt an unfamiliar way of engaging with Irish, I
        wanted the language accessible through technology they already
        understand.
      </P>
      <Callout>
        The objective, put simply, was to turn doomscrolling into
        Gaelscrolling.
      </Callout>
      <P>
        Cogar has the familiar components of a modern social platform:
        profiles, feeds, messaging, groups, events, media, discovery and
        community features. The difference is that Irish is at the centre of
        the experience, rather than an optional translation.
      </P>
      <P>
        You don&apos;t need perfect grammar or an impressive vocabulary. You
        just need to be willing to give it a go.
      </P>

      <H2 id="building-the-thing">Building it, then living with it</H2>
      <P>
        From a technical perspective, Cogar has been a fairly substantial
        undertaking. The mobile application is React Native, Expo and
        TypeScript, with Supabase for authentication, PostgreSQL, storage and
        realtime. Cloudflare at the edge. EAS for builds and over-the-air
        updates.
      </P>
      <P>
        I own the lot: product concept and UX, architecture, database
        modelling, frontend, backend, deployment, testing, App Store and Play
        releases, push notifications, analytics, moderation, privacy, and the
        hundreds of smaller decisions involved in operating a real product.
      </P>
      <P>
        And as both a &quot;last dance&quot; with, and a love-letter to, &quot;old
        school&quot; engineering...the craft I loved so well. I built it myself. Time and effort. Energy
        and accuracy. Care and attention. Once more unto the breach. Cylons need not apply. Not on this
        one, anyway.
      </P>
      <P>
        There&apos;s something quite different about building software for
        actual users rather than developing a project in isolation. People
        don&apos;t particularly care how elegant your architecture is when
        something doesn&apos;t work. They care that it works. They discover
        edge cases you hadn&apos;t considered. They use features in unexpected
        ways. They make suggestions, report bugs, and occasionally express
        their frustrations with remarkable enthusiasm.
      </P>
      <P>
        Every release becomes an opportunity to learn what people actually
        need, rather than what you assumed they needed. That cycle of
        designing, building, shipping, observing and iterating is the job. It
        is also, I think, the shortest route from traditional development into
        product engineering.
      </P>
      <P>
        One of the more deliberate decisions behind Cogar is what it{" "}
        <em>doesn&apos;t</em> do. There isn&apos;t a recommendation engine
        deciding which posts deserve your attention. No engagement-optimisation
        loop. No model deciding whose voice should be amplified.
      </P>
      <Callout>The community is its own algorithm.</Callout>
      <P>
        I&apos;m not opposed to AI. In the right context, it can be immensely
        powerful. But &quot;when all you have is a hammer, everything looks
        like a nail&quot; has never been more true. Cogar does not need it.
        The community does not want it. The focus is the language, the people
        and the experience. Not the latest cool-kid tooling.
      </P>
      <P>
        Sometimes the best technical decision is knowing what <em>not</em> to
        build.
      </P>

      <H2 id="scope-studio">ScopeStudio: engineering before the code</H2>
      <P>
        Cogar is one side of the period. The other is how I want to build from
        here.
      </P>
      <P>
        Traditional development is giving way to something more like
        orchestration: understanding the problem, choosing capabilities,
        setting boundaries, and being able to say whether the result is any
        good. I&apos;ve been writing about that shift in this journal, and I
        ended up with a mental model I call{" "}
        <PostLink slug="everything-is-within-scope">SCOPE</PostLink>:
        Situation, Capabilities, Orchestration, Permissions and Evaluation.
      </P>
      <P>And naturally, being a developer, I decided it needed an application.</P>
      <P>
        <strong>ScopeStudio</strong> is a lightweight, AI-assisted product
        specification tool. It takes a rough idea or a client brief and helps
        turn it into a structured engineering specification: what&apos;s known,
        what&apos;s missing, which architecture options are on the table, what
        the risks and running costs look like, and what a coding agent should
        actually be asked to build.
      </P>
      <P>
        The useful part is not that an LLM can draft a spec. Plenty of tools
        can do that. The useful part is keeping the engineer in control. The
        AI proposes. Nothing becomes a requirement until a person approves it.
        Suggested security rules stay labelled as suggestions. Open questions
        stay open instead of being quietly invented away.
      </P>
      <Callout>
        Generating code is getting cheaper. Deciding what that code is for is
        not.
      </Callout>
      <P>
        I built ScopeStudio the way I want to work now: TypeScript, a real
        product surface, agentic workflows in the loop, and a stubborn
        insistence that judgement stays with the human. It is also how I have
        been teaching myself the new craft. LLMs, MCP, structured outputs,
        evaluation, the difference between a prompt and an engineering
        contract. Not as a course. As a tool I use.
      </P>
      <P>
        Related reading:{" "}
        <PostLink slug="the-product-is-the-sum-of-its-parts">
          The Product Is the Sum of Its Parts
        </PostLink>
        , and{" "}
        <PostLink slug="introducing-scope-studio">
          Introducing ScopeStudio
        </PostLink>
        .
      </P>

      <H2 id="the-brand">Busy Little Pixels, meet Rónán</H2>
      <P>
        There is a third piece, which looks cosmetic until you have to explain
        it on a CV.
      </P>
      <P>
        Busy Little Pixels has been the professional wrapper for years: the
        studio name, the domain, the consultancy identity. Useful, and honest
        enough. I do take work that way. The problem is what it signals when
        you are trying to talk about a transition in engineering practice. It
        can read as &quot;I started a company,&quot; which in reality is
        closer to &quot;this is me, the engineer.&quot;
      </P>
      <P>
        I did not spend this time becoming a founder who happens to write
        code. I spent it becoming a product engineer who happens to have
        shipped his own products. Those are not the same sentence.
      </P>
      <P>
        So I have been merging the two. Busy Little Pixels remains the
        registered practice. The public face is Rónán: this site, this
        journal, the work under my own name. The human in the loop, on the tin.
      </P>
      <P>
        That sounds like branding. It is really about accountability. Cogar
        has users because I shipped it. ScopeStudio exists because I needed
        the tool. The writing is me thinking in public about how the job is
        changing. Putting a studio between all of that and a hiring manager
        made the period look like a detour. It wasn&apos;t.
      </P>
      <Callout>
        The brand merge is not a rebrand. It is me stopping pretending the
        work belongs to a logo.
      </Callout>

      <H2 id="the-transition">Practical professional development</H2>
      <P>I&apos;m an old-school developer at heart.</P>
      <P>
        I started coding because I enjoyed the craft of it. Working through a
        difficult problem, designing something elegant, getting a complicated
        feature to behave exactly as intended. That satisfaction never really
        disappeared, even as the career moved into architecture, leadership
        and broader product responsibilities.
      </P>
      <P>
        Cogar gives me somewhere to indulge that side of myself. A proper
        engineering playground, albeit one with real users, production
        infrastructure and consequences when things break.
      </P>
      <P>
        ScopeStudio is the other foot. Agentic orchestration, LLM integration,
        MCP, specifications that a coding agent can actually follow. The
        nature of the industry is changing, and pretending otherwise is not a
        strategy. Embracing new workflows where they are necessary and
        sensible is the route to still being useful in five years.
      </P>
      <P>I don&apos;t see any contradiction in that.</P>
      <P>
        I can enjoy writing code for its own sake while recognising that the
        role is evolving towards designing systems, coordinating capabilities
        and delivering product outcomes. I rather like having a foot in both
        worlds. The point of this period was to make that less of a slogan
        and more of a practice.
      </P>
      <P>
        Learning never stops. After sixteen years that still surprises me,
        slightly. What I did not want was to learn the next version of the
        job from slides, or from a title I had not yet earned. I wanted
        production. Users. Specs that have to survive contact with a coding
        agent. A professional identity that matches the work.
      </P>
      <P>That is what I used the time for.</P>

      <H2 id="about-that-gap">So, about that gap&hellip;</H2>
      <P>
        I understand why employers want to see a clear professional history.
        I&apos;ve spent many years working in engineering teams, leading
        developers, managing technical delivery and building products for other
        organisations. I expect to do that again.
      </P>
      <P>
        But I think this period deserves to be understood for what it actually
        is. While actively searching for my next career opportunity, I have
        been working across the product lifecycle: identifying a problem,
        defining a solution, engineering it, shipping it, operating it, and
        paying attention to whether it is any good. I have been
        learning the upstream work of modern product engineering in the only
        way that sticks, by building the tools and then using them. And I have
        been putting my own name on that work, so it reads as engineering
        rather than a side quest into entrepreneurship.
      </P>
      <P>So, can I explain the gap on my CV?</P>
      <PullQuote>
        I shipped a live product. I built the practice I want to work in
        next. I stopped hiding both behind a studio name.
      </PullQuote>
      <P>I think that&apos;s a pretty good use of my time.</P>
    </>
  );
}

export const cogar: Post = {
  slug: "can-you-explain-this-gap-on-your-cv",
  title: "“Can You Explain This Gap on Your CV?”",
  subtitle:
    "Sure. I shipped a live product, built the practice I want to work in next, and put my name on the work.",
  description:
    "On Cogar, ScopeStudio, and merging Busy Little Pixels with Rónán the human: a period of practical product engineering, not a gap.",
  date: "2026-11-09",
  readingMinutes: 9,
  tags: ["Cogar", "ScopeStudio", "Product engineering"],
  toc: [
    {
      id: "what-the-period-actually-was",
      label: "What this period actually was",
    },
    { id: "cogar", label: "Cogar: a product, not a pitch" },
    { id: "building-the-thing", label: "Building it, then living with it" },
    {
      id: "scope-studio",
      label: "ScopeStudio: engineering before the code",
    },
    { id: "the-brand", label: "Busy Little Pixels, meet Rónán" },
    { id: "the-transition", label: "Practical professional development" },
    { id: "about-that-gap", label: "So, about that gap…" },
  ],
  Body,
};
