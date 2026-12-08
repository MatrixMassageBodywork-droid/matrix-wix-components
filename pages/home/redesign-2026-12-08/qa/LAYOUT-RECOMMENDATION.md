# Home height correction and native Preview recommendation

Status: **local CSS correction saved and scope-verified; renderer not rebuilt; native correction not tested; no remote change.**

## Observed sizing chain

The published1660 HTML contains this Wix component-library rule:

```css
.DURcgf>:first-child {
  width:var(--custom-element-width);
  min-height:var(--custom-element-height)
}
```

Its published stylesheet source is `rb_wixui.thunderbolt[CustomElementComponent_Default].eabbd161.min.css`, embedded in the captured public HTML. The selected wrapper is `#comp-mw5v2dtc`, class `DURcgf`.

The native page CSS records `height:6600px`, followed by the component mapper:

```css
#comp-mw5v2dtc {
  width:auto;
  height:auto;
  --custom-element-width:100%;
  --custom-element-height:6600px;
  display:var(--display);
  --display:flex;
}
```

The later equal-specificity mapper supplies auto height, but the component-library rule still puts a6600px minimum on its first child. In the live page that child is `matrix-home-page`.

The prior approved Home renderer and its critical CSS contained `min-height:0!important` on that custom tag. The redesign retained height:auto but omitted the minimum-height guard. A short `.matrix-home` body can therefore be followed by empty host space even though its inner content is naturally short.

## Exact local correction

Restored the existing guard in the full stylesheet and the critical subset:

```css
matrix-home-page {
  display:block;
  width:100%;
  height:auto;
  min-width:0;
  min-height:0!important;
}
```

Added `text-wrap:balance` only to the primary `.matrix-home h1` rule. Font sizes, maximum width, margins and responsive overrides remain unchanged.

The same two substitutions are reflected in `custom-embed-critical.html`. Every byte outside its Home CSS interior remains equal to the original protected embed. The footer block retains SHA256 `56a3caa019589b312f836d3e9b813e15eefe250b484483b1257832fdfdc60ff0`. The result is6876characters, below the15000limit. `page-config.json` only references `style.css` and is unchanged.

No new outer-wrapper, page-grid or footer CSS is necessary from this evidence. The existing parent section and inner grid already use height:auto/min-height:auto. The native page grid has a40px minimum and content-based rows; its three legacy sections are collapsed. The corrected custom tag can therefore follow the actual document flow when reviews arrive, FAQ details open or the viewport narrows.

## Native Preview recommendation

**Do not replace6600 with3568 or another fixed live-content height.** The observed3568px is a single desktop state before reviews. Review cards, FAQ expansion, fonts and phone widths change the required height.

Keep the authored box unchanged for the next rebuilt-source check. Verify the restored custom-tag minimum is0px and that the host follows its body. In Editor/Preview the component runs in an iframe, so its outer iframe/authoring box may still retain the authored6600px envelope. An inner style cannot safely resize a separate parent iframe; the Preview tail must not be mistaken for proof that the same tail remains on the published light-DOM component.

The specific next readbacks are:

1. After the corrected renderer is built and selected, record the custom tag's computed min-height, height and bounding height beside the inner `.matrix-home` bounding height. Expected host minimum:0px. The host should no longer be6600 solely because of the Wix minimum.
2. Record the outer Preview iframe/native wrapper height separately. If it remains6600 while the host/body shrink, that difference is the known Preview authoring envelope. Do not add cross-frame DOM access or an invented writable Wix height API to hide it.
3. Populate reviews and expand FAQ items at desktop and phone width. The host/body must grow naturally; the final CTA must remain reachable. Keep those measured states distinct from the initial no-review3568px state.
4. After the separately authorized release, verify the actual light-DOM chain: host, wrapper, Home section and page grid should follow the current content, with no3032px empty tail and no footer overlap. Repeat after FAQ expansion and review population.

Native Preview cannot by itself prove final public light-DOM sizing. If a fixed authored envelope still makes the review screenshot awkward, document that Preview difference rather than shortening the live component to one measured height. The source-derived solution is the restored minimum-height guard and existing auto layout.

## Boundaries

- No new native height API, ResizeObserver-to-Wix bridge or outer DOM mutation.
- No masterPage/header/footer, promotion, booking URL, FAQ copy or metadata change.
- No native authored-height adjustment performed.
- No renderer/controller rebuild performed in this task.
- Source hashes and exact two-substitution checks are in `LAYOUT-CORRECTION.json`; before snapshots are in `before/`.
