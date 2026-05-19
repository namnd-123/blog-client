import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownContent({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug, rehypeAutolinkHeadings]}
      components={{
        h2: ({ children }) => (
          <h2 className="mt-10 mb-4 text-2xl font-semibold">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-8 mb-3 text-xl font-semibold">{children}</h3>
        ),
        p: ({ children }) => (
          <p className="text-foreground/90 my-5 leading-8">{children}</p>
        ),
        a: ({ children, href }) => (
          <a
            className="text-primary underline-offset-4 hover:underline"
            href={href}
          >
            {children}
          </a>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-primary/50 text-muted-foreground my-6 border-l-2 pl-4 italic">
            {children}
          </blockquote>
        ),
        code: ({ children }) => (
          <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">
            {children}
          </code>
        ),
        pre: ({ children }) => (
          <pre className="bg-muted my-6 overflow-x-auto rounded-lg p-4 text-sm">
            {children}
          </pre>
        ),
        ul: ({ children }) => (
          <ul className="my-5 list-disc space-y-2 pl-6 leading-7">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="my-5 list-decimal space-y-2 pl-6 leading-7">
            {children}
          </ol>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
