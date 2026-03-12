"use client";

import { db } from "@/lib/db";
import { useEffect, useRef } from "react";

function App() {
  const { data, isLoading, canLoadMore, loadMore } = db.useInfiniteQuery({
    posts: {
      $: {
        limit: 20,
        order: { createdAt: "desc" },
      },
    },
  });

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && canLoadMore) {
          loadMore();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [canLoadMore, loadMore]);

  if (isLoading) {
    return (
      <div className="font-mono min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  const posts = data?.posts ?? [];

  return (
    <div className="font-mono min-h-screen bg-white">
      <div className="max-w-xl mx-auto px-6 py-16">
        <h1 className="text-3xl text-gray-900 mb-1">Stopa&apos;s Posts</h1>
        <p className="text-sm text-gray-400 mb-10">
          {posts.length} posts loaded
        </p>

        <ul className="space-y-0">
          {posts.map((post, i) => (
            <li
              key={post.id}
              className="group flex items-baseline gap-4 py-2.5 border-b border-gray-100"
            >
              <span className="text-xs text-gray-300 tabular-nums w-6 text-right shrink-0">
                {i + 1}
              </span>
              <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                {post.title}
              </span>
            </li>
          ))}
        </ul>

        <div ref={sentinelRef} className="py-8 text-center text-sm text-gray-400">
          {canLoadMore ? "Loading more..." : "That's all, folks."}
        </div>
      </div>
    </div>
  );
}

export default App;
