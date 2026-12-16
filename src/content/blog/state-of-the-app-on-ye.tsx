import type { ReactNode } from "react";
import {
  Callout,
  CodeBlock,
  Flow,
  H2,
  H3,
  Lead,
  List,
  P,
  PullQuote,
} from "@/components/blog/prose";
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

const simpleStore = `import { create } from 'zustand';

type AppState = {
  isConnected: boolean;
  setConnected: (value: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  isConnected: true,
  setConnected: (value) => set({ isConnected: value }),
}));`;

const simpleSelector = `const isConnected = useAppStore(state => state.isConnected);`;

const withoutImmer = `markAsRead: (conversationId, messageId) =>
  set(state => ({
    conversations: {
      ...state.conversations,
      [conversationId]: {
        ...state.conversations[conversationId],
        messages: state.conversations[conversationId]
          .messages.map(message =>
            message.id === messageId
              ? { ...message, isRead: true }
              : message
          ),
      },
    },
  })),`;

const withImmer = `markAsRead: (conversationId, messageId) =>
  set(state => {
    const message = state.conversations[conversationId]
      .messages.find(m => m.id === messageId);

    if (message) message.isRead = true;
  }),`;

const basketStore = `import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

type Product = {
  id: string;
  name: string;
  priceInCents: number;
};

type BasketItem = Product & {
  quantity: number;
};

type BasketStore = {
  basket: {
    items: BasketItem[];
    updatedAt: number | null;
  };
  addItem: (product: Product) => void;
};

export const useBasketStore = create<BasketStore>()(
  immer(set => ({
    basket: {
      items: [],
      updatedAt: null,
    },

    addItem: product =>
      set(state => {
        const existing = state.basket.items.find(
          item => item.id === product.id
        );

        if (existing) {
          existing.quantity += 1;
        } else {
          state.basket.items.push({
            ...product,
            quantity: 1,
          });
        }

        state.basket.updatedAt = Date.now();
      }),
  }))
);`;

const basketSelectors = `const total = useBasketStore(state =>
  state.basket.items.reduce(
    (sum, item) => sum + item.priceInCents * item.quantity,
    0
  )
);

const addItem = useBasketStore(state => state.addItem);`;

