import Link from "next/link";

type Post = { slug: string; title: string };

const posts: Post[] = [{ slug: "tbd", title: "TBD" }];

export default function BlogListPage() {
  return (
    <section className="mx-auto mt-10 max-w-2xl px-4">
      <h1 className="text-center text-2xl font-semibold text-black">Blog Posts</h1>

      {/* Center the block, then nudge the list left */}
      <div className="mt-6 flex justify-center">
        <ol className="inline-block list-decimal pl-6 text-left text-black space-y-4 transform -translate-x-48 sm:-translate-x-76 lg:-translate-x-88">

          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
