import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

/**
 * How markdown elements render inside a write-up.
 *
 * Most colour and spacing comes from `.prose-dark` in globals.css; this map
 * only handles the things markdown cannot express: internal links that
 * should use the router, images that need Next's handling, and a few spacing
 * choices that are easier to set here than in CSS.
 */
const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-10 mb-4 text-2xl font-semibold" {...props} />
  ),
  h3: (props) => <h3 className="mt-8 mb-3 text-xl font-semibold" {...props} />,
  h4: (props) => <h4 className="mt-6 mb-2 text-lg font-semibold" {...props} />,
  p: (props) => <p className="mb-4" {...props} />,
  ul: (props) => (
    <ul className="mb-4 list-disc space-y-1 pl-6" {...props} />
  ),
  ol: (props) => (
    <ol className="mb-4 list-decimal space-y-1 pl-6" {...props} />
  ),
  hr: () => <hr className="my-10 border-line" />,

  a: ({ href = '', ...props }) => {
    const isInternal = href.startsWith('/') || href.startsWith('#');
    return isInternal ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  },

  // Markdown images.
  //
  // A plain <img> rather than next/image: markdown carries no intrinsic
  // dimensions, so next/image would stamp one hardcoded width and height
  // onto every image and squash anything that is not that exact ratio. A
  // plain <img> takes its aspect ratio from the file. Images are served
  // unoptimised (see next.config.ts), so next/image would add nothing here.
  //
  img: ({ src = '', alt = '' }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src as string}
      alt={alt as string}
      loading="lazy"
      decoding="async"
      className="my-6 h-auto w-full rounded-lg border border-line"
    />
  ),

  figure: (props) => <figure className="my-8" {...props} />,
  figcaption: (props) => (
    <figcaption className="mt-2 text-center text-[13px] text-faint" {...props} />
  ),

  // Wide tables scroll rather than stretching the page on a phone.
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

export default function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      // MDX does not include GitHub-flavoured markdown by default, so without
      // this plugin tables, strikethrough and autolinks render as raw text.
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}