function Body() {
  return (
    <>
      <Lead>
        I wanted to change it up a bit and write about some of the tools I use
        on almost every React Native project these days.
      </Lead>
      <P>
        As it happens, I&apos;m currently working on something really, really{" "}
        <em>REALLY</em> cool (more on that another time), and my trusty weapons
        of choice have proven to be as reliable as ever.
      </P>
      <P>
        Specifically, I&apos;m talking about{" "}
        <ExtLink href="https://zustand.docs.pmnd.rs/">Zustand</ExtLink> and{" "}
        <ExtLink href="https://immerjs.github.io/immer/">Immer</ExtLink>.
      </P>
      <P>
        Neither is particularly new, nor is either exclusive to mobile
        development. Together, however, they&apos;ve become something of a
        cornerstone of my React Native development stack.
      </P>

      <H2 id="a-question-of-state">A question of state</H2>
      <P>
        The management of application state is one of those aspects of software
        engineering that can have a disproportionate bearing on the
        maintainability of a product.
      </P>
      <P>
        Consider a reasonably sophisticated mobile application. We&apos;ve
        potentially got authentication, user preferences, notifications,
        messaging, optimistic updates, real-time data, connectivity issues and
        any number of interdependent application states to contend with.
      </P>
      <P>
        The manner in which we structure, access and modify that data becomes
        increasingly important as the application matures.
      </P>
      <P>
        There are, of course, several perfectly legitimate approaches to this.
      </P>

      <H3 id="the-usual-suspects">The usual suspects</H3>
      <P>
        <strong>React Context &amp; useReducer</strong>
      </P>
      <P>
        Native to React, with no additional dependencies. Perfectly adequate for
        relatively straightforward shared state, although frequently changing
        context values require some consideration in respect of component
        re-rendering.
      </P>
      <P>
        <ExtLink href="https://redux-toolkit.js.org/">
          <strong>Redux Toolkit</strong>
        </ExtLink>
      </P>
      <P>
        A mature, highly structured approach to state management. Modern Redux
        has done away with much of the boilerplate traditionally associated
        with it and, incidentally, also makes use of Immer. Particularly useful
        where consistent architectural conventions are important across larger
        engineering teams.
      </P>
      <P>
        <ExtLink href="https://mobx.js.org/">
          <strong>MobX</strong>
        </ExtLink>
      </P>
      <P>
        An observable, reactive approach whereby dependencies are tracked
        automatically. Particularly interesting when working with
        sophisticated, interconnected domain models.
      </P>
      <P>
        <ExtLink href="https://jotai.org/">
          <strong>Jotai</strong>
        </ExtLink>
      </P>
      <P>
        An atomic approach to state management. Rather than organising
        everything around a conventional store, individual and derived atoms
        can be composed to represent application state.
      </P>
      <P>
        <ExtLink href="https://zustand.docs.pmnd.rs/">
          <strong>Zustand</strong>
        </ExtLink>
      </P>
      <P>
        Lightweight, flexible, unopinionated and remarkably straightforward to
        implement. Selective subscriptions, access to state outside the React
        component tree and an extensible middleware architecture.
      </P>
      <P>
        All are viable approaches. My preference for Zustand, particularly in
        the context of mobile application development, comes down to a
        combination of simplicity, flexibility and developer experience.
      </P>

      <H2 id="less-ceremony">Less ceremony, please</H2>
      <P>
        At its most fundamental level, a typed Zustand store can be as
        straightforward as this:
      </P>
      <CodeBlock label="A typed Zustand store" lang="ts">
        {simpleStore}
      </CodeBlock>
      <P>And accessing that state from within a React Native component:</P>
      <CodeBlock label="A selective subscription" lang="ts">
        {simpleSelector}
      </CodeBlock>
      <P>That&apos;s it. No provider, no reducer, no dispatch.</P>
      <P>
        Through selectors, individual components can subscribe to the specific
        portions of application state that concern them, rather than
        subscribing to an entire store.
      </P>
      <P>Grand. Now let&apos;s complicate matters a little.</P>

      <H2 id="enter-immer">Enter Immer</H2>
      <P>
        Whilst Zustand is already remarkably concise, things can get somewhat
        unwieldy when dealing with nested data structures.
      </P>
      <P>
        Let&apos;s take a fairly commonplace example: updating the read status
        of an individual message in a messaging application.
      </P>
      <P>
        Using conventional immutable JavaScript updates, we might do something
        along these lines:
      </P>
      <CodeBlock label="Without Immer" lang="ts">
        {withoutImmer}
      </CodeBlock>
      <P>Perfectly legitimate JavaScript. Not particularly pleasant, though.</P>
      <P>
        With Zustand&apos;s official{" "}
        <ExtLink href="https://zustand.docs.pmnd.rs/reference/integrations/immer-middleware.html">
          Immer middleware
        </ExtLink>, the equivalent operation becomes:
      </P>
      <CodeBlock label="With Immer" lang="ts">
        {withImmer}
      </CodeBlock>
      <P>
        I&apos;d argue that the latter is considerably easier to read,
        particularly when multiple changes to a nested data structure are
        required within a single action.
      </P>
      <P>
        Immer allows us to write code that looks and behaves like conventional
        mutable JavaScript whilst maintaining immutable state under the hood.
      </P>
      <P>
        It achieves this by exposing a temporary draft through a JavaScript
        Proxy. Once we&apos;ve finished modifying the draft, Immer produces the
        resulting immutable state, preserving references to unchanged portions
        of the original data structure through structural sharing.
      </P>

      <H3 id="structural-sharing">Immer and structural sharing</H3>
      <P>
        Updating one message creates new references along the affected branch
        without unnecessarily copying unrelated objects.
      </P>
      <P>
        We can also make use of familiar array methods such as{" "}
        <code>.push()</code>, <code>.pop()</code>, <code>.splice()</code> and{" "}
        <code>.sort()</code> directly on the draft.
      </P>
      <P>
        No spread operator gymnastics. No manually reconstructing half of a
        data structure to change a single property.
      </P>
      <P>Lovely stuff.</P>

      <H2 id="taking-it-a-level-higher">Taking it a level higher</H2>
      <P>
        In the context of a real-world mobile application, the benefit becomes
        particularly apparent when a single user interaction necessitates
        multiple changes to application state.
      </P>
      <P>
        Consider a shopping application. We want to add an item to our basket,
        increment its quantity if it&apos;s already there and make a note of
        when the basket was last modified.
      </P>
      <CodeBlock label="A basket store with Immer" lang="ts">
        {basketStore}
      </CodeBlock>
      <P>
        At the presentation layer, we can then selectively subscribe to our
        basket and derive a total:
      </P>
      <CodeBlock label="Selectors at the presentation layer" lang="ts">
        {basketSelectors}
      </CodeBlock>
      <P>
        The component doesn&apos;t need to know how the basket is structured
        internally, how items are modified or how immutable updates are
        managed.
      </P>
      <P>
        It concerns itself with the presentation of data and the invocation of
        an action. The business logic resides elsewhere.
      </P>
      <Callout>
        Therein lies much of the appeal for me.
      </Callout>

      <H2 id="beyond-the-store">Beyond the store</H2>
      <P>
        In my own mobile application architecture, I tend to maintain a logical
        separation between presentation, application state, business logic and
        the communication layer.
      </P>
      <Flow
        label="A typical mobile stack"
        steps={[
          "React Native / Expo",
          "Zustand + Immer",
          "Service & data layer",
          "Remote data",
          "Local storage",
        ]}
        highlight="Zustand + Immer"
      />
      <List
        items={[
          <>
            <strong>React Native / Expo</strong> — components, screens and
            navigation.
          </>,
          <>
            <strong>Zustand + Immer</strong> — application state, selectors and
            domain actions.
          </>,
          <>
            <strong>Service &amp; data layer</strong> — business services,
            fetching, caching and synchronisation.
          </>,
          <>
            <strong>Remote data</strong> — APIs &amp; databases.
          </>,
          <>
            <strong>Local storage</strong> — persistence &amp; offline data.
          </>,
        ]}
      />
      <P>
        It&apos;s also worth making the distinction between application state
        and server state.
      </P>
      <P>
        Tools such as{" "}
        <ExtLink href="https://tanstack.com/query/latest">
          TanStack Query
        </ExtLink>{" "}
        and{" "}
        <ExtLink href="https://redux-toolkit.js.org/rtk-query/overview">
          RTK Query
        </ExtLink>{" "}
        address an interesting but somewhat different set of concerns,
        including request deduplication, caching, invalidation and the
        synchronisation of remote data.
      </P>
      <P>
        Zustand can quite happily coexist with TanStack Query, for instance.
        There&apos;s little sense in manually implementing an entire remote
        data caching mechanism simply because we have a perfectly capable
        client-side state management library at our disposal.
      </P>
      <P>
        Similarly, not everything belongs in a global store. A
        component-specific toggle, an animation value or the contents of a
        simple input field can often remain local to the component itself.
      </P>

      <H2 id="a-few-considerations">A few considerations</H2>
      <P>
        There are a handful of things worth bearing in mind when working with
        Zustand and Immer.
      </P>
      <List
        items={[
          <>
            <strong>Don&apos;t use Immer for the sake of using Immer.</strong>{" "}
            For simple, top-level state updates, Zustand&apos;s standard{" "}
            <code>set</code> mechanism is perfectly adequate.
          </>,
          <>
            <strong>Be mindful of middleware composition.</strong> When
            combining persistence, debugging and Immer, a sensible arrangement
            is <code>devtools(persist(immer(...)))</code>, keeping DevTools as
            the outer wrapper.
          </>,
          <>
            <strong>Mutate or return.</strong> Within an Immer producer, modify
            the draft or return a replacement value. Don&apos;t attempt to do
            both.
          </>,
          <>
            <strong>Subscribe selectively.</strong> Immer simplifies immutable
            updates, but it doesn&apos;t absolve us of responsibility for
            component rendering performance.
          </>,
          <>
            <strong>Be selective about persistence.</strong> Particularly on
            mobile, consider what ought to survive an application restart, how
            state is rehydrated and what needs to be cleared when a user logs
            out.
          </>,
        ]}
      />

      <H2 id="a-matter-of-preference">A matter of preference</H2>
      <P>
        I&apos;m not particularly interested in the tribalism that occasionally
        accompanies discussions of JavaScript libraries and frameworks. I&apos;d
        quite happily work with Redux Toolkit, MobX or any of the
        aforementioned tools where appropriate.
      </P>
      <P>
        However, in developing and maintaining production mobile applications,
        I&apos;ve grown rather fond of the combination of React Native,
        TypeScript, Zustand and Immer.
      </P>
      <P>
        It&apos;s a combination that affords me a considerable amount of
        architectural flexibility without introducing excessive layers of
        abstraction. I can prototype relatively quickly, establish reusable
        patterns and expand upon them as the application grows.
      </P>
      <P>
        Perhaps more importantly, I can come back to a piece of code several
        months later and understand what the bleedin&apos; bejaysus I was trying to do.
      </P>
      <P>
        And, as I continue to expand upon my little fleet of apps, mobile
        application frameworks and starters, that&apos;s a quality
        I&apos;ve come to appreciate enormously.
      </P>
      <P>Less time managing the mechanics of state management.</P>
      <PullQuote>More time getting to the good stuff.</PullQuote>
    </>
  );
}

export const lessState: Post = {
  slug: "state-of-the-app-on-ye",
  title: "State of the App on Ye",
  subtitle:
    "(It's a Dublin thing...) On state management in React Native, and why Zustand and Immer have become two of my favourite development companions.",
  description:
    "On state management in React Native, and why Zustand and Immer have become a cornerstone of my mobile development stack.",
  date: "2026-12-16",
  readingMinutes: 8,
  tags: ["React Native", "Zustand", "Immer"],
  toc: [
    { id: "a-question-of-state", label: "A question of state" },
    { id: "less-ceremony", label: "Less ceremony, please" },
    { id: "enter-immer", label: "Enter Immer" },
    { id: "taking-it-a-level-higher", label: "Taking it a level higher" },
    { id: "beyond-the-store", label: "Beyond the store" },
    { id: "a-few-considerations", label: "A few considerations" },
    { id: "a-matter-of-preference", label: "A matter of preference" },
  ],
  Body,
};
