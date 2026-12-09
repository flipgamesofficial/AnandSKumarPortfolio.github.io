/* ============================================================================
   SYSTEMS & CRAFT BREAKDOWNS — CONTENT FILE
   ----------------------------------------------------------------------------
   This is the ONLY file you need to edit to add new Mechanics / UI / Shader
   entries to the portfolio. Add objects to the `systemsData` array below.

   REQUIRED FIELDS
     id       unique string (no spaces)
     category 'mechanics' | 'ui' | 'shaders'
     title    entry title
     engine   engine / tool label
     summary  short one-line description shown in the collapsed row
     thumb    thumbnail image path (left side of the row)
     details  array of paragraphs / bullet notes shown when expanded
     media    array of media items (can be empty, one, or many — mix freely)

   MEDIA TYPES (mix YouTube + Vimeo + local video + custom blueprint + image)
     { type: 'youtube',   src: 'https://www.youtube.com/watch?v=VIDEO_ID', caption: '...' }
     { type: 'vimeo',     src: 'https://vimeo.com/123456789',              caption: '...' }
     { type: 'video',     src: 'assets/videos/clip.mp4', poster: 'assets/thumb.png', caption: '...' }
     { type: 'blueprint', graph: { title, nodes, wires },                  caption: '...' }
     { type: 'image',     src: 'assets/blueprint-shot.png',                caption: '...' }

   CUSTOM BLUEPRINT GRAPHS (rendered in-page — no BlueprintUE or embed site)
     A `graph` is a small object with `nodes` and `wires`:

       graph: {
         title: 'BP_LanternRig · Event Graph',
         nodes: [
           {
             id: 'tick',                 // unique within this graph
             kind: 'event',              // event | function | pure | get | set | flow | macro | material
             title: 'Event Tick',
             x: 40, y: 60,               // position on the canvas (px)
             inputs: [],                 // pins on the left
             outputs: [                  // pins on the right
               { id: 'exec', name: 'Then', type: 'exec' },
               { id: 'dt', name: 'Delta Seconds', type: 'float' }
             ]
           },
           {
             id: 'branch', kind: 'flow', title: 'Branch', x: 360, y: 120,
             inputs: [
               { id: 'exec', name: '', type: 'exec' },
               { id: 'condition', name: 'Condition', type: 'boolean' }
             ],
             outputs: [
               { id: 'true', name: 'True', type: 'exec' },
               { id: 'false', name: 'False', type: 'exec' }
             ]
           }
         ],
         wires: [
           { from: 'tick.exec', to: 'branch.exec' }        // "nodeId.pinId" (keep node ids free of dots)
         ]
       }

     • Pin types get Unreal-style colours automatically: exec, boolean, float,
       int, string, name, object, struct, vector, texture, material.
     • Optional `comments` array draws Unreal-style comment boxes behind the
       nodes, e.g. { title: 'Outline', x: 40, y: 40, w: 520, h: 340 }.
     • Pan by dragging, zoom with the − / Fit / + buttons, Ctrl + scroll
       (pinch), or the + / - / 0 keys while the graph is focused.
     • No external blueprint embed service is needed — the graph above is
       drawn by the site itself.
     • Paste an Unreal material graph export into
       tools/material-graph-converter.html to generate `nodes`, `wires` and
       `comments` automatically.

   NOTES
     • For a local video, drop the .mp4 / .webm inside assets/videos/ first.
     • Add as many media objects as you want; videos and blueprint graphs are
       laid out automatically (blueprints span the full row).

   OPTIONAL FIELDS
     year   e.g. '2026'
     tags   array of short labels
     links  array of { label, url } buttons shown under the expanded details

   The three entries below are starter examples — duplicate one, change the
   values, and it will appear in the correct category automatically.
   ============================================================================ */

