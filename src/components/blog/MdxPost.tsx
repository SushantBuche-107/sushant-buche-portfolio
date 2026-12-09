import { CodeExample } from "@/components/blog/CodeExample";
import { lazy, Suspense, type ComponentType } from "react";
import { TutorialDemo } from "@/components/blog/TutorialDemo";

const components = {
  TutorialDemo,
  pre: CodeExample,
};
type PostComponent = ComponentType<{ components: typeof components }>;
const imports = import.meta.glob<{ default: PostComponent }>("/src/content/posts/*.mdx");
const posts = Object.fromEntries(
  Object.entries(imports).map(([path, load]) => [
    path
      .split("/")
      .at(-1)
      ?.replace(/\.mdx$/, ""),
    lazy(load),
  ]),
);

export function MdxPost({ slug }: { slug: string }): React.ReactElement {
  const Post = posts[slug];
  return (
    <Suspense fallback={<p role="status">Loading tutorial…</p>}>
      <Post components={components} />
    </Suspense>
  );
}
