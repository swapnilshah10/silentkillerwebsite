/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Serve thumbnails straight from YouTube's CDN: skips Vercel's image optimizer (and its quota / 402s)
        unoptimized: true,
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'i.ytimg.com',
            port: '',
            pathname: '/**',
          },
        ],
      },
      // Old /atom-reaction/* guide URLs moved to atomreaction.in (single 301, no chains)
      async redirects() {
        const game = "https://atomreaction.in";
        const pairs = [
          ["how-to-play", "/how-to-play"],
          ["strategy", "/chain-reaction-strategy"],
          ["modes", "/guides/game-modes"],
          ["faq", "/faq"],
          ["opening-moves", "/guides/opening-moves"],
          ["corner-strategy", "/guides/corner-strategy"],
          ["common-mistakes", "/guides/common-mistakes"],
          ["beating-the-bots", "/guides/beating-the-bots"],
          ["multiplayer-tactics", "/guides/multiplayer-tactics"],
          ["battle-royale-guide", "/guides/battle-royale-guide"],
          ["two-player-strategy", "/guides/two-player-strategy"],
          ["reading-the-board", "/guides/reading-the-board"],
          ["trap-patterns", "/guides/trap-patterns"],
          ["endgame-guide", "/guides/endgame-guide"],
          ["board-size-guide", "/guides/board-size-guide"],
          ["review-your-games", "/guides/review-your-games"],
          ["game-night-hosting", "/guides/game-night-hosting"],
          ["mobile-tips", "/guides/mobile-tips"],
          ["how-the-backend-was-built", "/guides/how-the-backend-was-built"],
          ["backend-challenges-and-fixes", "/guides/backend-challenges-and-fixes"],
          ["frontend-challenges-phone-heat", "/guides/frontend-challenges-phone-heat"],
          ["making-multiplayer-reliable", "/guides/making-multiplayer-reliable"],
          ["building-the-bots", "/guides/building-the-bots"],
          ["saving-games-without-slowing-them", "/guides/saving-games-without-slowing-them"],
        ];
        return [
          { source: "/atom-reaction", destination: `${game}/`, statusCode: 301 },
          ...pairs.map(([from, to]) => ({
            source: `/atom-reaction/${from}`,
            destination: `${game}${to}`,
            statusCode: 301,
          })),
        ];
      },
      async headers() {
        return [
          {
            source: '/(.*)',
            headers: [
              {
                key: 'X-DNS-Prefetch-Control',
                value: 'on'
              },
              {
                key: 'Strict-Transport-Security',
                value: 'max-age=63072000; includeSubDomains; preload'
              },
              {
                key: 'X-Frame-Options',
                value: 'SAMEORIGIN'
              },
              {
                key: 'X-Content-Type-Options',
                value: 'nosniff'
              },
              {
                key: 'Referrer-Policy',
                value: 'origin-when-cross-origin'
              },
              {
                key: 'Permissions-Policy',
                value: 'camera=(), microphone=(), geolocation=()'
              }
            ],
          },
          {
            source: '/backgroundd.gif',
            headers: [
              {
                key: 'Cache-Control',
                value: 'public, max-age=31536000, immutable',
              },
            ],
          },
        ]
      },
};

export default nextConfig;
