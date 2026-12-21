// Unknown single-segment paths are served by the shortener page below. They must not be indexed.
export const metadata = {
  robots: { index: false, follow: false },
};

export default function BitlyLayout({ children }) {
  return children;
}
