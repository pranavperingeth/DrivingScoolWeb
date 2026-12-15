# Phase 2 · Design and architecture

A tabletop driving range floats over a dark survey grid. Road paint frames the route and chunky signage type carries the voice. Use asphalt #101216, tarmac #464d58, paint #faf9f2, yellow #ffcf22, cone #ff542d and go #48df97. Saira Black for signs and headings, system sans for reading.

```
[road mark + school]     [section links]      [sound] [enquire]
[car training]                  [ trees / poles / lights ]
[Own the]                       [  raised H and car      ]
[road.]                         [     checkered finish   ]
[copy / course details]
[previous / next + dial]        [scroll cue]           [chat]

[scooter and figure eight]                     [rider panel]
```

An early plan used feature chips throughout the opening view. Moving factual details into the course sheet gives the moving vehicle room and keeps incomplete stats out of the headline. On phones the miniature sits above the left-aligned panel. The next section uses a broad yellow sign to return to ordinary scrolling, then courses, route, people, gallery, feedback, questions, visit and contact.

Use Lenis as the sole scroll engine per brief. A ScrollTrigger pin spans 420vh (4.2 screens). Opacity and scene selection follow scroll. Vehicle clocks are independent. R3F uses one fixed orthographic canvas for predictable sizing, with locally constructed geometry, shared static batches and soft contact shadows. The loading vehicle and posters come from the same model. Adapt the shader cursor brief to a lightweight steering pointer to avoid a second GPU canvas. Use licensed type and icons, and explicit slots for real photos.

```
index.html                 inline loader and static fallback
vite.config.js             Tailwind, React, metadata and content injection
public/                    local type, mark and model renders
src/
  content.js               copy, facts, contact, layout, tuning
  main.jsx                 bootstrap and app shell
  Home.jsx                 lower page, enquiry and contact
  motion.js                motion preferences, pin, Lenis and reveals
  ui.jsx                   shared accessible type, controls and sheets
  style.css                design tokens, grid and responsive states
  scene/
    Stage.jsx              R3F lifecycle and view framing
    models.js              car, rider and scooter
    ground.js              dioramas and markings
    parts.js               geometry helpers and batching
    drive.js               rear axle path and wheel dynamics
docs/                      research and design notes
scripts/                   offline rendering and portable preview
README.md                  setup, handoff, publishing and checklist
```

Unknown contact destinations never receive data. Generate metadata from the same config as React. Load the 3D chunk only if motion and WebGL are available. Keep ordinary links and content outside Canvas. Load below-fold images and map lazily.
