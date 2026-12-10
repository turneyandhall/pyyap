export const SITE_TITLE = "Pinch yourself, you're a planner";

// React Router doesn't merge meta from parent routes, so each route
// sets the site title alongside its own description.
export const siteMeta = (description: string) => [
  { title: SITE_TITLE },
  { name: "description", content: description },
];
