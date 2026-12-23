import { access, writeFile } from 'node:fs/promises';

const folder = '1y3YV9ajp918rKFu7ynwLgpFkMRYdHi4U';
const output = new URL('../src/assets/images/brand-logos.json', import.meta.url);

async function download(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Drive returned ${response.status}`);
  return response;
}

async function sync() {
  const page = await download(`https://drive.google.com/embeddedfolderview?id=${folder}`);
  const html = await page.text();
  if (!html.includes('flip-entries')) throw new Error('Drive folder listing unavailable');
  const logos = [];
  for (const entry of html.split('class="flip-entry"').slice(1)) {
    const id = entry.match(/id="entry-([\w-]+)"/)?.[1];
    const name = entry.match(/class="flip-entry-title">([^<]+)/)?.[1];
    if (!name || !/\.(svg|png|jpe?g|webp|gif|avif)$/i.test(name)) continue;
    const thumbnail = entry.match(/class="flip-entry-thumb"><img src="(https:\/\/lh3\.googleusercontent\.com\/[^"]+)"/)?.[1];
    if (!id || !thumbnail) throw new Error('Missing Drive thumbnail');
    const image = await download(thumbnail.replace(/=s\d+$/, '=s480'));
    const type = image.headers.get('content-type')?.split(';')[0];
    if (!/^image\/(png|jpeg|webp|gif|avif)$/.test(type)) throw new Error('Invalid Drive thumbnail');
    const data = Buffer.from(await image.arrayBuffer()).toString('base64');
    const alt = name.replace(/\.[^.]+$/, '').replaceAll('_', ' ').replaceAll('&amp;', '&');
    logos.push({ id, alt, src: `data:${type};base64,${data}` });
  }
  await writeFile(output, JSON.stringify(logos));
  console.log(`Synced ${logos.length} brand logos.`);
}

try {
  await sync();
} catch (error) {
  await access(output).catch(() => { throw error; });
  console.warn('Using the last saved brand logos.', error.message);
}
