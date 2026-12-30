/**
 * Puts the stylesheet inside index.html. As a separate file it could go missing on a phone (seen on an
 * iPhone around an update), which held the screen white and then showed the whole game unstyled.
 */
export function inlineCss(html: string, styles: Record<string, string>): string {
  return html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_tag, href: string) => {
    const name = Object.keys(styles).find((file) => href.endsWith(file)) ?? href.replace(/^.*?(?=assets\/)/, '');
    const css = styles[name];
    if (css === undefined) throw new Error(`no stylesheet to build in for ${name}`);
    return `<style>${css}</style>`;
  });
}
