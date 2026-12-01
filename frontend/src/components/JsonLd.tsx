// Renders a JSON-LD <script> tag from a plain object (our own typed schema
// builders in lib/schema.ts — never user input), so JSON.stringify output is
// the only thing that reaches the DOM. JSON.stringify doesn't escape "<", so
// a literal "</script>" inside any field value would otherwise terminate the
// tag early — escaped defensively here even though no current field can
// contain it, since every schema builder only reads static constants.
export default function JsonLd({ data }: { data: object | null }) {
  if (!data) return null
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
