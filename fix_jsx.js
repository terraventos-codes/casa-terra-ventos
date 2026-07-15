const fs = require('fs');

let file = fs.readFileSync('app/para-bernardo/page.tsx', 'utf8');

// remove HTML comments
file = file.replace(/<!--[\s\S]*?-->/g, '');

// fix unclosed img tags
file = file.replace(/(<img[^>]*?[^\/])>/g, '$1 />');

// fix stroke properties correctly (kebab to camelCase)
file = file.replace(/stroke-width/g, 'strokeWidth')
  .replace(/stroke-linecap/g, 'strokeLinecap')
  .replace(/stroke-linejoin/g, 'strokeLinejoin');

fs.writeFileSync('app/para-bernardo/page.tsx', file);
