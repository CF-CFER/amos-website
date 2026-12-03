// Demote markdown body H1 headings to H2.
// The article template already renders the canonical H1 (Chinese title + English subtitle),
// so a second H1 from the markdown body creates duplicate top-level headings.
export default function rehypeH1ToH2() {
  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'h1') {
        node.tagName = 'h2';
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    };
    walk(tree);
  };
}
