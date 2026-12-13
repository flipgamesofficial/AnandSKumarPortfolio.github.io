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

   MEDIA TYPES (mix YouTube + Vimeo + local video + custom blueprint + code + image)
     { type: 'youtube',   src: 'https://www.youtube.com/watch?v=VIDEO_ID', caption: '...' }
     { type: 'vimeo',     src: 'https://vimeo.com/123456789',              caption: '...' }
     { type: 'video',     src: 'assets/videos/clip.mp4', poster: 'assets/thumb.png', caption: '...' }
     { type: 'blueprint', graph: { title, nodes, wires },                  caption: '...' }
     { type: 'code',      src: 'assets/code/PlayerController.cs', language: 'csharp', caption: '...' }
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

   CODE FILES (file-backed mini IDE - no pasted code)
     Point at the real script in the project instead of pasting its contents:

       { type: 'code', src: 'assets/code/PlayerController.cs',
         language: 'csharp', title: 'PlayerController.cs',
         caption: 'The actual movement script behind this system.' }

     • `src` is any relative path in the project (or an https URL that allows
       cross-origin requests). Copy the script into the project first (for
       example assets/code/PlayerController.cs). The file is fetched only when
       the entry is expanded, then shown in a fixed-height window with line
       numbers, syntax colouring, horizontal + vertical scrollbars and a Copy
       button.
     • `language` is optional - it is inferred from the file extension.
       Supported: csharp, cpp, hlsl/shader, glsl, javascript, typescript,
       python, gdscript, json, lua, java, css, html, xml, yaml, markdown, text.
     • `title` is optional and sets the tab name; otherwise the file name is used.
     • Serve the site over HTTP (localhost or GitHub Pages) so the browser is
       allowed to fetch the file. Opening index.html via file:// will show an
       error in the code window.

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
    id: 'Alien Isolation Inspired Dual AI System',
    category: 'mechanics',
    title: 'Alien Isolation Inspired Dual AI System',
    engine: 'Unreal Engine 5',
    year: '2026',
    thumb: 'assets/Works/AI_Thumb.jpg',
    summary: 'Alien Isolation Inspired Dual AI System i made for my first person Horror game.',
    tags: ['Blueprint', 'State Tree'],
    details: [
      'The system is comprised of 2 AI entities head and body with there own perseption and AI controllers using Unreal Engine State Tree.',
      'Both of the AIs are controlled/gently nudeged by a Directer blueprint who has the live data of the player',
      'Both the AI communicate using the Gameplay Message Sub-System. which is used to talk to both state tree and blueprints without Hard reference and dependencies',
      'The AI has the capability to search a hiding spot if the player uses that space frequently which is stored in the Head AI and take actions accordingly'
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'vimeo', src: 'https://vimeo.com/1254124878?share=copy&fl=sv&fe=ci', caption: 'Alien isolation Inspired Dual AI System' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      //{ type: 'image', src: 'assets/blueprint-mechanic.svg', caption: 'Static graph screenshot' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'Inventory Inspect System',
    category: 'mechanics',
    title: 'Inventory Inspect System',
    engine: 'Unreal Engine 5',
    year: '2026',
    thumb: 'assets/Works/InventoryThumbnail.jpg',
    summary: 'Inventory Inspect System with object inspection and note placement build in',
    tags: ['Widget Blueprint'],
    details: [
      'Inventory Inspect System with object inspection and note placement build in. Build using widget blueprint and actor blueprint',
      'During gameplay player can inspect around the object by zoom and rotate and can also read note if present'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'HUD walkthrough' },
      { type: 'vimeo', src: 'https://vimeo.com/1254126767?share=copy&fl=sv&fe=ci', caption: 'Inventory Inspect' },
      // { type: 'video', src: 'assets/videos/hud-demo.mp4', poster: 'assets/system-ui.svg', caption: 'Local clip' },
      // { type: 'blueprint', graph: { /* copy the full nodes + wires graph from the Mechanics entry */ }, caption: 'Widget Blueprint graph' },
      // { type: 'image', src: 'assets/wblueprint-ui.svg', caption: 'Widget Blueprint — hierarchy, designer preview and bindings.' }
      //{ type: 'code',      src: 'assets/code/PlayerController.cs', language: 'csharp', caption: '...' }

    ],
    links: []
  },

  {
    id: 'Squishy - Click to Jump',
    category: 'mechanics',
    title: 'Squishy - Click to Jump',
    engine: 'Unity C#',
    year: '2026',
    thumb: 'assets/Works/Clicking MechanicThumb.jpg',
    summary: 'Click and Jump mechanic made for my game using unity C#',
    tags: ['Unity C#'],
    details: [
      'The system made in Unity C# takes the mouse position for direction and mouse hold duration for power',
      'It jump using the rigidbody2d Component'
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'vimeo', src: 'https://vimeo.com/1254566786?share=copy&fl=sv&fe=ci', caption: 'Clicking Mechanic' },
      { type: 'code', src: 'assets/Scripts/Player.cs', language: 'csharp', title: 'Player.cs', caption: 'The actual Unity C# script behind the click + hold jump mechanic.' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      //{ type: 'image', src: 'assets/blueprint-mechanic.svg', caption: 'Static graph screenshot' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'Squishy - Background generation',
    category: 'mechanics',
    title: 'Squishy - Background generation',
    engine: 'Unity C#',
    year: '2026',
    thumb: 'assets/Works/SquishyBackgroundGenerationThumb.jpg',
    summary: 'Background generation for my endless casual game',
    tags: ['Unity C#'],
    details: [
      'The system made in Unity C# it takes prebuild levels and spawn that according the player height.',
      'The levels are divided into 3 types easy, medium and hard.',
      'The level genration is triggered when the player gets inside a box collider that will spawn sets above and disables all the sets that player has passed and turn it one when the the player gets back there. '
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'vimeo', src: 'https://vimeo.com/1254569072?fl=tl&fe=ec', caption: 'Background generation' },
      { type: 'code', src: 'assets/Scripts/BG_Spawn.cs', language: 'csharp', title: 'Background Generation', caption: 'The actual Unity C# script behind the Background Generation' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      //{ type: 'image', src: 'assets/blueprint-mechanic.svg', caption: 'Static graph screenshot' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'RoadBlock - Unity ai agent',
    category: 'mechanics',
    title: 'RoadBlock - Unity ai agent',
    engine: 'Unity C#',
    year: '2026',
    thumb: 'assets/Works/RoadBlockGameplay.jpg',
    summary: 'The dog follows the path to its goal if the path is broken it jump and need to restart',
    tags: ['Unity C#'],
    details: [
      'The system made in Unity C# it takes use of unity ai agent and use it to control the dog it walks through the blocks which will upadte when the block is moved',
      ''
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'vimeo', src: 'https://vimeo.com/1254635053?share=copy&fl=sv&fe=ci', caption: 'AI agent' },
      { type: 'code', src: 'assets/Scripts/AIAgent.cs', language: 'csharp', caption: 'AI Agent' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      //{ type: 'image', src: 'assets/blueprint-mechanic.svg', caption: 'Static graph screenshot' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'Pan movement using touch interaction',
    category: 'mechanics',
    title: 'Pan movement using touch interaction',
    engine: 'Unity C#',
    year: '2026',
    thumb: 'assets/Works/PanTossThumb.jpg',
    summary: 'The pan move using the touch input from the player and interacts with the softbody object using Obi soft body physics system',
    tags: ['Unity C#'],
    details: [
      'The system made in Unity C# it takes touch information and translate that to an empty controlling the pan.',
      'The movemnt in x controlls the pan movement in x axis and movement in y controlls the rotation in X',
      'The object uses Obi soft body system'
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'vimeo', src: 'https://vimeo.com/1254755115?share=copy&fl=sv&fe=ci', caption: 'Pan toss movement' },
      { type: 'code', src: 'assets/Scripts/Pan_Movement.cs', language: 'csharp', caption: 'Pan movemnt script' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
      { type: 'image', src: 'assets/Works/PanTossThumb.jpg', caption: 'pan tossing gameplay' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'VehicleMaker',
    category: 'mechanics',
    title: 'Custom Vehicle Maker',
    engine: 'Unity C#',
    year: '2026',
    thumb: 'assets/Works/CustomVehicleMaker.jpg',
    summary: 'Custom Vehicle Maker where the vehcile can be made by simply placing the objects in the grid',
    tags: ['Unity C#'],
    details: [
      'The system made in Unity C# it can make Custom Vehicle where the vehcile can be made by simply placing the objects in the grid',
      'The Arm and wheel of the vehicle is made using IK chain rig'
    ],
    media: [
      // ---- You can mix any of these in the same entry ----
      //{ type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Lantern loop gameplay capture' },
      { type: 'image', src: 'assets/Works/CustomVehicleMaker.jpg', caption: 'Custom Vehicle Maker UI' },
      { type: 'vimeo', src: 'https://vimeo.com/1254940859?fl=tl&fe=ec', caption: 'VehicleMaker' },
      { type: 'code', src: 'assets/Scripts/VehicleMaker/Spawn_Rover.cs', language: 'csharp', caption: 'Rover Spawning script' },
      { type: 'code', src: 'assets/Scripts/VehicleMaker/Component_Slots.cs', language: 'csharp', caption: 'Component slot script' },
      { type: 'code', src: 'assets/Scripts/VehicleMaker/Component_ID.cs', language: 'csharp', caption: 'Component ID script' },
      //{ type: 'video', src: 'assets/videos/lantern-loop.mp4', poster: 'assets/system-mechanic.svg', caption: 'Local MP4 / WebM clip' },
    ],
    links: [
      // { label: 'READ THE BREAKDOWN', url: 'https://example.com/case-study' }
    ]
  },

  {
    id: 'Inventory Wheel',
    category: 'ui',
    title: 'Inventory Wheel',
    engine: 'Unreal Engine 5',
    year: '2026',
    thumb: 'assets/Works/UIThumbnail.jpg',
    summary: 'Inventory Wheel build for my first person horror game in UE5 using Widget blueprint',
    tags: ['Widget Blueprint'],
    details: [
      'Inventory Wheel which shows only 3 objects at a time for gameplay, which wil upadte according to current objects in hand and auto sort'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'HUD walkthrough' },
      { type: 'vimeo', src: 'https://vimeo.com/1254200340?share=copy&fl=sv&fe=ci', caption: 'Inventory Wheel' },
      // { type: 'video', src: 'assets/videos/hud-demo.mp4', poster: 'assets/system-ui.svg', caption: 'Local clip' },
      // { type: 'blueprint', graph: { /* copy the full nodes + wires graph from the Mechanics entry */ }, caption: 'Widget Blueprint graph' },
      // { type: 'image', src: 'assets/wblueprint-ui.svg', caption: 'Widget Blueprint — hierarchy, designer preview and bindings.' }
    ],
    links: []
  },

  {
    id: 'Shop UI unity',
    category: 'ui',
    title: 'Shop UI unity',
    engine: 'Unity',
    year: '2026',
    thumb: 'assets/Works/RoadBlockUIThumb.jpg',
    summary: 'Shop UI with purchase functionality with unique price for each objects',
    tags: ['Unity C#'],
    details: [
      'Shop UI with purchase functionality with unique price for each objects.',
      'Each object data stored in scriptable objects with there data like price, if it has been purchased or not, equipped or not, and thumbnail',
      'Each new upgrades needs just be plced under the shop UI script and it will place it based on it category and order'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'HUD walkthrough' },
      { type: 'vimeo', src: 'https://vimeo.com/1254626185?fl=ip&fe=ec', caption: 'Shop UI' },
      // { type: 'video', src: 'assets/videos/hud-demo.mp4', poster: 'assets/system-ui.svg', caption: 'Local clip' },
      { type: 'code', src: 'assets/Scripts/Shop_UI.cs', language: 'csharp', caption: 'Script for Shop UI' },
      // { type: 'blueprint', graph: { /* copy the full nodes + wires graph from the Mechanics entry */ }, caption: 'Widget Blueprint graph' },
      // { type: 'image', src: 'assets/wblueprint-ui.svg', caption: 'Widget Blueprint — hierarchy, designer preview and bindings.' },
    ],
    links: []
  },

  {
    id: 'Looping UI unity',
    category: 'ui',
    title: 'Looping UI unity',
    engine: 'Unity',
    year: '2026',
    thumb: 'assets/Works/LoopinUI.jpg',
    summary: 'LoopinUI UI with purchase functionality with unique price for each objects',
    tags: ['Unity C#'],
    details: [
      'Shop UI with purchase functionality with unique price for each objects.',
      'Cookie clicker functionality and looping background'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'HUD walkthrough' },
      { type: 'vimeo', src: 'https://vimeo.com/1254940860?fl=ip&fe=ec', caption: 'Shop UI' },
      // { type: 'video', src: 'assets/videos/hud-demo.mp4', poster: 'assets/system-ui.svg', caption: 'Local clip' },
      { type: 'code', src: 'assets/Scripts/Clicker/Tea_Gen.cs', language: 'csharp', caption: 'IceCream Generater' },
      { type: 'code', src: 'assets/Scripts/Clicker/Object_Price.cs', language: 'csharp', caption: 'IceCream price' },
      { type: 'code', src: 'assets/Scripts/Clicker/BG.cs', language: 'csharp', caption: 'Background' },
      { type: 'code', src: 'assets/Scripts/Clicker/Tea.cs', language: 'csharp', caption: 'IceCream' },
      // { type: 'blueprint', graph: { /* copy the full nodes + wires graph from the Mechanics entry */ }, caption: 'Widget Blueprint graph' },
      // { type: 'image', src: 'assets/wblueprint-ui.svg', caption: 'Widget Blueprint — hierarchy, designer preview and bindings.' },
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
      // { type: 'code', src: 'assets/code/CelOutline.hlsl', language: 'hlsl', title: 'CelOutline.hlsl', caption: 'The HLSL outline pass used by this shader.' },
      // { type: 'video', src: 'assets/videos/dissolve-demo.mp4', poster: 'assets/system-shader.svg', caption: 'Local clip' },
      { type: 'image', src: 'assets/Works/ToonShaderThumbnail.png', caption: 'Postproscess Shader and Material shahder for meshs working together' },
      { type: 'image', src: 'assets/Works/ToonShaderExample01.png', caption: 'Thickness variation for mesh outline' },
      {
      "type": "blueprint",
      "caption": "MF_Cel · Material function for mesh material.",
      "graph": {
        "title": "MPP_Cel · Material Graph",
        "width": 5383,
        "height": 2312,
        "nodes": [
          {
            "id": "n0",
            "kind": "function",
            "title": "Function Output",
            "x": 5164,
            "y": 924,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n1",
            "kind": "function",
            "title": "Function Input",
            "x": 86,
            "y": 1076,
            "inputs": [
              {
                "id": "preview",
                "name": "Preview",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n2",
            "kind": "function",
            "title": "Function Input",
            "x": 86,
            "y": 1268,
            "inputs": [
              {
                "id": "preview",
                "name": "Preview",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n3",
            "kind": "math",
            "title": "Multiply",
            "x": 395,
            "y": 1076,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n4",
            "kind": "parameter",
            "title": "Vector Parameter: Fake sun position",
            "x": 898,
            "y": 125,
            "inputs": [],
            "outputs": [
              {
                "id": "rgb",
                "name": "RGB",
                "type": "vector"
              },
              {
                "id": "r",
                "name": "R",
                "type": "float"
              },
              {
                "id": "g",
                "name": "G",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              },
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "rgba",
                "name": "RGBA",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n5",
            "kind": "parameter",
            "title": "Static Switch Parameter: FakeSun?",
            "x": 1210,
            "y": 125,
            "inputs": [
              {
                "id": "true",
                "name": "True",
                "type": "vector"
              },
              {
                "id": "false",
                "name": "False",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "boolean"
              }
            ]
          },
          {
            "id": "n6",
            "kind": "function",
            "title": "Sky Atmosphere Light Direction",
            "x": 1123,
            "y": 269,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n7",
            "kind": "function",
            "title": "Normalize",
            "x": 1426,
            "y": 141,
            "inputs": [
              {
                "id": "vectorinput",
                "name": "VectorInput",
                "type": "boolean"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n8",
            "kind": "math",
            "title": "Dot Product",
            "x": 1756,
            "y": 140,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n9",
            "kind": "function",
            "title": "Vertex Normal WS",
            "x": 1426,
            "y": 221,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n10",
            "kind": "flow",
            "title": "Named Reroute: Band Mask",
            "x": 2252,
            "y": 140,
            "color": "#008c6f",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n11",
            "kind": "parameter",
            "title": "Scalar Parameter: Middle Saturation",
            "x": 1276,
            "y": 764,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n12",
            "kind": "math",
            "title": "Multiply",
            "x": 1355,
            "y": 652,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n13",
            "kind": "function",
            "title": "Desaturation",
            "x": 1516,
            "y": 652,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              },
              {
                "id": "fraction",
                "name": "Fraction",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n14",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 2054,
            "y": 655,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n15",
            "kind": "parameter",
            "title": "Scalar Parameter: BandMiddle",
            "x": 1046,
            "y": 669,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n16",
            "kind": "math",
            "title": "Multiply",
            "x": 1355,
            "y": 863,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n17",
            "kind": "parameter",
            "title": "Scalar Parameter: BandLight",
            "x": 1046,
            "y": 877,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n18",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 2198,
            "y": 815,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "material"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n19",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 2326,
            "y": 943,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n20",
            "kind": "math",
            "title": "Multiply",
            "x": 1478,
            "y": 971,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n21",
            "kind": "parameter",
            "title": "Scalar Parameter: SpecularHIghlight",
            "x": 1046,
            "y": 985,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n22",
            "kind": "parameter",
            "title": "Scalar Parameter: SpecularHIghlightStart",
            "x": 892,
            "y": 1464,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n23",
            "kind": "parameter",
            "title": "Scalar Parameter: BandMiddleStart",
            "x": 892,
            "y": 1229,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n24",
            "kind": "parameter",
            "title": "Scalar Parameter: BandLightStart",
            "x": 892,
            "y": 1346,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n25",
            "kind": "math",
            "title": "Add",
            "x": 1308,
            "y": 1214,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n26",
            "kind": "math",
            "title": "Add",
            "x": 1308,
            "y": 1331,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n27",
            "kind": "math",
            "title": "Add",
            "x": 1308,
            "y": 1449,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n28",
            "kind": "math",
            "title": "Multiply",
            "x": 1532,
            "y": 1184,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n29",
            "kind": "math",
            "title": "Multiply",
            "x": 1532,
            "y": 1301,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n30",
            "kind": "math",
            "title": "Multiply",
            "x": 1532,
            "y": 1419,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n31",
            "kind": "parameter",
            "title": "Scalar Parameter: ShadowContrast",
            "x": 1046,
            "y": 1108,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n32",
            "kind": "math",
            "title": "Saturate",
            "x": 1676,
            "y": 1184,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n33",
            "kind": "math",
            "title": "Saturate",
            "x": 1676,
            "y": 1301,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n34",
            "kind": "math",
            "title": "Saturate",
            "x": 1676,
            "y": 1419,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n35",
            "kind": "parameter",
            "title": "Vector Parameter: NightTint",
            "x": 892,
            "y": 1669,
            "inputs": [],
            "outputs": [
              {
                "id": "rgb",
                "name": "RGB",
                "type": "vector"
              },
              {
                "id": "r",
                "name": "R",
                "type": "float"
              },
              {
                "id": "g",
                "name": "G",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              },
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "rgba",
                "name": "RGBA",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n36",
            "kind": "math",
            "title": "Multiply",
            "x": 1272,
            "y": 1655,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n37",
            "kind": "function",
            "title": "Desaturation",
            "x": 1496,
            "y": 1655,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "vector"
              },
              {
                "id": "fraction",
                "name": "Fraction",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n38",
            "kind": "parameter",
            "title": "Scalar Parameter: Shadow Saturation",
            "x": 1272,
            "y": 1765,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n39",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 2632,
            "y": 1655,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "material"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n40",
            "kind": "function",
            "title": "Sky Atmosphere Light Direction",
            "x": 1672,
            "y": 1719,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n41",
            "kind": "math",
            "title": "Component Mask",
            "x": 1960,
            "y": 1719,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n42",
            "kind": "math",
            "title": "Multiply",
            "x": 2168,
            "y": 1719,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "vector"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n43",
            "kind": "get",
            "title": "Constant",
            "x": 1960,
            "y": 1815,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n44",
            "kind": "math",
            "title": "Saturate",
            "x": 2328,
            "y": 1719,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n45",
            "kind": "function",
            "title": "Pixel Normal WS",
            "x": 894,
            "y": 1993,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n46",
            "kind": "function",
            "title": "Vertex Normal WS",
            "x": 894,
            "y": 2105,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n47",
            "kind": "parameter",
            "title": "Scalar Parameter: RimBias",
            "x": 1294,
            "y": 2153,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n48",
            "kind": "parameter",
            "title": "Scalar Parameter: RimContrast",
            "x": 1598,
            "y": 2153,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n49",
            "kind": "math",
            "title": "Dot Product",
            "x": 1470,
            "y": 2009,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "boolean"
              },
              {
                "id": "b",
                "name": "B",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n50",
            "kind": "function",
            "title": "Camera Vector WS",
            "x": 1294,
            "y": 2057,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n51",
            "kind": "parameter",
            "title": "Static Switch Parameter: UseNormal",
            "x": 1102,
            "y": 1993,
            "inputs": [
              {
                "id": "true",
                "name": "True",
                "type": "vector"
              },
              {
                "id": "false",
                "name": "False",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "boolean"
              }
            ]
          },
          {
            "id": "n52",
            "kind": "math",
            "title": "Multiply",
            "x": 1630,
            "y": 2009,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "float"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n53",
            "kind": "math",
            "title": "Power",
            "x": 1822,
            "y": 2009,
            "inputs": [
              {
                "id": "base",
                "name": "Base",
                "type": "float"
              },
              {
                "id": "exp",
                "name": "Exp",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n54",
            "kind": "math",
            "title": "Saturate",
            "x": 1982,
            "y": 2009,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n55",
            "kind": "flow",
            "title": "Named Reroute: RimMask",
            "x": 2142,
            "y": 2009,
            "color": "#678c00",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n56",
            "kind": "flow",
            "title": "Reroute: RimMask",
            "x": 3355,
            "y": 1077,
            "color": "#678c00",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n57",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 3707,
            "y": 953,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "material"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n58",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 3543,
            "y": 1017,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "vector"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n59",
            "kind": "get",
            "title": "Constant 3 Vector",
            "x": 2987,
            "y": 1047,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              },
              {
                "id": "output2",
                "name": "Output2",
                "type": "float"
              },
              {
                "id": "output3",
                "name": "Output3",
                "type": "float"
              },
              {
                "id": "output4",
                "name": "Output4",
                "type": "float"
              }
            ]
          },
          {
            "id": "n60",
            "kind": "math",
            "title": "Multiply",
            "x": 3227,
            "y": 1047,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "vector"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n61",
            "kind": "parameter",
            "title": "Scalar Parameter: RimIntensity",
            "x": 2987,
            "y": 1241,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n62",
            "kind": "flow",
            "title": "Reroute: Band Mask",
            "x": 3355,
            "y": 1145,
            "color": "#008c6f",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n63",
            "kind": "math",
            "title": "Sky Atmosphere Light Illuminance On Ground",
            "x": 3884,
            "y": 1020,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n64",
            "kind": "math",
            "title": "Clamp",
            "x": 4252,
            "y": 1020,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              },
              {
                "id": "min",
                "name": "Min",
                "type": "material"
              },
              {
                "id": "max",
                "name": "Max",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n65",
            "kind": "math",
            "title": "Multiply",
            "x": 4412,
            "y": 990,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n66",
            "kind": "function",
            "title": "Linear Interpolate",
            "x": 4668,
            "y": 953,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              },
              {
                "id": "alpha",
                "name": "Alpha",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n67",
            "kind": "parameter",
            "title": "Scalar Parameter: SkyInfluvence",
            "x": 4412,
            "y": 1100,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n68",
            "kind": "math",
            "title": "Multiply",
            "x": 4965,
            "y": 953,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n69",
            "kind": "function",
            "title": "View Property",
            "x": 4805,
            "y": 1003,
            "inputs": [],
            "outputs": [
              {
                "id": "property",
                "name": "Property",
                "type": "material"
              },
              {
                "id": "invproperty",
                "name": "InvProperty",
                "type": "material"
              }
            ]
          },
          {
            "id": "n70",
            "kind": "math",
            "title": "Saturate",
            "x": 3537,
            "y": 1145,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n71",
            "kind": "flow",
            "title": "Named Reroute: ColorInput",
            "x": 534,
            "y": 1076,
            "color": "#5a008c",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n72",
            "kind": "flow",
            "title": "Reroute: ColorInput",
            "x": 892,
            "y": 655,
            "color": "#5a008c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n73",
            "kind": "flow",
            "title": "Reroute: ColorInput",
            "x": 892,
            "y": 863,
            "color": "#5a008c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n74",
            "kind": "flow",
            "title": "Reroute: ColorInput",
            "x": 1980,
            "y": 844,
            "color": "#5a008c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n75",
            "kind": "flow",
            "title": "Reroute: ColorInput",
            "x": 892,
            "y": 972,
            "color": "#5a008c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n76",
            "kind": "flow",
            "title": "Reroute: ColorInput",
            "x": 1112,
            "y": 1655,
            "color": "#5a008c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n77",
            "kind": "flow",
            "title": "Reroute: Band Mask",
            "x": 1100,
            "y": 1214,
            "color": "#008c6f",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n78",
            "kind": "flow",
            "title": "Reroute: Band Mask",
            "x": 1100,
            "y": 1331,
            "color": "#008c6f",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n79",
            "kind": "flow",
            "title": "Named Reroute: LightBands",
            "x": 2476,
            "y": 943,
            "color": "#003a8c",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n80",
            "kind": "flow",
            "title": "Reroute: LightBands",
            "x": 2460,
            "y": 1684,
            "color": "#003a8c",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n81",
            "kind": "flow",
            "title": "Named Reroute: LightingFinal",
            "x": 2764,
            "y": 1655,
            "color": "#678c00",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n82",
            "kind": "flow",
            "title": "Reroute: LightingFinal",
            "x": 3355,
            "y": 1017,
            "color": "#678c00",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n83",
            "kind": "flow",
            "title": "Reroute: LightingFinal",
            "x": 3515,
            "y": 953,
            "color": "#678c00",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n84",
            "kind": "function",
            "title": "Noise",
            "x": 1692,
            "y": 252,
            "inputs": [
              {
                "id": "world_position",
                "name": "World Position",
                "type": "vector"
              },
              {
                "id": "filterwidth",
                "name": "FilterWidth",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n85",
            "kind": "math",
            "title": "Multiply",
            "x": 2012,
            "y": 268,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "vector"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n86",
            "kind": "math",
            "title": "Add",
            "x": 2156,
            "y": 140,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "material"
              },
              {
                "id": "b",
                "name": "B",
                "type": "vector"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n87",
            "kind": "flow",
            "title": "Named Reroute: HighlightMask",
            "x": 1852,
            "y": 140,
            "color": "#8c1a00",
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n88",
            "kind": "flow",
            "title": "Reroute: HighlightMask",
            "x": 1106,
            "y": 1449,
            "color": "#8c1a00",
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          },
          {
            "id": "n89",
            "kind": "function",
            "title": "World Position",
            "x": 1420,
            "y": 319,
            "inputs": [],
            "outputs": [
              {
                "id": "xyz",
                "name": "XYZ",
                "type": "vector"
              },
              {
                "id": "xy",
                "name": "XY",
                "type": "vector"
              },
              {
                "id": "z",
                "name": "Z",
                "type": "float"
              }
            ]
          },
          {
            "id": "n90",
            "kind": "math",
            "title": "Multiply",
            "x": 1692,
            "y": 364,
            "inputs": [
              {
                "id": "a",
                "name": "A",
                "type": "vector"
              },
              {
                "id": "b",
                "name": "B",
                "type": "float"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "vector"
              }
            ]
          },
          {
            "id": "n91",
            "kind": "parameter",
            "title": "Scalar Parameter: NoiseScale",
            "x": 1444,
            "y": 476,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n92",
            "kind": "parameter",
            "title": "Scalar Parameter: NoiseIntensity",
            "x": 2012,
            "y": 364,
            "inputs": [],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "float"
              }
            ]
          },
          {
            "id": "n93",
            "kind": "function",
            "title": "Color Ramp",
            "x": 2012,
            "y": 140,
            "inputs": [
              {
                "id": "input",
                "name": "Input",
                "type": "material"
              }
            ],
            "outputs": [
              {
                "id": "output",
                "name": "",
                "type": "material"
              }
            ]
          }
        ],
        "wires": [
          {
            "from": "n68.output",
            "to": "n0.input"
          },
          {
            "from": "n1.output",
            "to": "n3.a"
          },
          {
            "from": "n2.output",
            "to": "n3.b"
          },
          {
            "from": "n4.rgb",
            "to": "n5.true"
          },
          {
            "from": "n6.output",
            "to": "n5.false"
          },
          {
            "from": "n5.output",
            "to": "n7.vectorinput"
          },
          {
            "from": "n7.output",
            "to": "n8.a"
          },
          {
            "from": "n9.output",
            "to": "n8.b"
          },
          {
            "from": "n86.output",
            "to": "n10.input"
          },
          {
            "from": "n72.output",
            "to": "n12.a"
          },
          {
            "from": "n15.output",
            "to": "n12.b"
          },
          {
            "from": "n12.output",
            "to": "n13.input"
          },
          {
            "from": "n11.output",
            "to": "n13.fraction"
          },
          {
            "from": "n13.output",
            "to": "n14.a"
          },
          {
            "from": "n16.output",
            "to": "n14.b"
          },
          {
            "from": "n32.output",
            "to": "n14.alpha"
          },
          {
            "from": "n73.output",
            "to": "n16.a"
          },
          {
            "from": "n17.output",
            "to": "n16.b"
          },
          {
            "from": "n14.output",
            "to": "n18.a"
          },
          {
            "from": "n74.output",
            "to": "n18.b"
          },
          {
            "from": "n33.output",
            "to": "n18.alpha"
          },
          {
            "from": "n18.output",
            "to": "n19.a"
          },
          {
            "from": "n20.output",
            "to": "n19.b"
          },
          {
            "from": "n34.output",
            "to": "n19.alpha"
          },
          {
            "from": "n75.output",
            "to": "n20.a"
          },
          {
            "from": "n21.output",
            "to": "n20.b"
          },
          {
            "from": "n77.output",
            "to": "n25.a"
          },
          {
            "from": "n23.output",
            "to": "n25.b"
          },
          {
            "from": "n78.output",
            "to": "n26.a"
          },
          {
            "from": "n24.output",
            "to": "n26.b"
          },
          {
            "from": "n88.output",
            "to": "n27.a"
          },
          {
            "from": "n22.output",
            "to": "n27.b"
          },
          {
            "from": "n31.output",
            "to": "n28.a"
          },
          {
            "from": "n25.output",
            "to": "n28.b"
          },
          {
            "from": "n31.output",
            "to": "n29.a"
          },
          {
            "from": "n26.output",
            "to": "n29.b"
          },
          {
            "from": "n31.output",
            "to": "n30.a"
          },
          {
            "from": "n27.output",
            "to": "n30.b"
          },
          {
            "from": "n28.output",
            "to": "n32.input"
          },
          {
            "from": "n29.output",
            "to": "n33.input"
          },
          {
            "from": "n30.output",
            "to": "n34.input"
          },
          {
            "from": "n76.output",
            "to": "n36.a"
          },
          {
            "from": "n35.rgb",
            "to": "n36.b"
          },
          {
            "from": "n36.output",
            "to": "n37.input"
          },
          {
            "from": "n38.output",
            "to": "n37.fraction"
          },
          {
            "from": "n37.output",
            "to": "n39.a"
          },
          {
            "from": "n80.output",
            "to": "n39.b"
          },
          {
            "from": "n44.output",
            "to": "n39.alpha"
          },
          {
            "from": "n40.output",
            "to": "n41.input"
          },
          {
            "from": "n41.output",
            "to": "n42.a"
          },
          {
            "from": "n43.output",
            "to": "n42.b"
          },
          {
            "from": "n42.output",
            "to": "n44.input"
          },
          {
            "from": "n51.output",
            "to": "n49.a"
          },
          {
            "from": "n50.output",
            "to": "n49.b"
          },
          {
            "from": "n45.output",
            "to": "n51.true"
          },
          {
            "from": "n46.output",
            "to": "n51.false"
          },
          {
            "from": "n49.output",
            "to": "n52.a"
          },
          {
            "from": "n47.output",
            "to": "n52.b"
          },
          {
            "from": "n52.output",
            "to": "n53.base"
          },
          {
            "from": "n48.output",
            "to": "n53.exp"
          },
          {
            "from": "n53.output",
            "to": "n54.input"
          },
          {
            "from": "n54.output",
            "to": "n55.input"
          },
          {
            "from": "n83.output",
            "to": "n57.a"
          },
          {
            "from": "n58.output",
            "to": "n57.b"
          },
          {
            "from": "n70.output",
            "to": "n57.alpha"
          },
          {
            "from": "n82.output",
            "to": "n58.a"
          },
          {
            "from": "n60.output",
            "to": "n58.b"
          },
          {
            "from": "n56.output",
            "to": "n58.alpha"
          },
          {
            "from": "n59.output",
            "to": "n60.a"
          },
          {
            "from": "n61.output",
            "to": "n60.b"
          },
          {
            "from": "n63.output",
            "to": "n64.input"
          },
          {
            "from": "n57.output",
            "to": "n65.a"
          },
          {
            "from": "n64.output",
            "to": "n65.b"
          },
          {
            "from": "n57.output",
            "to": "n66.a"
          },
          {
            "from": "n65.output",
            "to": "n66.b"
          },
          {
            "from": "n67.output",
            "to": "n66.alpha"
          },
          {
            "from": "n66.output",
            "to": "n68.a"
          },
          {
            "from": "n69.invproperty",
            "to": "n68.b"
          },
          {
            "from": "n62.output",
            "to": "n70.input"
          },
          {
            "from": "n3.output",
            "to": "n71.input"
          },
          {
            "from": "n19.output",
            "to": "n79.input"
          },
          {
            "from": "n39.output",
            "to": "n81.input"
          },
          {
            "from": "n90.output",
            "to": "n84.world_position"
          },
          {
            "from": "n84.output",
            "to": "n85.a"
          },
          {
            "from": "n92.output",
            "to": "n85.b"
          },
          {
            "from": "n93.output",
            "to": "n86.a"
          },
          {
            "from": "n85.output",
            "to": "n86.b"
          },
          {
            "from": "n8.output",
            "to": "n87.input"
          },
          {
            "from": "n89.xyz",
            "to": "n90.a"
          },
          {
            "from": "n91.output",
            "to": "n90.b"
          },
          {
            "from": "n87.output",
            "to": "n93.input"
          }
        ],
        "comments": [
          {
            "title": "Band",
            "x": 892,
            "y": 60,
            "w": 1504,
            "h": 512
          },
          {
            "title": "LightBands",
            "x": 892,
            "y": 588,
            "w": 1728,
            "h": 992
          },
          {
            "title": "Night",
            "x": 892,
            "y": 1596,
            "w": 2032,
            "h": 320
          },
          {
            "title": "Rim",
            "x": 892,
            "y": 1932,
            "w": 1392,
            "h": 320
          },
          {
            "title": "RImLight",
            "x": 2972,
            "y": 908,
            "w": 864,
            "h": 432
          },
          {
            "title": "Exposure&LumenFix",
            "x": 4796,
            "y": 892,
            "w": 304,
            "h": 256
          },
          {
            "title": "Color Input",
            "x": 60,
            "y": 1004,
            "w": 640,
            "h": 464
          }
        ]
      }
      },
      {
        "type": "blueprint",
        "caption": "MPP_Cel · Material Graph — generated from an Unreal material graph export.",
        "graph": {
          "title": "MPP_Cel · Material Graph",
          "width": 6727,
          "height": 2696,
          "nodes": [
            {
              "id": "root",
              "kind": "material",
              "title": "Material Output",
              "x": 6508,
              "y": 227,
              "inputs": [
                {
                  "id": "emissive_color",
                  "name": "Emissive Color",
                  "type": "vector"
                }
              ],
              "outputs": []
            },
            {
              "id": "n0",
              "kind": "flow",
              "title": "If",
              "x": 6332,
              "y": 380,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                },
                {
                  "id": "a_b",
                  "name": "A > B",
                  "type": "material"
                },
                {
                  "id": "a_b_2",
                  "name": "A == B",
                  "type": "material"
                },
                {
                  "id": "a_b_3",
                  "name": "A < B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n1",
              "kind": "parameter",
              "title": "Scalar Parameter: OutlineSize",
              "x": 82,
              "y": 1234,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n2",
              "kind": "math",
              "title": "Multiply",
              "x": 290,
              "y": 1361,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n3",
              "kind": "math",
              "title": "Multiply",
              "x": 290,
              "y": 1530,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n4",
              "kind": "math",
              "title": "Multiply",
              "x": 290,
              "y": 1700,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n5",
              "kind": "math",
              "title": "Multiply",
              "x": 290,
              "y": 1873,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n6",
              "kind": "get",
              "title": "Constant 2 Vector",
              "x": 82,
              "y": 1391,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                },
                {
                  "id": "output2",
                  "name": "Output2",
                  "type": "float"
                },
                {
                  "id": "output3",
                  "name": "Output3",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n7",
              "kind": "get",
              "title": "Constant 2 Vector",
              "x": 82,
              "y": 1560,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                },
                {
                  "id": "output2",
                  "name": "Output2",
                  "type": "float"
                },
                {
                  "id": "output3",
                  "name": "Output3",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n8",
              "kind": "get",
              "title": "Constant 2 Vector",
              "x": 82,
              "y": 1730,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                },
                {
                  "id": "output2",
                  "name": "Output2",
                  "type": "float"
                },
                {
                  "id": "output3",
                  "name": "Output3",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n9",
              "kind": "get",
              "title": "Constant 2 Vector",
              "x": 82,
              "y": 1903,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                },
                {
                  "id": "output2",
                  "name": "Output2",
                  "type": "float"
                },
                {
                  "id": "output3",
                  "name": "Output3",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n10",
              "kind": "function",
              "title": "View Size",
              "x": 306,
              "y": 1234,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n11",
              "kind": "math",
              "title": "Divide",
              "x": 498,
              "y": 1362,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n12",
              "kind": "math",
              "title": "Divide",
              "x": 498,
              "y": 1532,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n13",
              "kind": "math",
              "title": "Divide",
              "x": 498,
              "y": 1702,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n14",
              "kind": "math",
              "title": "Divide",
              "x": 498,
              "y": 1875,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n15",
              "kind": "function",
              "title": "Screen Position",
              "x": 866,
              "y": 1234,
              "inputs": [],
              "outputs": [
                {
                  "id": "viewportuv",
                  "name": "ViewportUV",
                  "type": "vector"
                },
                {
                  "id": "pixelposition",
                  "name": "PixelPosition",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n16",
              "kind": "math",
              "title": "Add",
              "x": 1154,
              "y": 1332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "boolean"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n17",
              "kind": "math",
              "title": "Add",
              "x": 1154,
              "y": 1501,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "boolean"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n18",
              "kind": "math",
              "title": "Add",
              "x": 1154,
              "y": 1671,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "boolean"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n19",
              "kind": "math",
              "title": "Add",
              "x": 1154,
              "y": 1844,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "boolean"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n20",
              "kind": "function",
              "title": "Scene Texture",
              "x": 1362,
              "y": 1234,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n21",
              "kind": "math",
              "title": "Multiply",
              "x": 1666,
              "y": 1249,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n22",
              "kind": "math",
              "title": "Add",
              "x": 1874,
              "y": 1249,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n23",
              "kind": "function",
              "title": "Scene Texture",
              "x": 1362,
              "y": 1479,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n24",
              "kind": "math",
              "title": "Multiply",
              "x": 1666,
              "y": 1494,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n25",
              "kind": "math",
              "title": "Add",
              "x": 1874,
              "y": 1494,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n26",
              "kind": "function",
              "title": "Scene Texture",
              "x": 1362,
              "y": 1724,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n27",
              "kind": "math",
              "title": "Multiply",
              "x": 1666,
              "y": 1739,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n28",
              "kind": "math",
              "title": "Add",
              "x": 1874,
              "y": 1739,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n29",
              "kind": "function",
              "title": "Scene Texture",
              "x": 1362,
              "y": 1970,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n30",
              "kind": "math",
              "title": "Multiply",
              "x": 1666,
              "y": 1985,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n31",
              "kind": "math",
              "title": "Add",
              "x": 1874,
              "y": 1985,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n32",
              "kind": "math",
              "title": "Subtract",
              "x": 2066,
              "y": 1362,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n33",
              "kind": "math",
              "title": "Abs",
              "x": 2226,
              "y": 1362,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n34",
              "kind": "math",
              "title": "Subtract",
              "x": 2066,
              "y": 1858,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n35",
              "kind": "math",
              "title": "Abs",
              "x": 2226,
              "y": 1858,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n36",
              "kind": "math",
              "title": "Add",
              "x": 2402,
              "y": 1618,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n37",
              "kind": "macro",
              "title": "Function: SplitComponents",
              "x": 2530,
              "y": 1618,
              "inputs": [
                {
                  "id": "color_v3",
                  "name": "Color (V3)",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "rgb",
                  "name": "RGB",
                  "type": "material"
                },
                {
                  "id": "r",
                  "name": "R",
                  "type": "material"
                },
                {
                  "id": "g",
                  "name": "G",
                  "type": "material"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n38",
              "kind": "math",
              "title": "Max",
              "x": 2786,
              "y": 1648,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "material"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n39",
              "kind": "math",
              "title": "Max",
              "x": 2914,
              "y": 1678,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n40",
              "kind": "function",
              "title": "Smooth Step",
              "x": 3074,
              "y": 1618,
              "inputs": [
                {
                  "id": "min",
                  "name": "Min",
                  "type": "float"
                },
                {
                  "id": "max",
                  "name": "Max",
                  "type": "float"
                },
                {
                  "id": "value",
                  "name": "Value",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n41",
              "kind": "parameter",
              "title": "Scalar Parameter: Min",
              "x": 2786,
              "y": 1442,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n42",
              "kind": "parameter",
              "title": "Scalar Parameter: Max",
              "x": 2786,
              "y": 1538,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n43",
              "kind": "math",
              "title": "Max",
              "x": 3250,
              "y": 1618,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n44",
              "kind": "function",
              "title": "Scene Depth",
              "x": 1356,
              "y": 2156,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n45",
              "kind": "function",
              "title": "Scene Depth",
              "x": 1356,
              "y": 2278,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n46",
              "kind": "function",
              "title": "Scene Depth",
              "x": 1356,
              "y": 2400,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n47",
              "kind": "function",
              "title": "Scene Depth",
              "x": 1356,
              "y": 2524,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n48",
              "kind": "math",
              "title": "Subtract",
              "x": 1580,
              "y": 2220,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n49",
              "kind": "math",
              "title": "Subtract",
              "x": 1580,
              "y": 2332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n50",
              "kind": "math",
              "title": "Abs",
              "x": 1740,
              "y": 2221,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n51",
              "kind": "math",
              "title": "Abs",
              "x": 1740,
              "y": 2332,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n52",
              "kind": "math",
              "title": "Add",
              "x": 1868,
              "y": 2332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n53",
              "kind": "math",
              "title": "Divide",
              "x": 2028,
              "y": 2332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n54",
              "kind": "math",
              "title": "Saturate",
              "x": 2172,
              "y": 2332,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n55",
              "kind": "math",
              "title": "Max",
              "x": 1580,
              "y": 2444,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n56",
              "kind": "math",
              "title": "Max",
              "x": 1740,
              "y": 2444,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n57",
              "kind": "math",
              "title": "Max",
              "x": 1865,
              "y": 2509,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n58",
              "kind": "function",
              "title": "Smooth Step",
              "x": 2508,
              "y": 2272,
              "inputs": [
                {
                  "id": "min",
                  "name": "Min",
                  "type": "float"
                },
                {
                  "id": "max",
                  "name": "Max",
                  "type": "float"
                },
                {
                  "id": "value",
                  "name": "Value",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n59",
              "kind": "get",
              "title": "Constant",
              "x": 2172,
              "y": 2140,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n60",
              "kind": "get",
              "title": "Constant",
              "x": 2172,
              "y": 2220,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n61",
              "kind": "math",
              "title": "Add",
              "x": 2364,
              "y": 2292,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n62",
              "kind": "math",
              "title": "Multiply",
              "x": 3378,
              "y": 1618,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n63",
              "kind": "parameter",
              "title": "Scalar Parameter: Opacity",
              "x": 3314,
              "y": 1714,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n64",
              "kind": "function",
              "title": "Linear Interpolate",
              "x": 5660,
              "y": 499,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                },
                {
                  "id": "alpha",
                  "name": "Alpha",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n65",
              "kind": "parameter",
              "title": "Vector Parameter: OutlineColor",
              "x": 5244,
              "y": 604,
              "inputs": [],
              "outputs": [
                {
                  "id": "rgb",
                  "name": "RGB",
                  "type": "vector"
                },
                {
                  "id": "r",
                  "name": "R",
                  "type": "float"
                },
                {
                  "id": "g",
                  "name": "G",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                },
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "rgba",
                  "name": "RGBA",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n66",
              "kind": "flow",
              "title": "Named Reroute: Outline",
              "x": 3522,
              "y": 1618,
              "color": "#008c19",
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n67",
              "kind": "flow",
              "title": "Reroute: Outline",
              "x": 5452,
              "y": 559,
              "color": "#008c19",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n68",
              "kind": "function",
              "title": "Scene Texture",
              "x": 5708,
              "y": 60,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n69",
              "kind": "math",
              "title": "Component Mask",
              "x": 5980,
              "y": 75,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n70",
              "kind": "function",
              "title": "Scene Texture",
              "x": 5708,
              "y": 236,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n71",
              "kind": "math",
              "title": "Component Mask",
              "x": 5980,
              "y": 251,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n72",
              "kind": "math",
              "title": "Component Mask",
              "x": 5436,
              "y": 460,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n73",
              "kind": "function",
              "title": "Noise",
              "x": 716,
              "y": 2317,
              "inputs": [
                {
                  "id": "world_position",
                  "name": "World Position",
                  "type": "vector"
                },
                {
                  "id": "filterwidth",
                  "name": "FilterWidth",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n74",
              "kind": "function",
              "title": "World Position",
              "x": 300,
              "y": 2172,
              "inputs": [],
              "outputs": [
                {
                  "id": "xyz",
                  "name": "XYZ",
                  "type": "vector"
                },
                {
                  "id": "xy",
                  "name": "XY",
                  "type": "vector"
                },
                {
                  "id": "z",
                  "name": "Z",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n75",
              "kind": "math",
              "title": "Multiply",
              "x": 572,
              "y": 2332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n76",
              "kind": "parameter",
              "title": "Scalar Parameter: Noise Scale",
              "x": 300,
              "y": 2347,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n77",
              "kind": "flow",
              "title": "Named Reroute: Noise",
              "x": 1084,
              "y": 2332,
              "color": "#57008c",
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "knot_80",
              "kind": "flow",
              "title": "B",
              "x": 2988,
              "y": 2293,
              "inputs": [
                {
                  "id": "inputpin",
                  "name": "InputPin",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "outputpin",
                  "name": "OutputPin",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n78",
              "kind": "flow",
              "title": "Reroute: Noise",
              "x": 636,
              "y": 2021,
              "color": "#57008c",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n79",
              "kind": "flow",
              "title": "Reroute: Noise",
              "x": 636,
              "y": 1849,
              "color": "#57008c",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n80",
              "kind": "flow",
              "title": "Reroute: Noise",
              "x": 636,
              "y": 1677,
              "color": "#57008c",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n81",
              "kind": "flow",
              "title": "Reroute: Noise",
              "x": 636,
              "y": 1505,
              "color": "#57008c",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n82",
              "kind": "math",
              "title": "Multiply",
              "x": 636,
              "y": 1920,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n83",
              "kind": "math",
              "title": "Multiply",
              "x": 636,
              "y": 1748,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n84",
              "kind": "math",
              "title": "Multiply",
              "x": 636,
              "y": 1576,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n85",
              "kind": "math",
              "title": "Multiply",
              "x": 636,
              "y": 1404,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n86",
              "kind": "math",
              "title": "Add",
              "x": 780,
              "y": 1883,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n87",
              "kind": "math",
              "title": "Add",
              "x": 780,
              "y": 1723,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n88",
              "kind": "math",
              "title": "Add",
              "x": 780,
              "y": 1547,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n89",
              "kind": "math",
              "title": "Add",
              "x": 780,
              "y": 1387,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n90",
              "kind": "function",
              "title": "Scene Texture",
              "x": 4076,
              "y": 860,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n91",
              "kind": "function",
              "title": "Camera Vector WS",
              "x": 4076,
              "y": 1019,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n92",
              "kind": "math",
              "title": "Dot Product",
              "x": 4396,
              "y": 875,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n93",
              "kind": "math",
              "title": "Power",
              "x": 4556,
              "y": 876,
              "inputs": [
                {
                  "id": "base",
                  "name": "Base",
                  "type": "float"
                },
                {
                  "id": "exp",
                  "name": "Exp",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n94",
              "kind": "parameter",
              "title": "Scalar Parameter: Fernel Power",
              "x": 4540,
              "y": 972,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n95",
              "kind": "function",
              "title": "Linear Interpolate",
              "x": 4972,
              "y": 732,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "material"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                },
                {
                  "id": "alpha",
                  "name": "Alpha",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n96",
              "kind": "math",
              "title": "Divide",
              "x": 924,
              "y": 2332,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n97",
              "kind": "parameter",
              "title": "Scalar Parameter: Noise Intensity",
              "x": 716,
              "y": 2428,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n98",
              "kind": "flow",
              "title": "Named Reroute: Color",
              "x": 2364,
              "y": 748,
              "color": "#008c7f",
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n99",
              "kind": "flow",
              "title": "Reroute: Color",
              "x": 6124,
              "y": 440,
              "color": "#008c7f",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n100",
              "kind": "math",
              "title": "Component Mask",
              "x": 5836,
              "y": 499,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n101",
              "kind": "function",
              "title": "Scene Texture",
              "x": 1900,
              "y": 732,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n102",
              "kind": "math",
              "title": "Component Mask",
              "x": 2188,
              "y": 748,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n103",
              "kind": "function",
              "title": "Scene Texture",
              "x": 82,
              "y": 723,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n104",
              "kind": "function",
              "title": "Sky Atmosphere Light Direction",
              "x": 82,
              "y": 883,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n105",
              "kind": "math",
              "title": "Dot Product",
              "x": 418,
              "y": 739,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n106",
              "kind": "math",
              "title": "Saturate",
              "x": 546,
              "y": 739,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n107",
              "kind": "function",
              "title": "Scene Texture",
              "x": 82,
              "y": 963,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n108",
              "kind": "function",
              "title": "Desaturation",
              "x": 370,
              "y": 979,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                },
                {
                  "id": "fraction",
                  "name": "Fraction",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n109",
              "kind": "math",
              "title": "Max",
              "x": 594,
              "y": 979,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "material"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n110",
              "kind": "math",
              "title": "Divide",
              "x": 738,
              "y": 883,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "material"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n111",
              "kind": "math",
              "title": "Saturate",
              "x": 882,
              "y": 883,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n112",
              "kind": "math",
              "title": "Divide",
              "x": 1170,
              "y": 739,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n113",
              "kind": "math",
              "title": "Max",
              "x": 1026,
              "y": 883,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n114",
              "kind": "math",
              "title": "Saturate",
              "x": 1426,
              "y": 739,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n115",
              "kind": "flow",
              "title": "Named Reroute: Shadow",
              "x": 1554,
              "y": 739,
              "color": "#8c2700",
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n116",
              "kind": "flow",
              "title": "Reroute: Shadow",
              "x": 3340,
              "y": 732,
              "color": "#8c2700",
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n117",
              "kind": "function",
              "title": "Scene Texture",
              "x": 3532,
              "y": 476,
              "inputs": [
                {
                  "id": "uvs",
                  "name": "UVs",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "color",
                  "name": "Color",
                  "type": "vector"
                },
                {
                  "id": "size",
                  "name": "Size",
                  "type": "vector"
                },
                {
                  "id": "invsize",
                  "name": "InvSize",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n118",
              "kind": "math",
              "title": "Component Mask",
              "x": 3852,
              "y": 492,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n119",
              "kind": "math",
              "title": "Saturate",
              "x": 3468,
              "y": 732,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n120",
              "kind": "function",
              "title": "Color Ramp",
              "x": 3612,
              "y": 732,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n121",
              "kind": "math",
              "title": "Component Mask",
              "x": 3884,
              "y": 732,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n122",
              "kind": "math",
              "title": "One Minus",
              "x": 3772,
              "y": 732,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "knot_126",
              "kind": "flow",
              "title": "A",
              "x": 530,
              "y": 915,
              "inputs": [
                {
                  "id": "inputpin",
                  "name": "InputPin",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "outputpin",
                  "name": "OutputPin",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n123",
              "kind": "math",
              "title": "Subtract",
              "x": 1298,
              "y": 739,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n124",
              "kind": "function",
              "title": "Linear Interpolate",
              "x": 4236,
              "y": 492,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                },
                {
                  "id": "alpha",
                  "name": "Alpha",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n125",
              "kind": "function",
              "title": "Desaturation",
              "x": 4044,
              "y": 606,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "vector"
                },
                {
                  "id": "fraction",
                  "name": "Fraction",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            },
            {
              "id": "n126",
              "kind": "math",
              "title": "Divide",
              "x": 4065,
              "y": 732,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "float"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n127",
              "kind": "parameter",
              "title": "Scalar Parameter: Shadow saturation",
              "x": 3836,
              "y": 620,
              "inputs": [],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "float"
                }
              ]
            },
            {
              "id": "n128",
              "kind": "parameter",
              "title": "Static Switch Parameter: OulineVariation?",
              "x": 908,
              "y": 1868,
              "inputs": [
                {
                  "id": "true",
                  "name": "True",
                  "type": "vector"
                },
                {
                  "id": "false",
                  "name": "False",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "boolean"
                }
              ]
            },
            {
              "id": "n129",
              "kind": "parameter",
              "title": "Static Switch Parameter: OulineVariation?",
              "x": 908,
              "y": 1708,
              "inputs": [
                {
                  "id": "true",
                  "name": "True",
                  "type": "vector"
                },
                {
                  "id": "false",
                  "name": "False",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "boolean"
                }
              ]
            },
            {
              "id": "n130",
              "kind": "parameter",
              "title": "Static Switch Parameter: OulineVariation?",
              "x": 908,
              "y": 1532,
              "inputs": [
                {
                  "id": "true",
                  "name": "True",
                  "type": "vector"
                },
                {
                  "id": "false",
                  "name": "False",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "boolean"
                }
              ]
            },
            {
              "id": "n131",
              "kind": "parameter",
              "title": "Static Switch Parameter: OulineVariation?",
              "x": 908,
              "y": 1372,
              "inputs": [
                {
                  "id": "true",
                  "name": "True",
                  "type": "vector"
                },
                {
                  "id": "false",
                  "name": "False",
                  "type": "vector"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "boolean"
                }
              ]
            },
            {
              "id": "n132",
              "kind": "math",
              "title": "Multiply",
              "x": 4065,
              "y": 492,
              "inputs": [
                {
                  "id": "a",
                  "name": "A",
                  "type": "vector"
                },
                {
                  "id": "b",
                  "name": "B",
                  "type": "material"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "vector"
                }
              ]
            },
            {
              "id": "n133",
              "kind": "function",
              "title": "Color Ramp",
              "x": 4700,
              "y": 876,
              "inputs": [
                {
                  "id": "input",
                  "name": "Input",
                  "type": "float"
                }
              ],
              "outputs": [
                {
                  "id": "output",
                  "name": "",
                  "type": "material"
                }
              ]
            }
          ],
          "wires": [
            {
              "from": "n0.output",
              "to": "root.emissive_color"
            },
            {
              "from": "n69.output",
              "to": "n0.a"
            },
            {
              "from": "n71.output",
              "to": "n0.b"
            },
            {
              "from": "n99.output",
              "to": "n0.a_b"
            },
            {
              "from": "n100.output",
              "to": "n0.a_b_3"
            },
            {
              "from": "n1.output",
              "to": "n2.a"
            },
            {
              "from": "n6.output",
              "to": "n2.b"
            },
            {
              "from": "n1.output",
              "to": "n3.a"
            },
            {
              "from": "n7.output",
              "to": "n3.b"
            },
            {
              "from": "n1.output",
              "to": "n4.a"
            },
            {
              "from": "n8.output",
              "to": "n4.b"
            },
            {
              "from": "n1.output",
              "to": "n5.a"
            },
            {
              "from": "n9.output",
              "to": "n5.b"
            },
            {
              "from": "n2.output",
              "to": "n11.a"
            },
            {
              "from": "n10.output",
              "to": "n11.b"
            },
            {
              "from": "n3.output",
              "to": "n12.a"
            },
            {
              "from": "n10.output",
              "to": "n12.b"
            },
            {
              "from": "n4.output",
              "to": "n13.a"
            },
            {
              "from": "n10.output",
              "to": "n13.b"
            },
            {
              "from": "n5.output",
              "to": "n14.a"
            },
            {
              "from": "n10.output",
              "to": "n14.b"
            },
            {
              "from": "n15.viewportuv",
              "to": "n16.a"
            },
            {
              "from": "n131.output",
              "to": "n16.b"
            },
            {
              "from": "n15.viewportuv",
              "to": "n17.a"
            },
            {
              "from": "n130.output",
              "to": "n17.b"
            },
            {
              "from": "n15.viewportuv",
              "to": "n18.a"
            },
            {
              "from": "n129.output",
              "to": "n18.b"
            },
            {
              "from": "n15.viewportuv",
              "to": "n19.a"
            },
            {
              "from": "n128.output",
              "to": "n19.b"
            },
            {
              "from": "n16.output",
              "to": "n20.uvs"
            },
            {
              "from": "n20.color",
              "to": "n21.a"
            },
            {
              "from": "n21.output",
              "to": "n22.a"
            },
            {
              "from": "n17.output",
              "to": "n23.uvs"
            },
            {
              "from": "n23.color",
              "to": "n24.a"
            },
            {
              "from": "n24.output",
              "to": "n25.a"
            },
            {
              "from": "n18.output",
              "to": "n26.uvs"
            },
            {
              "from": "n26.color",
              "to": "n27.a"
            },
            {
              "from": "n27.output",
              "to": "n28.a"
            },
            {
              "from": "n19.output",
              "to": "n29.uvs"
            },
            {
              "from": "n29.color",
              "to": "n30.a"
            },
            {
              "from": "n30.output",
              "to": "n31.a"
            },
            {
              "from": "n22.output",
              "to": "n32.a"
            },
            {
              "from": "n25.output",
              "to": "n32.b"
            },
            {
              "from": "n32.output",
              "to": "n33.input"
            },
            {
              "from": "n28.output",
              "to": "n34.a"
            },
            {
              "from": "n31.output",
              "to": "n34.b"
            },
            {
              "from": "n34.output",
              "to": "n35.input"
            },
            {
              "from": "n33.output",
              "to": "n36.a"
            },
            {
              "from": "n35.output",
              "to": "n36.b"
            },
            {
              "from": "n36.output",
              "to": "n37.color_v3"
            },
            {
              "from": "n37.r",
              "to": "n38.a"
            },
            {
              "from": "n37.g",
              "to": "n38.b"
            },
            {
              "from": "n38.output",
              "to": "n39.a"
            },
            {
              "from": "n37.b",
              "to": "n39.b"
            },
            {
              "from": "n41.output",
              "to": "n40.min"
            },
            {
              "from": "n42.output",
              "to": "n40.max"
            },
            {
              "from": "n39.output",
              "to": "n40.value"
            },
            {
              "from": "n40.output",
              "to": "n43.a"
            },
            {
              "from": "knot_80.outputpin",
              "to": "n43.b"
            },
            {
              "from": "n16.output",
              "to": "n44.uvs"
            },
            {
              "from": "n17.output",
              "to": "n45.uvs"
            },
            {
              "from": "n18.output",
              "to": "n46.uvs"
            },
            {
              "from": "n19.output",
              "to": "n47.uvs"
            },
            {
              "from": "n44.output",
              "to": "n48.a"
            },
            {
              "from": "n45.output",
              "to": "n48.b"
            },
            {
              "from": "n46.output",
              "to": "n49.a"
            },
            {
              "from": "n47.output",
              "to": "n49.b"
            },
            {
              "from": "n48.output",
              "to": "n50.input"
            },
            {
              "from": "n49.output",
              "to": "n51.input"
            },
            {
              "from": "n50.output",
              "to": "n52.a"
            },
            {
              "from": "n51.output",
              "to": "n52.b"
            },
            {
              "from": "n52.output",
              "to": "n53.a"
            },
            {
              "from": "n57.output",
              "to": "n53.b"
            },
            {
              "from": "n53.output",
              "to": "n54.input"
            },
            {
              "from": "n44.output",
              "to": "n55.a"
            },
            {
              "from": "n45.output",
              "to": "n55.b"
            },
            {
              "from": "n55.output",
              "to": "n56.a"
            },
            {
              "from": "n46.output",
              "to": "n56.b"
            },
            {
              "from": "n56.output",
              "to": "n57.a"
            },
            {
              "from": "n47.output",
              "to": "n57.b"
            },
            {
              "from": "n59.output",
              "to": "n58.min"
            },
            {
              "from": "n61.output",
              "to": "n58.max"
            },
            {
              "from": "n54.output",
              "to": "n58.value"
            },
            {
              "from": "n59.output",
              "to": "n61.a"
            },
            {
              "from": "n60.output",
              "to": "n61.b"
            },
            {
              "from": "n43.output",
              "to": "n62.a"
            },
            {
              "from": "n63.output",
              "to": "n62.b"
            },
            {
              "from": "n72.output",
              "to": "n64.a"
            },
            {
              "from": "n65.rgb",
              "to": "n64.b"
            },
            {
              "from": "n67.output",
              "to": "n64.alpha"
            },
            {
              "from": "n62.output",
              "to": "n66.input"
            },
            {
              "from": "n68.color",
              "to": "n69.input"
            },
            {
              "from": "n70.color",
              "to": "n71.input"
            },
            {
              "from": "n124.output",
              "to": "n72.input"
            },
            {
              "from": "n75.output",
              "to": "n73.world_position"
            },
            {
              "from": "n74.xyz",
              "to": "n75.a"
            },
            {
              "from": "n76.output",
              "to": "n75.b"
            },
            {
              "from": "n96.output",
              "to": "n77.input"
            },
            {
              "from": "n58.output",
              "to": "knot_80.inputpin"
            },
            {
              "from": "n14.output",
              "to": "n82.a"
            },
            {
              "from": "n78.output",
              "to": "n82.b"
            },
            {
              "from": "n13.output",
              "to": "n83.a"
            },
            {
              "from": "n79.output",
              "to": "n83.b"
            },
            {
              "from": "n12.output",
              "to": "n84.a"
            },
            {
              "from": "n80.output",
              "to": "n84.b"
            },
            {
              "from": "n11.output",
              "to": "n85.a"
            },
            {
              "from": "n81.output",
              "to": "n85.b"
            },
            {
              "from": "n14.output",
              "to": "n86.a"
            },
            {
              "from": "n82.output",
              "to": "n86.b"
            },
            {
              "from": "n13.output",
              "to": "n87.a"
            },
            {
              "from": "n83.output",
              "to": "n87.b"
            },
            {
              "from": "n12.output",
              "to": "n88.a"
            },
            {
              "from": "n84.output",
              "to": "n88.b"
            },
            {
              "from": "n11.output",
              "to": "n89.a"
            },
            {
              "from": "n85.output",
              "to": "n89.b"
            },
            {
              "from": "n90.color",
              "to": "n92.a"
            },
            {
              "from": "n91.output",
              "to": "n92.b"
            },
            {
              "from": "n92.output",
              "to": "n93.base"
            },
            {
              "from": "n94.output",
              "to": "n93.exp"
            },
            {
              "from": "n124.output",
              "to": "n95.b"
            },
            {
              "from": "n133.output",
              "to": "n95.alpha"
            },
            {
              "from": "n73.output",
              "to": "n96.a"
            },
            {
              "from": "n97.output",
              "to": "n96.b"
            },
            {
              "from": "n102.output",
              "to": "n98.input"
            },
            {
              "from": "n64.output",
              "to": "n100.input"
            },
            {
              "from": "n101.color",
              "to": "n102.input"
            },
            {
              "from": "n103.color",
              "to": "n105.a"
            },
            {
              "from": "n104.output",
              "to": "n105.b"
            },
            {
              "from": "n105.output",
              "to": "n106.input"
            },
            {
              "from": "n107.color",
              "to": "n108.input"
            },
            {
              "from": "n108.output",
              "to": "n109.a"
            },
            {
              "from": "knot_126.outputpin",
              "to": "n110.a"
            },
            {
              "from": "n109.output",
              "to": "n110.b"
            },
            {
              "from": "n110.output",
              "to": "n111.input"
            },
            {
              "from": "n106.output",
              "to": "n112.a"
            },
            {
              "from": "n113.output",
              "to": "n112.b"
            },
            {
              "from": "n111.output",
              "to": "n113.a"
            },
            {
              "from": "n123.output",
              "to": "n114.input"
            },
            {
              "from": "n114.output",
              "to": "n115.input"
            },
            {
              "from": "n117.color",
              "to": "n118.input"
            },
            {
              "from": "n116.output",
              "to": "n119.input"
            },
            {
              "from": "n119.output",
              "to": "n120.input"
            },
            {
              "from": "n122.output",
              "to": "n121.input"
            },
            {
              "from": "n120.output",
              "to": "n122.input"
            },
            {
              "from": "n108.output",
              "to": "knot_126.inputpin"
            },
            {
              "from": "n112.output",
              "to": "n123.a"
            },
            {
              "from": "n113.output",
              "to": "n123.b"
            },
            {
              "from": "n132.output",
              "to": "n124.a"
            },
            {
              "from": "n125.output",
              "to": "n124.b"
            },
            {
              "from": "n126.output",
              "to": "n124.alpha"
            },
            {
              "from": "n118.output",
              "to": "n125.input"
            },
            {
              "from": "n127.output",
              "to": "n125.fraction"
            },
            {
              "from": "n121.output",
              "to": "n126.a"
            },
            {
              "from": "n86.output",
              "to": "n128.true"
            },
            {
              "from": "n14.output",
              "to": "n128.false"
            },
            {
              "from": "n87.output",
              "to": "n129.true"
            },
            {
              "from": "n13.output",
              "to": "n129.false"
            },
            {
              "from": "n88.output",
              "to": "n130.true"
            },
            {
              "from": "n12.output",
              "to": "n130.false"
            },
            {
              "from": "n89.output",
              "to": "n131.true"
            },
            {
              "from": "n11.output",
              "to": "n131.false"
            },
            {
              "from": "n118.output",
              "to": "n132.a"
            },
            {
              "from": "n93.output",
              "to": "n133.input"
            }
          ],
          "comments": [
            {
              "title": "OutLine",
              "x": 60,
              "y": 1164,
              "w": 3600,
              "h": 1472
            },
            {
              "title": "Sahdow extraction",
              "x": 60,
              "y": 668,
              "w": 1632,
              "h": 464
            },
            {
              "title": "Color",
              "x": 1884,
              "y": 668,
              "w": 592,
              "h": 256
            }
          ]
        }
      }
    ],
    links: []
  },

  {
    id: 'Gobo Shader in unity',
    category: 'shaders',
    title: 'Gobo Shader in Unity',
    engine: 'Unity',
    year: '2026',
    thumb: 'assets/Works/TreeLightShaderGraph.png',
    summary: 'Gobo shader made using Unity shader graph',
    tags: ['Material Graph'],
    details: [
      'Gobo shader using unity material graph to add patches of light in the objects. Using noise function and multipying that with the original texture'
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Shader breakdown' },
      { type: 'vimeo', src: 'https://vimeo.com/1254567635?fl=tl&fe=ec', caption: 'Shader' },
      // { type: 'video', src: 'assets/videos/dissolve-demo.mp4', poster: 'assets/system-shader.svg', caption: 'Local clip' },
      { type: 'image', src: 'assets/Works/TreeLightShaderGraph.png', caption: 'Shader graph in unity' }
    ],
    links: []
  },

  {
    id: 'Wind Shader in unity',
    category: 'shaders',
    title: 'Wind Shader in Unity',
    engine: 'Unity',
    year: '2026',
    thumb: 'assets/Works/WindShaderGraph.png',
    summary: 'Wind shader made using Unity shader graph',
    tags: ['Material Graph'],
    details: [
      'Wind shader uses noise function and multiplied with gradient texture to only work in the leaves and added to the Position '
    ],
    media: [
      // { type: 'youtube', src: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', caption: 'Shader breakdown' },
      { type: 'vimeo', src: 'https://vimeo.com/1254567637?fl=tl&fe=ec', caption: 'Shader' },
      // { type: 'video', src: 'assets/videos/dissolve-demo.mp4', poster: 'assets/system-shader.svg', caption: 'Local clip' },
      { type: 'image', src: 'assets/Works/WindShaderGraph.png', caption: 'Wind graph in unity' }
    ],
    links: []
  }
];
