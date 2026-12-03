export const metadata = {
  title: "Privacy Policy",
  description: "How silentkillerop.me and its subdomains handle visitor data, cookies and Google AdSense advertising.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className="prose-page">
      <h1>Privacy Policy</h1>
      <p className="prose-meta">Last updated: 22 November 2026</p>

      <p>
        This policy explains what information is collected when you use <strong>silentkillerop.me</strong> and its
        subdomains (including <a href="https://atomreaction.silentkillerop.me">atomreaction.silentkillerop.me</a>,{" "}
        <a href="https://dicechess.silentkillerop.me">dicechess.silentkillerop.me</a>,{" "}
        <a href="https://wordle.silentkillerop.me">wordle.silentkillerop.me</a> and{" "}
        <a href="https://ultimatetictactoe.silentkillerop.me">ultimatetictactoe.silentkillerop.me</a>), who receives it,
        and the choices you have. The sites are run by Swapnil Shah as a personal project.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Technical data.</strong> When you load a page, your IP address, browser type and the pages you open may be recorded in server logs and used for basic traffic statistics, security and abuse prevention.</li>
        <li><strong>URL shortener.</strong> If you create a short link we store the long URL, the short word, an optional name you enter, the time of creation and the IP address it was created from.</li>
        <li><strong>Atom Reaction accounts (optional).</strong> If you choose &quot;Sign in with Google&quot; in the game, we store your Google account identifier, your email address (kept private and never shown to other players), your profile picture link and your display name, along with your game history. You can edit your display name, make your profile private, or delete your account from the game&apos;s &quot;My games&quot; page. See the game&apos;s own policy at <a href="https://atomreaction.silentkillerop.me/privacy">atomreaction.silentkillerop.me/privacy</a>.</li>
        <li><strong>Analytics.</strong> The Atom Reaction game uses Google Analytics 4 to count visits and understand which features are used.</li>
      </ul>

      <h2>Cookies and advertising</h2>
      <p>
        We use <strong>Google AdSense</strong> to show ads. Google and its partners use cookies and similar technologies
        to serve ads based on your visits to this and other websites. Google&apos;s use of advertising cookies enables it
        and its partners to serve ads to you based on your visit to our sites and/or other sites on the Internet.
      </p>
      <ul>
        <li>You can opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>, or learn more at <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</li>
        <li>Learn how Google uses data from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>.</li>
        <li>Visitors in the European Economic Area, the United Kingdom and Switzerland are shown a consent message from Google before personalised ads or non-essential cookies are used, and can change that choice at any time.</li>
      </ul>
      <p>The Atom Reaction game also uses a login cookie (<code>atom_session</code>) that is only set if you sign in, and local browser storage to remember your nickname and settings.</p>

      <h2>Third-party services</h2>
      <ul>
        <li><strong>Vercel</strong> and <strong>Cloudflare</strong> host and deliver the sites and may process request data such as IP addresses.</li>
        <li><strong>YouTube</strong> thumbnails are loaded directly from Google&apos;s servers. Opening a video takes you to YouTube, which has its own privacy policy.</li>
        <li><strong>Google Fonts</strong> serves the typefaces used on the site.</li>
        <li><strong>Google</strong> provides AdSense advertising, Analytics and Sign in with Google.</li>
      </ul>

      <h2>How we use information</h2>
      <p>To run and secure the sites, make short links work, keep game accounts and leaderboards, understand usage, and show advertising that helps pay for hosting. We do not sell your personal information.</p>

      <h2>Retention and your rights</h2>
      <p>Server logs are kept for a limited time. Short links stay until removed. You can ask us to delete a short link or any data we hold about you by emailing the address below, and game account holders can delete their account directly in the game. Depending on where you live you may also have rights to access, correct or object to the processing of your data.</p>

      <h2>Children</h2>
      <p>The sites are not directed at children under 13 and we do not knowingly collect their personal information.</p>

      <h2>Changes</h2>
      <p>We may update this policy and will change the date above when we do.</p>

      <h2>Contact</h2>
      <p>Questions or requests: <a href="mailto:silentkillerop123@protonmail.com">silentkillerop123@protonmail.com</a> or see the <a href="/contact">contact page</a>.</p>
    </main>
  );
}
