export default function decorate(block) {
  // Metadata block is consumed by the framework for page-level configuration.
  // Hide it from visual rendering.
  const section = block.closest('.section');
  if (section) section.remove();
}
