/**
 * R-Header Block - Rich Header with Background Image
 * Migrated from: https://www.astrazeneca.com/ (.rich-header__wrapper)
 *
 * Content structure expected:
 * Row 1: Heading text (h1) - displayed as overlay on the image
 * Row 2: Background image (picture element) - fills the block area
 *
 * Note: H1 must come BEFORE picture in the content to prevent
 * EDS buildHeroBlock from moving the elements to a separate hero block.
 *
 * Example structure:
 * <div class="r-header">
 *   <div>
 *     <div><h1>Heading text</h1></div>
 *   </div>
 *   <div>
 *     <div><picture><img src="..." alt=""></picture></div>
 *   </div>
 * </div>
 */
export default function decorate(block) {
  // No additional JavaScript decoration needed
  // All styling is handled via CSS
}
