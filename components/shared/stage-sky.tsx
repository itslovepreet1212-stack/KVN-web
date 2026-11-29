/**
 * Oceanic Shimmer backdrop for the stage. Pure CSS so it adds no LCP image
 * request and the headline remains the largest paint the browser waits for.
 */
export function StageSky() {
  return <div className="stage__ground stage__ground--oceanic" aria-hidden="true" />;
}
