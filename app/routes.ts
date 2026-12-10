import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("success-message", "routes/success-message.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),
  route("posts", "routes/posts.tsx", [
    index("routes/posts._index.tsx"),
    route(":slug", "routes/posts.$slug.tsx"),
  ]),
] satisfies RouteConfig;
