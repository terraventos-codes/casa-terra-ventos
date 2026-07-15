const fs = require('fs');

const html = fs.readFileSync('_reference/casa-terra-ventos-para-bernardo.html', 'utf8');

// Extract styles
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const styles = styleMatch ? styleMatch[1] : '';

// Extract body content
let bodyContent = html.match(/<body>([\s\S]*?)<\/body>/)[1];

// Convert common HTML attributes to JSX
bodyContent = bodyContent
  .replace(/class=/g, 'className=')
  .replace(/for=/g, 'htmlFor=')
  .replace(/crossorigin/g, 'crossOrigin')
  .replace(/viewBox/g, 'viewBox') // viewBox is already camelCase in standard HTML, but let's ensure it.
  .replace(/style="([^"]*)"/g, (match, styleString) => {
    const styleObj = {};
    styleString.split(';').forEach(style => {
      if (!style.trim()) return;
      let [key, value] = style.split(':');
      key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      styleObj[key] = value.trim();
    });
    return `style={${JSON.stringify(styleObj)}}`;
  });

// Handle SVG attributes
bodyContent = bodyContent.replace(/stroke-width/g, 'strokeWidth')
  .replace(/stroke-linecap/g, 'strokeLinecap')
  .replace(/stroke-linejoin/g, 'strokeLinejoin');

// Wrap in component
const component = `
import React from 'react';

export default function ParaBernardo() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: \`${styles.replace(/`/g, '\\`')}\` }} />
      ${bodyContent}
    </>
  );
}
`;

fs.writeFileSync('app/para-bernardo/page.tsx', component);
