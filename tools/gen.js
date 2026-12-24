// Writes the static pages of the Tech3D Viet website (output is plain HTML, no build on GitHub).
// Usage: SITE_EMAIL=<public contact address> node gen.js <output folder>
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const EMAIL = process.env.SITE_EMAIL || '__CONTACT_EMAIL__';
const SITE = 'https://tech3dviet.com';
const MS = 'https://apps.microsoft.com/detail/9N04VGVZBJTT?cid=tech3dviet-site';
const PLAY = 'https://play.google.com/store/apps/details?id=com.tech3dviet.cadviewer';
const YT_CHANNEL = 'https://www.youtube.com/@tech3dviet';
const YT_VIDEO = 'NS7KkNckP4g';
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfibwWmPyAb4h9EHVRAkvA-A-wLFTPSskl_cfJwbhRAnM-kpg/viewform?embedded=true';
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;

const nav = [['/', 'Home'], ['/rvm-to-gltf/', 'RVM to glTF'], ['/news/', 'News'], ['/contact/', 'Contact'], ['/privacy/', 'Privacy']];

const msIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="10.5" height="10.5" fill="#f25022"/><rect x="12.5" y="1" width="10.5" height="10.5" fill="#7fba00"/><rect x="1" y="12.5" width="10.5" height="10.5" fill="#00a4ef"/><rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#ffb900"/></svg>`;
const playIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M4 2.6v18.8c0 .9 1 1.4 1.7.9l15.6-9.4c.7-.4.7-1.4 0-1.8L5.7 1.7C5 1.2 4 1.7 4 2.6z"/></svg>`;
const msBtn = `<a class="store-btn" href="${MS}" rel="noopener">${msIcon}<span><small>Get it from</small><strong>Microsoft Store</strong></span></a>`;
const playBtn = `<a class="store-btn" href="${PLAY}" rel="noopener">${playIcon}<span><small>Get it on</small><strong>Google Play</strong></span></a>`;

