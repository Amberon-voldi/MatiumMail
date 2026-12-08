import { StartSplash } from "./start-splash";

/**
 * Start page (the installed app's start_url). Fully static, so the CDN serves
 * it at once and the logo shows instead of a blank screen while the server
 * works. The splash then finds the inbox in the browser (see StartSplash).
 */
export default function HomePage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-8">
      <StartSplash />
    </main>
  );
}
