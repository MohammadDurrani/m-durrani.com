# Writing and software authoring

Put your file in `src/content/writing/` or `src/content/software/`. Use `.md` for regular Markdown or `.mdx` when you want to insert a reusable component. Both support the same Markdown shortcuts and per-entry options.

## Markdown shortcuts

| To insert | Write |
| --- | --- |
| Heading | `## A section`, `### A subsection`, or `#### A minor heading` |
| Quote | `> The board said there were forty seats.` |
| Emphasis | `*italic*`, `**bold**`, `***both***`, or `~~deleted~~` |
| Inline code | A backtick on each side of the text |
| Lists | `- Item`, `1. Item`, or `- [x] Completed task` |
| Link | `[Read the essay](/writing/my-essay/)` |
| Image | `![Description of the image](/images/board.svg)` |
| Footnote | `A claim.[^source]` and, on a separate line, `[^source]: The source.` |
| Divider | `---` on its own line, with blank lines on both sides |
| Maths | `$x^2$` inline or a formula on its own line between two `$$` lines. Use the enhanced layout for the math stylesheet. |

Use three backticks to open and close a code block. The optional information after the opening backticks picks the language and code features.

````md
```ts title="relay.ts" {2} showLineNumbers
const seconds = 120
console.log(seconds)
```
````

Use `diff` for added and removed lines or `sh frame="terminal"` for a shell window. Use pipe-separated Markdown for small tables.

For a wider image or video on a writing or software page, put `class="wide"` on its top-level figure or embed wrapper. Use `class="bleed"` for an image that should reach the viewport edges on smaller screens. A wide table can use a scrollable wrapper in Markdown or MDX:

```md
<div class="wide table-wrap" role="region" aria-label="Station observations" tabindex="0">

| Minute | Desk | Display |
| --- | ---: | ---: |
| 0 | 42 | 42 |

</div>
```

## Enable page features individually

Every content file has a top-level `toc: false` in its frontmatter. Set it to `true` to show a collapsible Contents list of the page's H2 headings.

Add an `extras` block to the YAML frontmatter of either a writing entry or a software entry. This opts into the typeset content layout. An empty `extras: {}` gives you the layout by itself. Existing entries without `extras` retain their existing layout.

```yaml
toc: false
extras:
  headingLinks: true
  progress: true
  tags: [Railways, Interfaces]
  sources:
    - title: Fixture readings
      href: /sink/readings.csv
```

| Option | What it adds |
| --- | --- |
| `headingLinks`, `progress` | Copy links on H2–H4 and a reading progress bar |
| `share`, `selectionShare` | Page sharing and an optional excerpt-sharing control |
| `updated`, `tags` | An ISO update date and topic tags |
| `author`, `cite` | Author credit. Set `cite: true` alongside it for APA, MLA and BibTeX. |
| `sources`, `related`, `backlinks` | Lists of items with `title` and `href` |
| `previous`, `next` | One `title` and `href` pair on either side |
| `revisions`, `disclosure` | List of `date` and `text` pairs, plus optional AI disclosure text |

Software entries can also supply a top-level `date` and `subtitle`. The existing website and related-writing fields still work.

## Drop a component into the prose

Use an `.mdx` file and set `extras: {}` or choose page options in frontmatter. Add imports right below the closing frontmatter delimiter. These relative paths work from the top level of either content folder.

```mdx
import Callout from '../../components/essay/Callout.astro'
import PullQuote from '../../components/essay/PullQuote.astro'
import DownloadCard from '../../components/essay/DownloadCard.astro'

The seat count ages from the moment the report leaves the desk.

<Callout type="tip">
  Keep the original observation alongside the displayed value.
</Callout>

<PullQuote text="The count is only as good as its clock." />

<DownloadCard href="/sink/readings.csv" type="CSV" />
```

A regular blockquote or code block needs only Markdown. The MDX tags above insert styled features where they appear in the source. Use the same pattern for `Sidenote`, `Plate`, `Preview`, `Tabs`, `Playground`, `Experiment`, and `Journey`. Each component starts with a usage comment, and the kitchen-sink source shows working examples. DownloadCard expects a file in `public/`.

Use an inline `<audio controls preload="metadata" aria-label="Recording description" src="/path/to/recording.mp3"></audio>` to embed a recording with the site's player styling.

The kitchen sink and its page studies are available in the local Astro dev server. Its newsletter is a demo. The Cloudflare headers disable JavaScript on the hosted site.
