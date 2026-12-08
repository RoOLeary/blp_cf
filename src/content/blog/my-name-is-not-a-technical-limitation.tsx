import type { ReactNode } from "react";
import {
  Callout,
  H2,
  H3,
  Lead,
  List,
  P,
  PullQuote,
  Table,
} from "@/components/blog/prose";
import type { Post } from "./types";

function Node({
  title,
  name,
  note,
  tone = "white",
}: {
  title: string;
  name?: string;
  note: string;
  tone?: "white" | "black" | "red";
}) {
  const tones = {
    white: "bg-white text-black",
    black: "bg-black text-white",
    red: "bg-red-600 text-white",
  };
  return (
    <div className={`border-2 border-black p-4 ${tones[tone]}`}>
      <p className="text-xs font-bold tracking-widest uppercase">{title}</p>
      {name && (
        <p className="font-display mt-2 text-2xl leading-tight font-bold md:text-3xl">
          {name}
        </p>
      )}
      <p
        className={`mt-2 text-sm leading-snug ${tone === "white" ? "text-black/60" : "text-white/80"}`}
      >
        {note}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <p aria-hidden className="py-2 text-center text-2xl leading-none text-red-600">
      ↓
    </p>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="my-10 border-2 border-black">
      <figcaption className="border-b-2 border-black bg-black px-4 py-2 text-xs font-bold tracking-widest text-white uppercase">
        A compatibility layer
      </figcaption>
      <div className="p-4 md:p-6">
        <Node
          tone="black"
          title="Customer-facing application"
          name="Rónán Ó Laoire"
          note="Unicode-aware validation"
        />
        <Arrow />
        <Node
          tone="red"
          title="Integration / compatibility layer"
          note="Data preservation and standards-compliant transliteration"
        />
        <div className="grid gap-x-4 sm:grid-cols-2">
          <div>
            <Arrow />
            <Node
              title="Legacy reservation system"
              name="Ronan O Laoire"
              note="Restricted representation"
            />
            <Arrow />
            <Node title="Operational systems" note="Manifests and integrations" />
          </div>
          <div>
            <Arrow />
            <Node
              title="Original data store"
              name="Rónán Ó Laoire"
              note="Preserved representation"
            />
            <Arrow />
            <Node
              title="Customer communications"
              note="Correctly spelled names"
            />
          </div>
        </div>
      </div>
      <p className="border-t-2 border-black px-4 py-3 text-sm leading-snug">
        Both representations are associated with the same passenger and booking
        identifiers.
      </p>
    </figure>
  );
}

const specimens: { language: string; lang: string; name: string; rtl?: boolean }[] = [
  { language: "Greek", lang: "el", name: "Γιώργος Παπαδόπουλος" },
  { language: "Ukrainian", lang: "uk", name: "Олександр Шевченко" },
  { language: "Arabic", lang: "ar", name: "محمد أحمد", rtl: true },
  { language: "Japanese", lang: "ja", name: "田中 美咲" },
  { language: "Korean", lang: "ko", name: "김민준" },
  { language: "Hindi", lang: "hi", name: "आदित्य शर्मा" },
  { language: "Irish", lang: "ga", name: "Rónán Ó Laoire" },
];

