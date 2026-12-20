import Link from "next/link";
import Image from "next/image";
import styles from "./home.module.css";

const TITLE = "Free Browser Games by Swapnil Shah: Atom Reaction and Dice Chess | SilentKillerOP";
const DESC =
  "Play Atom Reaction, a chain-reaction strategy game for up to 16 players, and Dice Chess, chess where the dice pick your piece. Free in your browser, no download, also on itch.io.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "SilentKillerOP",
    url: "https://silentkillerop.me",
    title: "Free browser games by Swapnil Shah: Atom Reaction and Dice Chess",
    description: DESC,
    images: [{ url: "/home/og-home.png", width: 1200, height: 630, alt: "Atom Reaction and Dice Chess, free browser games by Swapnil Shah" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@swapnilshah102",
    title: "Free browser games by Swapnil Shah: Atom Reaction and Dice Chess",
    description: DESC,
    images: ["/home/og-home.png"],
  },
};

const GAMES = [
  {
    key: "atom",
    name: "Atom Reaction",
    tag: "One move. Total chain reaction.",
    img: "/home/atom-reaction-card.jpg",
    icon: "/home/atom-reaction-icon.png",
    alt: "Atom Reaction how to play card: tap a cell, hit critical mass, chain and conquer",
    text: [
      "A turn-based strategy game for two to sixteen players. Place an orb, push a cell to critical mass and watch it explode into its neighbours, flipping everything it touches to your colour. One well-timed move can swallow half the board.",
      "Play online with a room link, practise against four bot levels, pass and play on one device, try Battle Royale or solve the daily puzzle. It runs on any phone or laptop.",
    ],
    play: "https://atomreaction.in",
    playLabel: "Play Atom Reaction",
    itch: "https://silentkillerop.itch.io/atom-reaction",
    yt: "https://www.youtube.com/@AtomReactionGame",
  },
  {
    key: "dice",
    name: "Dice Chess",
    tag: "Chess, but the dice pick your piece.",
    img: "/home/dice-chess-card.jpg",
    icon: "/home/dice-chess-icon.png",
    alt: "Dice Chess how to play card: roll 3 dice, move that piece, capture the king",
    text: [
      "Real chess with one twist: you roll three dice, and the dice decide which piece you may move. Plan for every roll, bluff your way through a bad one and capture the king.",
      "Play a friend with an invite link, face Stockfish at three levels, or switch to normal chess with clocks. Free, no sign-up.",
    ],
    play: "https://dicechess.silentkillerop.me",
    playLabel: "Play Dice Chess",
    itch: "https://silentkillerop.itch.io/dice-chess",
    yt: "https://www.youtube.com/@DiceChessGame",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "SilentKillerOP", url: "https://silentkillerop.me" },
    {
      "@type": "VideoGame",
      name: "Atom Reaction",
      url: "https://atomreaction.in",
      applicationCategory: "Game",
      genre: "Strategy",
      description: "Free online chain-reaction strategy game for two to sixteen players.",
      author: { "@type": "Person", name: "Swapnil Shah" },
    },
    {
      "@type": "VideoGame",
      name: "Dice Chess",
      url: "https://dicechess.silentkillerop.me",
      applicationCategory: "Game",
      genre: "Board game",
      description: "Chess where the roll of three dice decides which piece you may move.",
      author: { "@type": "Person", name: "Swapnil Shah" },
    },
  ],
};

export default function Home() {
  return (
    <main className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.hero}>
        <p className={styles.kicker}>SilentKillerOP</p>
        <h1>Free browser games, built by Swapnil Shah</h1>
        <p className={styles.lede}>
          Two games you can play right now on any phone or laptop. No download, no account.
        </p>
        <div className={styles.heroActions}>
          <a className={`${styles.btn} ${styles.atomBtn}`} href="https://atomreaction.in">Play Atom Reaction</a>
          <a className={`${styles.btn} ${styles.diceBtn}`} href="https://dicechess.silentkillerop.me">Play Dice Chess</a>
        </div>
      </section>

      <section className={styles.games} aria-label="Games">
        {GAMES.map((g) => (
          <article key={g.key} className={`${styles.card} ${styles[g.key]}`}>
            <a href={g.play} className={styles.shot} aria-label={g.playLabel}>
              <Image src={g.img} alt={g.alt} width={1280} height={720} sizes="(max-width: 900px) 100vw, 560px" />
            </a>
            <div className={styles.body}>
              <div className={styles.head}>
                <Image src={g.icon} alt="" width={56} height={56} className={styles.icon} />
                <div>
                  <h2>{g.name}</h2>
                  <p className={styles.tag}>{g.tag}</p>
                </div>
              </div>
              {g.text.map((t) => <p key={t}>{t}</p>)}
              <div className={styles.links}>
                <a className={`${styles.btn} ${styles.primary}`} href={g.play}>{g.playLabel}</a>
                <a className={styles.ghost} href={g.itch} rel="noopener">itch.io</a>
                <a className={styles.ghost} href={g.yt} rel="noopener">YouTube</a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.itch}>
        <div>
          <h2>Also on itch.io</h2>
          <p>Both games have pages on itch.io, where you can play in the browser, follow updates and read devlogs.</p>
        </div>
        <a className={`${styles.btn} ${styles.outline}`} href="https://silentkillerop.itch.io" rel="noopener">Visit silentkillerop.itch.io</a>
      </section>

      <section className={styles.more}>
        <h2>Learn and explore</h2>
        <ul>
          <li><Link href="https://atomreaction.in/how-to-play">Atom Reaction: how to play</Link></li>
          <li><Link href="https://atomreaction.in/chain-reaction-strategy">Atom Reaction: strategy guide</Link></li>
          <li><Link href="https://atomreaction.in/guides/game-modes">Atom Reaction: game modes</Link></li>
          <li><Link href="https://atomreaction.in/faq">Atom Reaction: FAQ</Link></li>
          <li><Link href="/games">All my games</Link></li>
          <li><Link href="/projects">Developer projects</Link></li>
          <li><Link href="/videos">Gameplay and chess videos</Link></li>
          <li><Link href="/about">About me</Link></li>
        </ul>
        <p className={styles.about}>
          I&apos;m Swapnil Shah, a software developer from Mumbai. I design, build and host these games myself. Bug reports
          and ideas are welcome on the <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </main>
  );
}
