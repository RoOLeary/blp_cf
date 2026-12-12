import type { ReactNode } from "react";
import { CodeBlock, H2, Lead, P, Screenshot } from "@/components/blog/prose";
import type { Post } from "./types";

function A({ href, children }: { href: string; children: ReactNode }) {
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

const grid = `export function buildGreilleGrid(seed: number): string[] {
  const random = mulberry32(seed);
  const order = GREILLE_DICE.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((dieIndex) => {
    const die = GREILLE_DICE[dieIndex];
    return die[Math.floor(random() * die.length)];
  });
}`;

const hitTest = `const cellAt = (pageX: number, pageY: number): number | null => {
  const x = pageX - originRef.current.x;
  const y = pageY - originRef.current.y;
  const col = Math.floor(x / pitch);
  const row = Math.floor(y / pitch);
  if (col < 0 || row < 0 || col >= GREILLE_SIZE || row >= GREILLE_SIZE) return null;
  const dx = x - (col + 0.5) * pitch;
  const dy = y - (row + 0.5) * pitch;
  if (Math.hypot(dx, dy) > pitch * HIT_RADIUS) return null;
  return row * GREILLE_SIZE + col;
};`;

const solver = `const visit = (cell: number, prefix: string) => {
  const next = prefix + tiles[cell];
  const isWord = words.has(next);
  if (!isWord && !prefixes.has(next)) return;
  if (isWord) found.add(next);
  visited[cell] = true;
  for (let other = 0; other < tiles.length; other += 1) {
    if (!visited[other] && areGreilleCellsAdjacent(cell, other)) {
      visit(other, next);
    }
  }
  visited[cell] = false;
};`;

const trace = `create function baghail_trace(
  p_grid text[], p_word text, p_cell integer, p_visited integer[]
) returns boolean language plpgsql immutable as $$
declare
  v_tile text := upper(p_grid[p_cell + 1]);
  v_rest text;
  v_next integer;
begin
  if left(p_word, char_length(v_tile)) <> v_tile then
    return false;
  end if;
  v_rest := substr(p_word, char_length(v_tile) + 1);
  if v_rest = '' then
    return true;
  end if;
  for v_next in 0..15 loop
    if not (v_next = any(p_visited || p_cell))
       and abs(v_next / 4 - p_cell / 4) <= 1
       and abs(v_next % 4 - p_cell % 4) <= 1
       and baghail_trace(p_grid, v_rest, v_next, p_visited || p_cell) then
      return true;
    end if;
  end loop;
  return false;
end;
$$;`;

const policy = `create policy "Players can view baghail rounds"
  on baghail_match_players for select
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from baghail_matches m
      where m.id = match_id
        and m.status = 'finished'
        and (select auth.uid()) in (m.created_by, m.opponent_id)
    )
  );`;

function Body() {
  return (
    <>
      <Lead>Móra daoibh a chairde Gael! (Greetings, friends!)</Lead>
      <P>
        There&apos;s a new game on Cogar. It&apos;s called <strong>Bagháil</strong>.
      </P>
      <P>
        If you remember Boggle, you&apos;ll know the idea straight away. This
        one is in Irish, though, and that&apos;s why, as far as I&apos;m
        concerned, it&apos;s badass.
      </P>
      <P>
        It&apos;s a word game for two. You and a friend play on the same grid
        of letters, one turn each, against the clock. The higher score wins.
      </P>

      <H2 id="starting-a-game">Starting a game</H2>
      <P>
        Open <strong>Bagháil</strong> and tap <strong>Cluiche nua</strong> (New
        game). Challenge a friend, or someone already{" "}
        <strong>sa seomra feithimh</strong> (in the waiting room).
      </P>
      <P>
        On the same screen you&apos;ll see who&apos;s waiting, games that are
        finished, and the <strong>scórchlár</strong> (leaderboard).
      </P>
      <Screenshot
        src="/baghail/baghail-baile.png"
        alt="Bagháil: New game, the waiting room, pending challenges and finished games"
        width={808}
        height={1592}
      >
        New game, the waiting room, pending challenges and finished games.
      </Screenshot>
      <P>
        You play first. When your turn is over, the same grid is sent to your
        friend and they get a notification about the challenge. The same
        letters, the same chance. The win depends on who does more with them.
      </P>

      <H2 id="who-can-you-challenge">Who can you challenge?</H2>
      <P>
        You can only challenge people you follow <strong>and</strong> who
        follow you back. If you follow each other, you&apos;re friends, and you
        can play.
      </P>
      <P>
        You&apos;ll see everyone in the lobby, but{" "}
        <strong>Tabhair dúshlán</strong> (Challenge) is only available for your
        friends. The server enforces this rule, so hiding the button isn&apos;t
        the whole of it: a challenge to someone who isn&apos;t a friend
        won&apos;t be accepted.
      </P>
      <P>
        If you can see someone and the button isn&apos;t there for them, you
        don&apos;t follow each other yet. Follow them, and ask them to follow
        you back.
      </P>

      <H2 id="how-often">How often?</H2>
      <P>
        You can send up to five challenges a day, and only one to the same
        person.
      </P>
      <P>
        Cancelled challenges count towards that limit too. If you send one and
        then cancel it, it still counts as one of your five. The limit is
        there to avoid spam.
      </P>

      <H2 id="how-do-you-play">How do you play?</H2>
      <P>
        Drag your finger across letters that sit next to each other, diagonally
        included, to make Irish words of three letters or more. A clock is
        running, and you see your words and your score as you go.
      </P>
      <Screenshot
        src="/baghail/baghail-eangach.png"
        alt="A Bagháil grid, with the clock, before any word is found"
        width={802}
        height={1550}
      >
        The grid and the clock, before any word is found.
      </Screenshot>
      <P>
        And here&apos;s the sharpest scoring rule:{" "}
        <strong>neither of you scores points for words you both find.</strong>{" "}
        If you find a word and your friend finds the same one, it goes to
        neither of you. Only the words you alone find add to your score.
      </P>
      <Screenshot
        src="/baghail/baghail-focail.png"
        alt="A Bagháil turn with two words found, meán and lán"
        width={798}
        height={1532}
      >
        A turn with two words found, meán and lán.
      </Screenshot>
      <P>
        So it&apos;s worth looking out for the words the other person
        won&apos;t see. At the end, the higher score wins.
      </P>

      <H2 id="techie-bits">Techie bits</H2>
      <P>
        For the curious: React Native and Expo on the phone, Supabase
        (Postgres) behind it, and a handful of decisions worth showing.
      </P>
      <P>
        <strong>A board is a number.</strong> Sixteen custom Irish dice, with
        fadas and a die of lenited pairs (Bh, Ch, Dh, Gh, Mh, Th) that sit on
        one tile, like Boggle&apos;s &ldquo;Qu&rdquo;. A seeded PRNG
        (mulberry32) drives a Fisher–Yates shuffle and the rolls, so the same
        seed always rebuilds the same board, on any device, in any order.
      </P>
      <CodeBlock label="Seeded, deterministic grid" lang="ts">{grid}</CodeBlock>
      <P>
        <strong>Touch that forgives thumbs.</strong> One{" "}
        <code>PanResponder</code> covers the whole board, so tiles never fight
        for the gesture. A touch only counts inside a circle around a
        tile&apos;s centre, not its square, so a diagonal swipe through the
        corners doesn&apos;t pick up the neighbours.
      </P>
      <CodeBlock label="Radial hit-testing" lang="ts">{hitTest}</CodeBlock>
      <P>
        <strong>Every word on the board.</strong> The results screen shows the
        words you missed. That&apos;s a backtracking depth-first search over
        the grid, pruned by a set of every prefix in the dictionary: the moment
        a path can&apos;t lead to a word, the branch dies.
      </P>
      <CodeBlock label="Backtracking with prefix pruning" lang="ts">{solver}</CodeBlock>
      <P>
        <strong>The server trusts nobody.</strong> The app checks the
        dictionary as you play, but every write goes through{" "}
        <code>security definer</code> functions. Submitted words are re-traced
        onto the stored grid in PL/pgSQL. It matches tiles by length, so
        &ldquo;Bh&rdquo; consumes two letters, and the clock is the
        server&apos;s, not the phone&apos;s.
      </P>
      <CodeBlock label="Proving a word is on the grid, in Postgres" lang="sql">
        {trace}
      </CodeBlock>
      <P>
        Row-level security does the rest. You can always read your own round,
        but your opponent&apos;s words don&apos;t exist to you until the match
        is finished. No peeking through the API either.
      </P>
      <CodeBlock label="Opponent words, sealed until the end" lang="sql">{policy}</CodeBlock>

      <H2 id="send-a-challenge">Send a challenge</H2>
      <P>
        Open Bagháil, find a friend, and tap <strong>Cluiche nua</strong>.
      </P>
      <P>
        If you don&apos;t have the app yet, download Cogar, create a profile,
        and find someone to play with.
      </P>
      <P>
        Get in touch with me at <A href="mailto:eolas@cogar.ie">eolas@cogar.ie</A>
      </P>
      <P>
        GRMA a chairde
        <br />
        Grá Mór
        <br />
        Rónán
        <br />
        #gaeilgeabú 💚
      </P>
    </>
  );
}

export const baghail: Post = {
  slug: "baghail",
  title: "Bagháil: Boggle, but more badass",
  subtitle:
    "A two-player word game on Cogar. The same grid of letters, one turn each, and the words you both find are worth nothing.",
  description:
    "A two-player word game on Cogar. The same grid of letters, one turn each, and the words you both find are worth nothing.",
  date: "2026-11-21",
  readingMinutes: 6,
  tags: ["Cogar", "Games", "Bagháil"],
  toc: [
    { id: "starting-a-game", label: "Starting a game" },
    { id: "who-can-you-challenge", label: "Who can you challenge?" },
    { id: "how-often", label: "How often?" },
    { id: "how-do-you-play", label: "How do you play?" },
    { id: "techie-bits", label: "Techie bits" },
    { id: "send-a-challenge", label: "Send a challenge" },
  ],
  Body,
};