function Specimens() {
  return (
    <figure className="my-10 border-2 border-black">
      <figcaption className="border-b-2 border-black bg-black px-4 py-2 text-xs font-bold tracking-widest text-white uppercase">
        Perfectly legitimate strings of text
      </figcaption>
      <dl>
        {specimens.map((s) => (
          <div
            key={s.lang}
            className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-b border-black px-4 py-4 last:border-b-0 md:grid-cols-[9rem_1fr]"
          >
            <dt className="text-xs font-bold tracking-widest text-red-600 uppercase">
              {s.language}
            </dt>
            <dd
              lang={s.lang}
              dir={s.rtl ? "rtl" : undefined}
              className="text-2xl leading-tight font-bold md:text-3xl"
            >
              {s.name}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function Em({ children }: { children: ReactNode }) {
  return <em>{children}</em>;
}

function Body() {
  return (
    <>
      <Lead>
        I&apos;m Irish. I have an Irish name. My name contains characters
        which, apparently, present an extraordinary technological challenge to
        some of the largest commercial organisations in the world.
      </Lead>
      <P>
        There is something particularly irritating about being told that your
        name contains invalid characters by a modern application.
      </P>
      <H2 id="invalid-characters">Invalid characters.</H2>
      <P>
        The characters themselves are perfectly valid. They belong to an
        established international character encoding standard, are supported
        by virtually every modern programming language and are accommodated by
        billions of devices worldwide.
      </P>
      <P>
        The limitation lies with the implementation, not with the characters.
      </P>
      <P>And this is by no means an exclusively Irish problem.</P>
      <P>
        As someone who has spent the better part of two decades developing
        software, architecting systems and managing engineering teams, I find
        some of the explanations offered for these limitations increasingly
        difficult to take seriously.
      </P>

      <H2 id="english-alphabet">
        Apparently, the English Alphabet Is the Pinnacle of Civilisation
      </H2>
      <P>The Irish language has five accented vowels.</P>
      <P>Á. É. Í. Ó. Ú.</P>
      <P>Hardly an insurmountable technological challenge.</P>
      <P>
        But consider the sheer number of languages, particularly within Europe,
        which routinely employ diacritics and characters beyond the standard
        English alphabet.
      </P>
      <P>
        (The names below are illustrative examples. The only actual person
        here is me.)
      </P>
      <Table
        head={["Language", "Example name", "Characters"]}
        rows={[
          ["Irish", "Rónán Ó Laoire", "ó, á, Ó"],
          ["French", "François Lefèvre", "ç, è"],
          ["Spanish", "Iñaki Muñoz", "ñ"],
          ["Portuguese", "João Gonçalves", "ã, ç"],
          ["German", "Jürgen Müller", "ü"],
          ["Polish", "Łukasz Żółkiewski", "Ł, Ż, ó, ł"],
          ["Czech", "Jiří Dvořák", "ř, í, á"],
          ["Icelandic", "Guðrún Þórsdóttir", "ð, ú, Þ, ó"],
          ["Swedish", "Björn Åström", "ö, Å"],
          ["Danish", "Søren Jørgensen", "ø"],
          ["Turkish", "Çağrı Şahin", "Ç, ğ, ı, Ş"],
          ["Romanian", "Ștefan Bălan", "Ș, ă"],
          ["Hungarian", "László Tóth", "á, ó"],
          ["Vietnamese", "Nguyễn Thị Hương", "ễ, ị, ư, ơ"],
        ]}
      />
      <P>
        And that&apos;s before we even begin to consider languages which employ
        entirely different writing systems, such as Greek, Arabic, Ukrainian,
        Japanese, Korean or Hindi.
      </P>
      <P>
        These are not obscure characters. These are not unusual edge cases.
        These are the names of actual human beings.
      </P>
      <P>
        If your business operates internationally, accommodating international
        names should hardly constitute an unforeseen technical requirement.
      </P>

      <H2 id="convenient-excuse">
        Airlines and the Convenient Excuse of Legacy Technology
      </H2>
      <P>Airlines provide a particularly good example of this bollocks.</P>
      <P>
        The limitations of legacy reservation systems are frequently cited when
        explaining the inability to accommodate accented characters in
        passenger names. Much of the underlying technology has its origins in
        the 1960s.
      </P>
      <P>
        There are, of course, legitimate technical considerations here. The
        aviation industry relies on a complex ecosystem of interconnected
        reservation systems, passenger manifests, departure control systems and
        international border control infrastructure.
      </P>
      <P>
        Interoperability is essential, and wholesale replacement of that
        infrastructure would be an extraordinarily complex undertaking.
      </P>
      <P>But nobody is suggesting that it needs to be replaced in its entirety.</P>
      <P>
        Incidentally, in Ireland&apos;s case, the notion of an...ahem...{" "}
        <Em>&quot;national carrier&quot;</Em> is somewhat generous. A certain formerly state-owned
        airline, subsequently privatised and acquired by an international
        airline group headquartered in Madrid, is hardly a national institution
        in the traditional sense, regardless of the amount of green paint
        involved.
      </P>
      <P>But I&apos;m rambling.</P>
      <P>
        What I find questionable, from an engineering perspective, is the
        suggestion that the limitations of an underlying system must
        necessarily be inherited by every modern application built upon it.
      </P>
      <P>
        If we applied that logic consistently across the technology industry,
        an alarming proportion of the modern digital economy simply
        wouldn&apos;t exist.
      </P>
      <P>
        Banking, insurance, telecommunications, logistics and government
        services all rely, to varying degrees, on ageing infrastructure. Entire
        industries have developed around the need to make modern applications
        communicate with positively prehistoric technology.
      </P>
      <P>
        We have spent decades developing the architectural patterns necessary
        to solve precisely this sort of problem.
      </P>
      <P>Yet, apparently, an á remains a bridge too far.</P>

      <H2 id="engineering-solutions">The Engineering Solutions</H2>
      <P>
        Without having sight of the internal architecture of any particular
        airline, there are several relatively conventional engineering
        approaches that could be explored.
      </P>
      <P>
        None necessarily requires the wholesale replacement of the underlying
        reservation infrastructure.
      </P>

      <H3 id="accept-preserve-transliterate">
        1. Accept, Preserve and Transliterate
      </H3>
      <P>
        Rather than restricting customer input to a limited character set, the
        frontend could accommodate accented characters using Unicode-aware
        validation.
      </P>
      <P>
        A corresponding server-side process could validate and retain the
        original name in a modern data store, alongside a transliterated
        representation compatible with the underlying reservation system.
      </P>
      <Table
        head={["Original input", "Illustrative legacy representation"]}
        rows={[
          ["Rónán Ó Laoire", "Ronan O Laoire"],
          ["Siobhán Ní Bhriain", "Siobhan Ni Bhriain"],
          ["François Lefèvre", "Francois Lefevre"],
          ["José García", "Jose Garcia"],
          ["João Gonçalves", "Joao Goncalves"],
          ["Łukasz Żółkiewski", "Lukasz Zolkiewski"],
          ["Jiří Dvořák", "Jiri Dvorak"],
          ["Jürgen Müller", "Juergen Mueller"],
          ["Søren Jørgensen", "Soeren Joergensen"],
        ]}
      />
      <P>
        The transliteration process would adhere to the relevant aviation and
        travel document standards, rather than indiscriminately stripping
        diacritics.
      </P>
      <P>
        Crucially, this would be a non-destructive transformation. The original
        data would be preserved rather than discarded at the point of entry.
      </P>
      <P>
        Modern applications should not unnecessarily destroy valid data simply
        because a downstream dependency cannot accommodate it.
      </P>
      <P>
        That is a fairly fundamental principle of responsible data engineering.
      </P>

      <H3 id="compatibility-layer">2. Introduce a Compatibility Layer</H3>
      <P>
        An intermediary service could manage the exchange of data between the
        modern customer-facing application and the legacy reservation
        infrastructure.
      </P>
      <P>Its responsibilities would include:</P>
      <List
        items={[
          "Unicode-aware input validation.",
          "Preservation of the original passenger name.",
          "Standards-compliant transliteration.",
          "Communication with legacy reservation systems.",
          "Association of both representations with the relevant passenger and booking identifiers.",
          "Retrieval of the original spelling for customer-facing services.",
        ]}
      />
      <P>Conceptually, the architecture would look something like this:</P>
      <ArchitectureDiagram />
      <P>
        The legacy infrastructure continues to receive data in the format it
        requires, without imposing those same restrictions on the modern
        application.
      </P>
      <P>
        This is an established architectural approach to legacy system
        integration, sometimes implemented through what is known as an{" "}
        <Em>anti-corruption layer</Em>.
      </P>
      <P>
        The objective is to prevent the constraints of one system from
        unnecessarily permeating another.
      </P>
      <P>
        This is not experimental technology. It is not cutting-edge
        engineering. It does not require artificial intelligence, a research
        grant or some revolutionary technological breakthrough.
      </P>
      <P>It is a well-established software architecture pattern.</P>

      <H3 id="operational-and-presentation-data">
        3. Separate Operational Data from Presentation Data
      </H3>
      <P>
        There is an important distinction between how data must be represented
        for operational purposes and how it can be presented to a customer.
      </P>
      <P>
        Even where a restricted character set is mandatory for passenger
        manifests or machine-readable travel documentation, that restriction
        need not necessarily extend to customer account profiles, booking
        confirmations, email correspondence, mobile applications, digital
        itineraries or, where applicable standards permit, the human-readable
        portions of boarding passes.
      </P>
      <P>Indeed, the principle already exists within aviation itself.</P>
      <P>
        Your passport can accommodate accented characters in its visually
        readable section whilst using a restricted character set in its
        machine-readable zone.
      </P>
      <P>
        Both representations serve their respective purposes without
        compromising the identity of the passport holder.
      </P>
      <P>The two coexist.</P>
      <P>The plane does not fall out of the sky.</P>
      <P>
        There would be no need to attempt to reconstruct the accented
        characters from the transliterated name. The original spelling would
        simply be retrieved from the data store using the appropriate passenger
        identifier.
      </P>
      <P>
        Accept the name. Preserve the original data. Transform it where
        necessary for compatibility with legacy infrastructure. Present the
        original representation wherever operational requirements permit.
      </P>
      <Callout>
        That&apos;s not rocket science — it&apos;s simple engineering.
      </Callout>

      <H2 id="implementation-simplicity">
        Architectural Simplicity Does Not Mean Implementation Simplicity
      </H2>
      <P>
        Naturally, implementing such an approach in a production aviation
        environment would require appropriate security controls, data
        synchronisation, regulatory compliance, integration testing and
        consideration of bookings made through third-party providers.
      </P>
      <P>
        Passenger identity is obviously not something with which one should be
        cavalier.
      </P>
      <P>
        I am not suggesting that this amounts to changing a regular expression
        on a website on a Friday afternoon and calling it a day.
      </P>
      <P>
        Nor, without sight of the underlying architecture, would I presume to
        estimate the complexity or cost of implementation for any particular
        airline.
      </P>
      <P>
        However, there is an important distinction between something being
        technically challenging to implement and something being technically
        impossible.
      </P>
      <P>The former is a perfectly ordinary feature of software engineering.</P>
      <P>
        The latter is an increasingly unconvincing position to adopt in
        relation to accented characters.
      </P>
      <P>
        And trotting out the age of an underlying technology without explaining
        why contemporary architectural approaches cannot be employed to
        mitigate its limitations is, frankly, a fairly inadequate technical
        explanation.
      </P>

      <H2 id="unicode">Unicode Is Hardly Breaking News</H2>
      <P>The first version of the Unicode Standard was published in 1991.</P>
      <P>Nineteen ninety-bloody-one.</P>
      <P>We have had more than three decades to get to grips with this.</P>
      <P>
        Modern programming languages, databases, browsers, operating systems,
        mobile frameworks and communications protocols are capable of
        accommodating not just accented characters, but entire writing systems.
      </P>
      <P>For example, the following are perfectly legitimate strings of text:</P>
      <Specimens />
      <P>
        The fact that you&apos;re reading those names, correctly rendered on
        whichever device you&apos;re using, should illustrate just how ordinary
        this technology has become.
      </P>
      <P>
        I can develop an application that accommodates all of these writing
        systems, running on a device that fits in my pocket.
      </P>
      <P>
        We can build applications capable of processing biometric data,
        facilitating international financial transactions, translating entire
        documents in real time and synchronising information across continents.
      </P>
      <P>
        We can build airline applications that track aircraft in real time,
        dynamically calculate fares, process international payments and manage
        complex itineraries across multiple continents.
      </P>
      <P>
        But accommodating a fada in an Irish passenger&apos;s name is
        apparently where we encounter the outer limits of human ingenuity.
      </P>
      <P>Forgive my scepticism.</P>

      <H2 id="technical-debt">
        Technical Debt Is an Explanation, Not an Exemption
      </H2>
      <P>
        I have inherited legacy systems. I have dealt with restrictive data
        models, incompatible APIs, undocumented integrations and third-party
        dependencies whose underlying technology probably belongs in a museum.
      </P>
      <P>
        I appreciate the commercial and operational realities of maintaining
        software at scale.
      </P>
      <P>
        But one of the fundamental purposes of modern software architecture is
        to manage these complexities.
      </P>
      <P>
        Organisations routinely find ways to integrate new payment providers,
        develop sophisticated loyalty programmes, introduce dynamic pricing,
        modernise mobile applications and deploy increasingly elaborate
        customer analytics.
      </P>
      <P>
        Their legacy infrastructure does not appear to present an
        insurmountable obstacle to commercial innovation.
      </P>
      <P>
        The moment there is a commercial incentive to overcome a technical
        limitation, we tend to discover that the limitation is not quite so
        insurmountable after all.
      </P>
      <P>
        Which makes its continued invocation as an explanation for something as
        fundamental as the correct representation of a customer&apos;s name
        rather less persuasive.
      </P>
      <Callout>
        The existence of obsolete technology is a perfectly reasonable
        explanation for the existence of a technical limitation. It is not a
        perpetual justification for its continued existence.
      </Callout>
      <P>
        At some point, the question ceases to be one of technical feasibility
        and becomes one of organisational priorities.
      </P>

      <H2 id="normalisation-of-english">The Silent Normalisation of English</H2>
      <P>
        As an Irish person, there is an additional dimension to this which I
        find particularly irritating.
      </P>
      <P>
        Every time I&apos;m obliged to remove the fada from my name to
        accommodate a piece of software, I&apos;m being asked to alter a part
        of my linguistic and cultural identity to accommodate somebody
        else&apos;s technical shortcomings.
      </P>
      <P>And I&apos;m hardly alone in that.</P>
      <P>
        The Polish customer, the Icelandic customer, the Vietnamese customer
        and countless others are expected to make similar concessions.
      </P>
      <P>
        What we are effectively doing is treating the English alphabet as the
        default representation of human identity, with everything else regarded
        as an inconvenience to be sanitised at the point of entry.
      </P>
      <P>
        There needn&apos;t be any conscious linguistic prejudice involved. Poor
        architectural decisions, outdated assumptions and a persistent failure
        to prioritise internationalisation are more than sufficient to produce
        that outcome.
      </P>
      <Callout>Linguistic exclusion by infrastructure.</Callout>
      <P>And spare me the argument that it&apos;s only an accent.</P>
      <P>
        The síneadh fada is an orthographic component of the Irish language. It
        carries phonetic and semantic significance.
      </P>
      <P>
        Similarly, the Spanish ñ is a distinct letter. The Swedish å, ä and ö
        are letters in their own right. The Polish ł is not simply an
        elaborately decorated l.
      </P>
      <P>
        These characters are not ornamental additions to the English alphabet.
      </P>
      <P>
        The English alphabet is simply not the universal standard by which all
        other languages should be judged.
      </P>

      <H2 id="customer-technical-debt">
        The Customer Should Not Inherit Your Technical Debt
      </H2>
      <P>This is ultimately a question of architectural responsibility.</P>
      <P>
        Customers should not be required to modify their names to accommodate
        the limitations of an ageing database. They should not be expected to
        understand character encoding, reservation protocols or the intricacies
        of interoperability between decades-old systems.
      </P>
      <P>That is our responsibility as engineers.</P>
      <P>
        The purpose of abstraction is to shield the consumer from the
        unnecessary complexity of the underlying implementation, not to pass
        that complexity on to them and label their perfectly valid input as
        invalid.
      </P>
      <P>
        The interesting question, therefore, is not whether a reservation
        system conceived in the 1960s can accommodate a síneadh fada.
      </P>
      <P>I wouldn&apos;t particularly expect it to.</P>
      <P>
        The interesting question is why a customer-facing application developed
        in the twenty-first century should still be so tightly coupled to that
        limitation.
      </P>
      <P>
        We have the technology. We have the architectural patterns. We have
        decades of collective engineering experience in solving precisely these
        kinds of problems.
      </P>
      <P>
        What is increasingly lacking is a convincing excuse for not doing so.
      </P>
      <P>
        Sixty-year-old technology may well be the source of the problem.
      </P>
      <P>It need not be the source of the solution.</P>
      <P>
        I&apos;m Irish. I have an Irish name. I have no intention of accepting
        the suggestion that the correct spelling of that name constitutes a
        technical problem for which I should bear responsibility.
      </P>
      <PullQuote>
        My name is not a technical limitation. Your architecture has one.
      </PullQuote>
    </>
  );
}

export const fada: Post = {
  slug: "my-name-is-not-a-technical-limitation",
  title: "My name is not a technical limitation.",
  subtitle:
    "On legacy technology, the síneadh fada, and the increasingly absurd excuses for failing to accommodate accented characters in modern software.",
  description:
    "Legacy reservation systems may not support the síneadh fada, but that is no reason for modern applications to reject it. Accept, preserve and transliterate: a well-established architecture for keeping names intact.",
  date: "2026-12-04",
  readingMinutes: 11,
  tags: ["Architecture", "Unicode", "Legacy systems"],
  toc: [
    {
      id: "english-alphabet",
      label: "Apparently, the English alphabet is the pinnacle of civilisation",
    },
    {
      id: "convenient-excuse",
      label: "Airlines and the convenient excuse of legacy technology",
    },
    { id: "engineering-solutions", label: "The engineering solutions" },
    {
      id: "implementation-simplicity",
      label: "Architectural simplicity does not mean implementation simplicity",
    },
    { id: "unicode", label: "Unicode is hardly breaking news" },
    {
      id: "technical-debt",
      label: "Technical debt is an explanation, not an exemption",
    },
    {
      id: "normalisation-of-english",
      label: "The silent normalisation of English",
    },
    {
      id: "customer-technical-debt",
      label: "The customer should not inherit your technical debt",
    },
  ],
  Body,
};