const systemsData = [
  {
    id: 'lantern-fuel-sanity-loop',
    category: 'mechanics',
    title: 'Lantern Fuel & Sanity Loop',
    engine: 'Unreal Engine 5',
    year: '2026',
    thumb: 'assets/system-mechanic.svg',
    summary: 'Scarcity-driven survival loop where lantern oil, light radius, sanity pressure and spatial audio all react to one another.',
    tags: ['Blueprint', 'C++', 'Lumen', 'MetaSounds'],
    details: [
      'Oil drains only while the lantern is raised. The light radius and Lumen bounce intensity are driven from the same fuel value, so the room visibly closes in as resources run low.',
      'Sanity is a second pressure curve: darkness, whispers and proximity to cursed props reduce it, while standing in a warm light pocket slowly restores it.',
      'The Blueprint graph handles the per-tick drain, flicker events and sound cues; low-level state and save data live in C++ so the loop is deterministic across level streaming.',
      'Exposed tunables (drain rate, recovery rate, flicker thresholds) live in a Data Asset so the whole loop can be rebalanced without touching graphs.'
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      //{ type: 'vimeo', src: 'https://vimeo.com/YOUR_VIDEO_ID', caption: 'Breakdown reel' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      //{ type: 'image', src: 'assets/blueprint-mechanic.svg', caption: 'Static graph screenshot' },
      {
        // Custom in-page blueprint graph — no BlueprintUE or external embed.
        
      }
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'diegetic-lantern-hud',
    category: 'ui',
    title: 'Diegetic Lantern HUD',
    engine: 'Unreal Engine 5 • UMG',
    year: '2026',
    thumb: 'assets/system-ui.svg',
    summary: 'A restrained horror HUD built in UMG: oil gauge, sanity meter, compass strip and interaction prompts that stay out of the frame until they matter.',
    tags: ['UMG', 'Widget Blueprint', 'Motion', 'Accessibility'],
    details: [
      'The HUD is intentionally minimal. Gauges fade in only when values change, then fade back out, keeping the screen clean during exploration.',
      'Every element is anchored with resolution-independent UMG anchors and tested from 16:9 down to ultrawide. A 1080p-safe layout is kept for readability.',
      'Interaction prompts are data-driven: the widget reads the focused actor and shows the correct input glyph and verb instead of hard-coding a single key.',
      'Subtle motion — meter easing, compass drift and damage flashes — is handled with UMG animations so designers can tune timing without code changes.'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'HUD walkthrough' },
      // { type: 'video', src: 'assets/videos/hud-demo.mp4', poster: 'assets/system-ui.svg', caption: 'Local clip' },
      // { type: 'blueprint', graph: { /* copy the full nodes + wires graph from the Mechanics entry */ }, caption: 'Widget Blueprint graph' },
      { type: 'image', src: 'assets/wblueprint-ui.svg', caption: 'Widget Blueprint — hierarchy, designer preview and bindings.' }
    ],
    links: []
  },

  {
    id: 'Toon Shader with Outine',
    category: 'shaders',
    title: 'Toon Shader with Outine',
    engine: 'Unreal Engine 5 • Material Editor',
    year: '2026',
    thumb: 'assets/Works/ToonShaderThumbnail.png',
    summary: 'Toon shader made for a personal project uses a postprocess material and a custom materail for the mesh',
    tags: ['Material Graph', 'HLSL', 'Unreal Engine'],
    details: [
      'Outline and shadow are handled by the postprocess material while the mesh shader handles the color variation and color bands.'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Shader breakdown' },
      { type: 'vimeo', src: 'https://vimeo.com/1253842961?share=copy&fl=sv&fe=ci', caption: 'Shader' },
      // { type: 'video', src: 'assets/videos/dissolve-demo.mp4', poster: 'assets/system-shader.svg', caption: 'Local clip' },
      {
        type: 'blueprint',
        caption: 'Material graph — noise-driven dissolve with ember edge emission & fresnel spectral rim. Drag to pan, Ctrl + scroll to zoom.',
        graph: {
          title: 'M_EmberDissolve · Material Graph',
          width: 1400,
          height: 850,
          nodes: [
            {
              id: 'root', kind: 'material', title: 'Material Output', x: 1180, y: 180,
              inputs: [
                { id: 'basecolor', name: 'Base Color', type: 'vector' },
                { id: 'opacity', name: 'Opacity', type: 'float' }
              ],
              outputs: []
            },
            {
              id: 'multiply', kind: 'pure', title: 'Multiply', x: 620, y: 230,
              inputs: [
                { id: 'a', name: 'A', type: 'vector' },
                { id: 'b', name: 'B', type: 'float' }
              ],
              outputs: [
                { id: 'result', name: 'Result', type: 'vector' }
              ]
            },
            {
              id: 'basecolor', kind: 'pure', title: 'Base Color (Constant3Vector)', x: 290, y: 140,
              inputs: [],
              outputs: [
                { id: 'rgb', name: 'RGB', type: 'vector' }
              ]
            },
            {
              id: 'fresnel', kind: 'pure', title: 'Fresnel', x: 300, y: 330,
              inputs: [],
              outputs: [
                { id: 'output', name: 'Fresnel', type: 'float' }
              ]
            },
            {
              id: 'opacityparam', kind: 'pure', title: 'Opacity (ScalarParameter)', x: 320, y: 560,
              inputs: [],
              outputs: [
                { id: 'value', name: 'Value', type: 'float' }
              ]
            },
            {
              id: 'knot', kind: 'pure', title: 'Reroute', x: 500, y: 390,
              inputs: [
                { id: 'input', name: 'Input', type: 'float' }
              ],
              outputs: [
                { id: 'output', name: 'Output', type: 'float' }
              ]
            }
          ],
          wires: [
            { from: 'multiply.result', to: 'root.basecolor' },
            { from: 'basecolor.rgb', to: 'multiply.a' },
            { from: 'fresnel.output', to: 'multiply.b' },
            { from: 'opacityparam.value', to: 'root.opacity' }
          ],
          comments: [
            { title: 'Cel Shading\nBase colour × Fresnel, opacity from a scalar parameter', x: 200, y: 40, w: 980, h: 720 }
          ]
        }
      },
      { type: 'image', src: 'assets/Works/ToonShaderThumbnail.png', caption: 'Postproscess Shader and Material shahder for meshs working together' },
      { type: 'image', src: 'assets/Works/ToonShaderExample01.png', caption: 'Thickness variation for mesh outline' }
    ],
    links: []
  }
];