function page({ file, url, title, description, current, body, image = '/assets/img/app-hero.jpg', type = 'website' }) {
  const links = nav.map(([href, label]) =>
    `<a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${SITE}${url}">
  <link rel="icon" type="image/png" href="/assets/img/logo-mark.png">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Tech3D Viet">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${SITE}${url}">
  <meta property="og:image" content="${SITE}${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/assets/css/site.css?v=2">
</head>
<body>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><img src="/assets/img/logo-mark.png" alt="" width="36" height="36"><span>Tech3D <b>Viet</b></span></a>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false" onclick="var n=document.querySelector('.nav');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      <nav class="nav">
        ${links}
      </nav>
    </div>
  </header>

  <main>
${body}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="cols">
        <div>
          <h4>Tech3D Viet</h4>
          <p>Trung Nghia, Nghia Thanh, Ho Chi Minh City, Vietnam<br>
          Phone: <a href="tel:+84937731022">+84 937 731 022</a><br>
          Email: ${mail}</p>
        </div>
        <div>
          <h4>Get CAD Viewer</h4>
          <ul>
            <li><a href="${MS}" rel="noopener">Microsoft Store (Windows)</a></li>
            <li><a href="${PLAY}" rel="noopener">Google Play (Android)</a></li>
            <li><a href="/rvm-to-gltf/">ModelToGLB converter</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="/contact/">Contact &amp; support</a></li>
            <li><a href="/privacy/">Privacy policy</a></li>
            <li><a href="${YT_CHANNEL}" rel="noopener">YouTube channel</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        &copy; <span id="year">2026</span> Tech3D Viet. AVEVA, PDMS and E3D are trademarks of AVEVA Group Limited. Autodesk is a registered trademark of Autodesk, Inc. Tech3D Viet is not affiliated with or endorsed by either company.
      </div>
    </div>
  </footer>
  <script>document.getElementById('year').textContent = new Date().getFullYear();</script>
</body>
</html>
`;
  // relative links, so the site also works under a sub-path (https://<org>.github.io/<repo>/)
  const R = "../".repeat(file.split("/").length - 1);
  const rel = html.replace(/(href|src)="\/(?!\/)/g, (m, a) => a + "=\"" + R).replace(/href=""/g, "href=\"./\"");
  const p = path.join(OUT, file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, file === "404.html" ? html : rel);
}

// ---------------- Home ----------------
page({
  file: 'index.html', url: '/', current: '/',
  title: 'CAD Viewer: AVEVA PDMS RVM Viewer for Windows and Android | Tech3D Viet',
  description: 'Open AVEVA PDMS / E3D RVM plant models on Windows and Android. Model tree, PDMS attributes, auto dimension drawings and GLB export, processed entirely on your device.',
  body: `
    <section class="hero">
      <div class="wrap">
        <div>
          <span class="eyebrow">CAD Viewer by Tech3D Viet</span>
          <h1>AVEVA PDMS RVM Viewer</h1>
          <p class="lead">Open RVM plant models on your laptop, tablet or phone. Browse the model tree, read PDMS attributes and make dimensioned drawings, with every file processed on your own device.</p>
          <div class="store-row">${msBtn}${playBtn}</div>
          <p class="note">One-time purchase, no subscription. Contact us for a trial.</p>
        </div>
        <img class="hero-shot" src="/assets/img/app-hero.jpg" alt="A plant model open in CAD Viewer" width="1200" height="750">
      </div>
    </section>

    <section class="section dark" id="auto-dimension">
      <div class="wrap split">
        <div>
          <span class="eyebrow">New: Auto Dimension</span>
          <h2>From 3D model to a dimensioned drawing in one click</h2>
          <p>Select a vessel, a pipe line or any group of equipment and pick a view. CAD Viewer draws a clean 2D drawing with dimension chains in millimetres, ready to save or share.</p>
          <ul class="ticks">
            <li>Front, Top and Left orthographic views</li>
            <li>Chained and overall dimensions, generated automatically</li>
            <li>CAD-style drawing with edges and silhouettes</li>
            <li>Save as PNG or share straight from the app</li>
          </ul>
          <a class="btn ghost" style="color:#fff;border-color:#7fc25a" href="${YT_CHANNEL}" rel="noopener">More videos on YouTube</a>
        </div>
        <div class="video">
          <iframe src="https://www.youtube-nocookie.com/embed/${YT_VIDEO}?rel=0" title="CAD Viewer Auto Dimension" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
      <div class="wrap grid two" style="margin-top:40px">
        <figure style="margin:0"><img class="shot" src="/assets/img/app-autodim-front.jpg" alt="Auto dimension, front view of a vessel" loading="lazy" style="background:#fff;aspect-ratio:4/3;object-fit:contain;width:100%"><figcaption style="margin-top:8px;font-size:.9rem">Vessel, front view</figcaption></figure>
        <figure style="margin:0"><img class="shot" src="/assets/img/app-autodim-top.jpg" alt="Auto dimension, top view of a pipe line" loading="lazy" style="background:#fff;aspect-ratio:4/3;object-fit:contain;width:100%"><figcaption style="margin-top:8px;font-size:.9rem">Pipe line, top view</figcaption></figure>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="center">
          <span class="eyebrow">Features</span>
          <h2>Everything you need to review a plant model</h2>
          <p class="lead">Built for engineers, designers and site teams who need to check a PDMS or E3D model without a design seat.</p>
        </div>
        <div class="grid four" style="margin-top:36px">
          <div class="card"><img src="/assets/img/app-hero.jpg" alt="RVM model in the viewer" loading="lazy" style="object-position:center"><div class="body"><h3>Fast RVM viewer</h3><p>Large RVM files stream into the view while they load. Orbit, section, measure and isolate.</p></div></div>
          <div class="card"><img src="/assets/img/app-properties.jpg" alt="Properties panel" loading="lazy" style="object-position:right top"><div class="body"><h3>PDMS attributes</h3><p>Load the .att file exported with the model and see each element's properties.</p></div></div>
          <div class="card"><img src="/assets/img/app-tree.jpg" alt="Model tree" loading="lazy" style="object-position:left top"><div class="body"><h3>Model hierarchy</h3><p>Browse sites, zones, equipment and pipes in the model tree, then show, hide or isolate them.</p></div></div>
          <div class="card"><img src="/assets/img/app-settings.jpg" alt="RVM settings" loading="lazy" style="object-position:center"><div class="body"><h3>Load and export settings</h3><p>Choose smoothness and transparency when you open an RVM, then export it to glTF/GLB for web, AR and VR.</p></div></div>
        </div>
        <ul class="formats" style="justify-content:center;margin-top:28px">
          <li>.rvm</li><li>.att / .txt attributes</li><li>.glb</li><li>.gltf</li>
        </ul>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <div class="center">
          <span class="eyebrow">Why CAD Viewer</span>
          <h2>Your engineering data stays on your device</h2>
        </div>
        <div class="grid three" style="margin-top:36px">
          <div class="card pillar"><img src="/assets/img/zero-upload.jpg" alt="" loading="lazy"><div class="body"><h3>Zero-upload guarantee</h3><p>Your files and anything derived from them are never sent to our servers, a cloud service or a third party.</p></div></div>
          <div class="card pillar"><img src="/assets/img/modern-viewer.jpg" alt="" loading="lazy"><div class="body"><h3>Works offline</h3><p>Every model is read and rendered locally, so the app works on site with no internet connection. The Autodesk Viewer engine is bundled with the app.</p></div></div>
          <div class="card pillar"><img src="/assets/img/cross-platform.jpg" alt="" loading="lazy"><div class="body"><h3>Cross-platform</h3><p>The same viewer on Windows PCs, Android phones and tablets.</p></div></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap center">
        <h2>Open your first RVM model today</h2>
        <p class="lead">Install CAD Viewer from your store, or ask us for a trial or a team licence.</p>
        <div class="store-row" style="justify-content:center">${msBtn}${playBtn}<a class="btn ghost" href="/contact/">Contact us</a></div>
      </div>
    </section>
`});

// /home kept for old links
fs.mkdirSync(path.join(OUT, 'home'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'home', 'index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Tech3D Viet</title>
<link rel="canonical" href="${SITE}/"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=../"></head>
<body><p><a href="../">Tech3D Viet home</a></p></body></html>
`);

// ---------------- RVM to glTF (ModelToGLB) ----------------
page({
  file: 'rvm-to-gltf/index.html', url: '/rvm-to-gltf/', current: '/rvm-to-gltf/',
  image: '/assets/img/rvm-gltf-pipeline.jpg',
  title: 'RVM to glTF/GLB Converter for AVEVA PDMS & E3D | Tech3D Viet',
  description: 'ModelToGLB converts AVEVA RVM, OBJ and glTF files to GLB from the command line, offline, for digital twins, AR and VR. Windows 64-bit.',
  body: `
    <section class="page-head">
      <div class="wrap">
        <span class="eyebrow">ModelToGLB</span>
        <h1>RVM to glTF/GLB Converter</h1>
        <p class="lead">Turn heavy AVEVA PDMS and E3D RVM files into web-ready glTF models. High-performance conversion with attribute preservation, for digital twins, AR and VR.</p>
      </div>
    </section>
    <section class="section" style="padding-top:24px">
      <div class="wrap prose">
        <img class="shot" src="/assets/img/rvm-gltf-pipeline.jpg" alt="RVM to glTF conversion pipeline" width="819" height="320">
        <div class="callout">
          <p><strong>Trial license key:</strong> please <a href="/contact/">contact us</a> to request a trial license key.</p>
        </div>

        <h2>Introduction</h2>
        <p>ModelToGLB is a command-line tool for converting 3D model files into the GLB (glTF Binary) format. It supports common 3D formats and is designed for offline use, batch processing and pipeline integration.</p>
        <p>The tool requires a valid license key to run conversions.</p>

        <h2>Supported input formats</h2>
        <ul><li><code>.rvm</code></li><li><code>.obj</code></li><li><code>.gltf</code></li></ul>

        <h2>System requirements</h2>
        <ul>
          <li>Operating system: Windows 64-bit</li>
          <li>Runtime: self-contained executable (no .NET installation required)</li>
        </ul>

        <h2>Basic usage</h2>
        <p>Open Command Prompt or PowerShell, go to the folder that contains <code>ModelToGLB.exe</code>, and run:</p>
        <pre><code>ModelToGLB.exe -i &lt;input_file&gt; -o &lt;output_file&gt; -l &lt;license_key&gt;</code></pre>

        <h2>Required parameters</h2>
        <table>
          <tr><th>Option</th><th>Description</th></tr>
          <tr><td><code>-i</code>, <code>--input</code></td><td>Path to the input 3D model file (<code>.rvm</code>, <code>.obj</code>, <code>.gltf</code>)</td></tr>
          <tr><td><code>-o</code>, <code>--output</code></td><td>Output path for the generated <code>.glb</code> file</td></tr>
          <tr><td><code>-l</code>, <code>--license</code></td><td>Valid license key</td></tr>
        </table>
        <p>All three options are mandatory.</p>

        <h3>Optional parameters</h3>
        <table>
          <tr><th>Option</th><th>Description</th></tr>
          <tr><td><code>-d</code>, <code>--overwrite</code></td><td>Overwrite an existing output file (default: <code>false</code>)</td></tr>
          <tr><td><code>--help</code></td><td>Display help information</td></tr>
          <tr><td><code>--version</code></td><td>Display version information</td></tr>
        </table>

        <h2>Example commands</h2>
        <h3>Convert a model to GLB</h3>
        <pre><code>ModelToGLB.exe -i "input_model.obj" -o "output_model.glb" -l YOUR_LICENSE_KEY</code></pre>
        <h3>Overwrite an existing output file</h3>
        <pre><code>ModelToGLB.exe -i "model.rvm" -o "model.glb" -l YOUR_LICENSE_KEY -d</code></pre>

        <h2>License notes</h2>
        <ul>
          <li>A license key is required for each conversion</li>
          <li>Trial licenses are time-limited</li>
          <li>The tool validates the license offline</li>
          <li>Modifying or reusing licenses is not supported</li>
        </ul>

        <h2>Common errors</h2>
        <h3>Missing required arguments</h3>
        <p>If required parameters are not provided, the tool displays:</p>
        <pre><code>Required option 'i, input' is missing.
Required option 'o, output' is missing.
Required option 'l, license' is missing.</code></pre>
        <p>Make sure all required options are supplied.</p>

        <h2>Tips</h2>
        <ul>
          <li>Use absolute paths to avoid path issues</li>
          <li>Wrap paths in quotes if they contain spaces</li>
          <li>Use <code>--version</code> to check your installed build</li>
        </ul>

        <h2>Support</h2>
        <p>For license requests, issues or feature requests, please <a href="/contact/">contact us</a>.</p>
      </div>
    </section>
`});

// ---------------- News ----------------
// Newest first. Each post: slug (folder under /news/), date (YYYY-MM-DD), title, summary, image, body (HTML).
const NEWS = [
  {
    slug: 'viewpoints',
    date: '2026-12-21',
    title: 'Viewpoints: mark up the model and share what you found',
    summary: 'Save a view of the model, draw arrows, clouds and notes on it, pin the exact spot in 3D, and send it to your team as an image or a BCF file. No account and no server needed.',
    image: '/assets/img/app-viewpoints.jpg',
    body: `
        <p>When you find a clash or a missing support in the model, you need to show your team exactly where it is. <strong>Viewpoints</strong> in CAD Viewer saves the view, lets you mark it up, and shares it in one tap, through the apps your team already uses.</p>

        <div class="video">
          <iframe src="https://www.youtube-nocookie.com/embed/am5KSAy_gyI?rel=0" title="CAD Viewer Viewpoints" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <figure>
          <img class="shot" src="/assets/img/app-viewpoints.jpg" alt="The Viewpoints panel with an annotated viewpoint" loading="lazy">
          <figcaption>A viewpoint with an arrow, a revision cloud, a text note and a 3D pin. The panel on the right lists the saved viewpoints.</figcaption>
        </figure>

        <h2>Save a view</h2>
        <ol>
          <li>Tap <strong>Viewpoints</strong> at the top of the app to open the panel.</li>
          <li>Move the camera to the problem area. Hide, isolate or section the model as you need.</li>
          <li>Tap <strong>Create Viewpoint</strong>, give it a title and a note, and save.</li>
        </ol>
        <p>The viewpoint keeps the camera, the section planes, the hidden and isolated objects, and the selection. Tap it in the list later and the model goes straight back to that view. If you change the view, <strong>Update View</strong> saves it again.</p>

        <h2>Mark it up</h2>
        <p>Tap <strong>Add Annotation</strong> and draw on the view:</p>
        <ul>
          <li><strong>Arrow</strong>, <strong>revision cloud</strong>, <strong>text</strong> and <strong>freehand</strong> markups, drawn on the view like on a printed drawing;</li>
          <li><strong>Pins</strong>, placed on the model itself. A pin stays on that spot in 3D, so it can be found from any angle.</li>
        </ul>
        <p>Press <strong>Save Viewpoint</strong> when you are done. The markups show when you go to the viewpoint and step aside when you move the camera.</p>

        <h2>Share with your team</h2>
        <p><strong>Share Image</strong> makes a high-resolution picture of the viewpoint with its markups, pins and a title block (title, note, model name and date), and opens your device's share menu: send it by chat, Teams or email in a few seconds. <strong>Save Image</strong> keeps the same picture as a PNG file.</p>

        <figure>
          <img class="shot" src="/assets/img/app-viewpoint-image.jpg" alt="A shared viewpoint image with markups and a title block" loading="lazy">
          <figcaption>The shared image: the view, the markups and pin, and the title block.</figcaption>
        </figure>

        <h2>BCF for coordination tools</h2>
        <p><strong>Share BCF</strong> and <strong>Save BCF</strong> export all the viewpoints of the model as one BCF 2.1 file (<code>.bcfzip</code>): one topic per viewpoint, with its title, note, camera and snapshot. BCF is the open format for model issues, so the list can be opened in coordination and review tools that read BCF.</p>

        <h2>Private and offline</h2>
        <ul>
          <li>Viewpoints are saved on your device with the model, and come back the next time you open the same file.</li>
          <li>No account, no server and no internet connection are needed. Nothing leaves your device until you share it yourself.</li>
          <li>Search the list by title or note when a model has many viewpoints.</li>
        </ul>

        <div class="callout">
          <p>Viewpoints is available now in the latest update of CAD Viewer for Windows and Android. Get the app from your store, or <a href="/contact/">contact us</a> for a trial.</p>
        </div>
        <div class="store-row">${msBtn}${playBtn}</div>
`,
  },
  {
    slug: 'material-override',
    date: '2026-12-21',
    title: 'Material Override: color the model your way',
    summary: 'Give any equipment, pipe line or area its own color and transparency to make it stand out, see through the steel, or show the status of a system. Your colors are kept for the next time.',
    image: '/assets/img/app-matoverride.jpg',
    body: `
        <p>A plant model has thousands of objects in a few PDMS colors. To follow one system, show the progress of an area, or look past the structure, you need your own colors. <strong>Material Override</strong> lets you set them in a few taps.</p>

        <div class="video">
          <iframe src="https://www.youtube-nocookie.com/embed/9I8BevZOyts?rel=0" title="CAD Viewer Material Override" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <figure>
          <img class="shot" src="/assets/img/app-matoverride.jpg" alt="Material Override panel with four overrides on a plant model" loading="lazy">
          <figcaption>Pipes in orange, equipment in blue, steel in see-through green, and the rest of the plant faded to 85% transparent white.</figcaption>
        </figure>

        <h2>How to use it</h2>
        <ol>
          <li>Tap the <strong>palette button</strong> in the toolbar to open the Material Override panel.</li>
          <li><strong>Choose the objects</strong>: click them in the 3D view, or pick an equipment, a pipe or a whole area in the Model Browser. A group includes everything under it.</li>
          <li><strong>Pick a color</strong> (nine presets or any color you like) and a <strong>transparency</strong> from 0 to 90%.</li>
          <li>Tap <strong>Apply</strong>. The objects take the new look straight away.</li>
        </ol>

        <h2>Manage your overrides</h2>
        <ul>
          <li>The panel lists every override with its color and number of objects.</li>
          <li><strong>Select</strong> an override to find its objects again, or <strong>delete</strong> it to bring their original colors back.</li>
          <li><strong>Reset</strong> restores the original colors of the selected objects only; <strong>Reset all</strong> clears every override.</li>
          <li>Applying a new color to objects that already have one simply replaces it.</li>
        </ul>

        <h2>Ideas</h2>
        <ul>
          <li><strong>Follow a system:</strong> give a pipe line or a utility its own color and follow it through the plant.</li>
          <li><strong>See through:</strong> make the steel or the surrounding areas transparent to look at what is behind them.</li>
          <li><strong>Show status:</strong> color areas as done, in progress or on hold for a progress meeting.</li>
          <li><strong>Better pictures:</strong> the colors show in the images you share from <a href="/news/viewpoints/">Viewpoints</a>.</li>
        </ul>

        <h2>Kept for next time</h2>
        <p>Overrides are saved on your device for each model, and come back when you open the same model again. They change only how the model looks in CAD Viewer: the RVM file itself is never modified, and insulation and obstruction volumes keep their own look unless you pick them yourself.</p>

        <div class="callout">
          <p>Material Override is available now in the latest update of CAD Viewer for Windows and Android. Get the app from your store, or <a href="/contact/">contact us</a> for a trial.</p>
        </div>
        <div class="store-row">${msBtn}${playBtn}</div>
`,
  },
  {
    slug: 'auto-dimension',
    date: '2026-12-21',
    title: 'Auto Dimension: dimensioned drawings straight from your RVM model',
    summary: 'Select a vessel, a pipe line or a group of equipment, pick Front, Top or Left, and CAD Viewer draws a 2D drawing with dimension chains in millimetres, ready to save or share.',
    image: '/assets/img/app-autodim-front.jpg',
    body: `
        <p>Checking a size on site used to mean opening the design software, or measuring one distance at a time. With <strong>Auto Dimension</strong>, CAD Viewer turns any part of a PDMS or E3D model into a dimensioned 2D drawing in one click, on your Windows PC or Android phone and tablet.</p>

        <div class="video">
          <iframe src="https://www.youtube-nocookie.com/embed/${YT_VIDEO}?rel=0" title="CAD Viewer Auto Dimension" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <h2>How to use it</h2>
        <ol>
          <li><strong>Open your model</strong> (.rvm, .glb or .gltf).</li>
          <li><strong>Choose what to dimension.</strong> Click an object in the 3D view, or pick an equipment, a pipe or a whole zone in the Model Browser. A group includes everything under it. If you pick a single part, its parent item is used.</li>
          <li><strong>Tap the ruler button</strong> in the toolbar and choose <em>Front View</em>, <em>Top View</em> or <em>Left View</em>.</li>
          <li>CAD Viewer isolates the group, switches to an orthographic view and fits it on screen with the dimensions drawn.</li>
          <li><strong>Save PNG</strong> or <strong>Share</strong> the drawing. When you are done, <strong>Clear Dimensions</strong> brings the full model and the normal 3D view back.</li>
        </ol>

        <figure>
          <img class="shot" src="/assets/img/app-autodim-front.jpg" alt="Auto dimension, front view of a vessel" loading="lazy">
          <figcaption>A vessel in front view, with dimension chains below and to the left.</figcaption>
        </figure>

        <h2>What you get</h2>
        <ul>
          <li><strong>Three standard views.</strong> Front is seen from the south, Top from above and Left from the west, the same orientation as the plant model.</li>
          <li><strong>Chain and overall dimensions.</strong> The edges of every item in the group are collected along both screen directions. Each direction gets a chain between consecutive edges plus one overall dimension: horizontal ones below the group, vertical ones to its left. All values are in millimetres.</li>
          <li><strong>Readable on busy models.</strong> Edges that are very close together are merged, so a drawing has at most 80 edges per direction. A label is left out when there is no room to print it.</li>
          <li><strong>A CAD-style drawing.</strong> A white background with black edges and outlines instead of the shaded 3D look. Insulation and obstruction volumes are hidden so they don't cover the steel.</li>
          <li><strong>Live on screen.</strong> The dimensions stay attached to the model while you pan and zoom to check details.</li>
        </ul>

        <figure>
          <img class="shot" src="/assets/img/app-autodim-top.jpg" alt="Auto dimension, top view of a pipe line" loading="lazy">
          <figcaption>A pipe line in top view.</figcaption>
        </figure>

        <h2>Save and share</h2>
        <p><strong>Save PNG</strong> writes a high-resolution image (twice the screen size) with a title block: the group name, the view, the number of items, the model name and the date, and the note "dimensions in mm". <strong>Share</strong> sends the same image through your device's share menu, so it can go straight to a colleague by chat or email. The file is named after the group and the view, for example <code>V-1201 - Front.png</code>.</p>

        <h2>Tips</h2>
        <ul>
          <li>The outlines are drawn for the chosen view. If you rotate the model, run the view again to get a clean drawing.</li>
          <li>PDMS models sometimes contain empty, zero-size boxes. Auto Dimension ignores them so they don't stretch the dimension chains, and tells you how many it skipped.</li>
          <li>Nothing is uploaded: the drawing is made on your device, like everything else in CAD Viewer, so it works on site without an internet connection.</li>
        </ul>

        <div class="callout">
          <p>Auto Dimension is part of CAD Viewer for Windows and Android. Get it from your store, or <a href="/contact/">contact us</a> for a trial.</p>
        </div>
        <div class="store-row">${msBtn}${playBtn}</div>
`,
  },
];

const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

page({
  file: 'news/index.html', url: '/news/', current: '/news/',
  title: 'News | Tech3D Viet',
  description: 'News, new features and how-to articles for CAD Viewer and the Tech3D Viet RVM tools.',
  body: `
    <section class="page-head">
      <div class="wrap">
        <span class="eyebrow">News</span>
        <h1>What's new in CAD Viewer</h1>
        <p class="lead">New features, updates and how-to articles.</p>
      </div>
    </section>
    <section class="section" style="padding-top:16px">
      <div class="wrap news-list">
${NEWS.map((n) => `        <a class="news-item" href="/news/${n.slug}/">
          <img src="${n.image}" alt="" loading="lazy">
          <div class="body">
            <p class="post-meta"><time datetime="${n.date}">${fmtDate(n.date)}</time></p>
            <h2>${n.title}</h2>
            <p>${n.summary}</p>
            <span>Read more &rarr;</span>
          </div>
        </a>`).join('\n')}
      </div>
    </section>
`});

for (const n of NEWS) {
  page({
    file: `news/${n.slug}/index.html`, url: `/news/${n.slug}/`, current: '/news/', type: 'article',
    image: n.image, title: `${n.title} | Tech3D Viet`, description: n.summary,
    body: `
    <section class="page-head">
      <div class="wrap prose">
        <a href="/news/">&larr; News</a>
        <h1 style="margin-top:.4em">${n.title}</h1>
        <p class="post-meta"><time datetime="${n.date}">${fmtDate(n.date)}</time> &middot; Tech3D Viet</p>
      </div>
    </section>
    <section class="section" style="padding-top:16px">
      <article class="wrap prose">${n.body}
      </article>
    </section>
`});
}

// ---------------- Contact ----------------
page({
  file: 'contact/index.html', url: '/contact/', current: '/contact/',
  title: 'Contact & Support | Tech3D Viet',
  description: 'Report an issue, suggest a feature or request a trial for Tech3D Viet CAD Viewer and the ModelToGLB converter.',
  body: `
    <section class="page-head">
      <div class="wrap">
        <span class="eyebrow">Contact</span>
        <h1>Submit a support request</h1>
        <p class="lead">Use the form below to report an issue, suggest a new feature, or request a trial of Tech3D Viet CAD Viewer. We will reply to your email as soon as possible.</p>
        <p>Prefer email? Write to ${mail} or call <a href="tel:+84937731022">+84 937 731 022</a>.</p>
      </div>
    </section>
    <section class="section" style="padding-top:16px">
      <div class="wrap" style="max-width:820px">
        <iframe class="form-frame" src="${FORM}" title="Support request form" loading="lazy">Loading…</iframe>
      </div>
    </section>
`});

// ---------------- Privacy (text kept as published on the old site) ----------------
page({
  file: 'privacy/index.html', url: '/privacy/', current: '/privacy/',
  title: 'Privacy Policy | Tech3D Viet - CAD Viewer',
  description: 'Privacy policy for Tech3D Viet - CAD Viewer: no personal data collection, all 3D model processing on your device.',
  body: `
    <section class="page-head">
      <div class="wrap">
        <span class="eyebrow">Privacy</span>
        <h1>Privacy Policy for Tech3D Viet - CAD Viewer</h1>
        <p class="lead">Effective Date: December 24, 2026</p>
      </div>
    </section>
    <section class="section" style="padding-top:16px">
      <div class="wrap prose">
        <p>This Privacy Policy explains how Tech3D Viet - CAD Viewer ("the App," "we," "us," or "our") operates concerning user data and privacy.</p>

        <h2>1. Data Collection and Processing</h2>
        <p>We are committed to protecting your privacy. The core functionality of Tech3D Viet - CAD Viewer involves reading and processing user-provided 3D model files.</p>
        <p>We adhere to a strict <strong>client-side-only data processing model</strong>:</p>
        <ul>
          <li><strong>No Personal Data Collection:</strong> The App does not collect, transmit, store, or share any personal identifiable information (PII) from users, such as names, email addresses, phone numbers, or demographic information.</li>
          <li><strong>3D Model Data is Local:</strong> All processing of your 3D model files (including rendering, analysis, or modification) is performed locally on your device (client side).</li>
          <li><strong>No File Transmission:</strong> We do not upload, copy, or transmit your 3D model files, or any content derived from them, to our servers or any third-party servers. Your files remain <strong>exclusively on your device</strong>.</li>
        </ul>

        <h2>2. Information We Do Collect (Non-Personal)</h2>
        <p>The only information we may collect is non-personal data necessary for maintaining and improving the App, provided that it does not contain or link to your personal identity or 3D model data:</p>
        <ul>
          <li><strong>Operational Data:</strong> Standard analytics data provided by the app store (e.g., number of downloads, app crashes, country of download). This data is <strong>aggregated and anonymous</strong>.</li>
          <li><strong>Technical Logs:</strong> Basic, anonymized data about your device type and operating system version for troubleshooting purposes.</li>
        </ul>

        <h2>3. Microphone and Voice Commands</h2>
        <p>The App has optional voice commands on Windows and Android. They are the only feature that uses the microphone.</p>
        <ul>
          <li><strong>Only when you ask:</strong> The App listens only after you tap the microphone button, for one short command, and stops after a short silence or when you tap the button again. It never listens in the background.</li>
          <li><strong>Not recorded or sent to us:</strong> The App does not save the audio, and we do not receive the audio or the recognized text. The text is used only to run your command.</li>
          <li><strong>Windows:</strong> Speech is recognized on your device by Windows.</li>
          <li><strong>Android:</strong> Speech is recognized by the speech service of your device. The App uses on-device recognition when it is available (Android 12 or later with the English speech model). Otherwise it uses the default speech service of your device and asks it to work offline. That service (for example, Google's) is not controlled by us and may process the audio online under its own privacy policy.</li>
          <li><strong>Your choice:</strong> You can refuse the microphone permission, or withdraw it at any time in the settings of your device. Everything else in the App works without it.</li>
        </ul>

        <h2>4. Third-Party Services</h2>
        <p>The App does not use any third-party analytics, advertising, or external data collection services. Voice commands on Android use the speech service of your device, as described in section 3.</p>

        <h2>5. Children's Privacy</h2>
        <p>The App is not directed at children under the age of 13, and we do not knowingly collect personal information from children under 13. Given our policy of zero personal data collection, we believe we are fully compliant with the Children's Online Privacy Protection Act (COPPA).</p>

        <h2>6. Changes to This Privacy Policy</h2>
        <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date."</p>

        <h2>7. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, you can contact us:</p>
        <ul>
          <li>By email: ${mail}</li>
          <li>By visiting this page on our website: <a href="/contact/">https://www.tech3dviet.com/contact</a></li>
        </ul>
      </div>
    </section>
`});

// ---------------- 404 ----------------
page({
  file: '404.html', url: '/404.html', current: '',
  title: 'Page not found | Tech3D Viet',
  description: 'The page you are looking for does not exist.',
  body: `
    <section class="section">
      <div class="wrap center">
        <h1>Page not found</h1>
        <p class="lead">The page you are looking for has moved or does not exist.</p>
        <p><a class="btn" href="/">Go to the home page</a></p>
      </div>
    </section>
`});

if (process.env.SITE_CNAME !== "0") fs.writeFileSync(path.join(OUT, "CNAME"), "tech3dviet.com\n");
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', '/rvm-to-gltf/', '/news/', ...NEWS.map(n => '/news/' + n.slug + '/'), '/contact/', '/privacy/'].map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log('ok, email placeholder:', EMAIL === '__CONTACT_EMAIL__');
