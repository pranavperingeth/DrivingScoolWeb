# Driving School

[View the GitHub Pages demo](https://pranavperingeth.github.io/DrivingScoolWeb/)

Watch a learner car reverse through an H course, then scroll to see a scooter trace a figure eight. Both vehicles drive themselves. Select a course to read the lesson plan and prepare an enquiry.

<p align="center">
  <img width="46%" src="public/drive.png" alt="Yellow learner car on the H course">
  <img width="46%" src="public/rider.png" alt="Scooter and rider on the figure-eight course">
</p>

**Demo content** — the school name, prices, people and contact details are placeholders. Fill in [src/content.js](src/content.js) to activate the school’s contact links and map.

Start with the [inspiration board](docs/INSPIRATION.md) and [architecture and file tree](docs/ARCHITECTURE.md). The project uses plain JavaScript, React, Vite, Tailwind CSS, React Three Fiber, Drei, Three.js, GSAP ScrollTrigger and Lenis.

## Run on macOS with zsh

Use Node 24 with npm. This project includes the source and lockfile. To start a fresh checkout, run

```zsh
git clone https://github.com/pranavperingeth/DrivingScoolWeb.git
cd DrivingScoolWeb
npm ci
npm run dev
```

Follow the local URL printed by Vite. For a production preview run

```zsh
npm run build
npm run preview
```

For the portable version with the built-in font, models and posters embedded, run

```zsh
npm run offline
open Driving-School.html
```

Regenerate it after edits. Custom photos, maps and outbound links may require a server or internet access. Deploy the normal build so static visitors can skip downloading Three.js.

The project was assembled directly in an empty folder. If recreating the framework scaffold in a **separate directory**, these are the equivalent starting commands. Copy this project's source, public assets, scripts, root HTML, Vite config and package files into that scaffold to reproduce this site.

```zsh
npm create vite@latest driving-school-starter -- --template react
cd driving-school-starter
npm install react@19.3.1 react-dom@19.3.1 react-icons@5.7.0 three@0.186.1 @react-three/fiber@9.8.1 @react-three/drei@10.7.8 gsap@3.15.0 lenis@1.3.26
npm install -D vite@8.4.1 @vitejs/plugin-react@6.3.1 tailwindcss@4.3.5 @tailwindcss/vite@4.3.5
npm run dev
```

Versions are pinned to stable releases available in the local npm cache. Run `npm outdated` with network access to compare against current tags.

## Edit the site

All copy and business data are in [src/content.js](src/content.js). Replace each entire token, including braces, with text. Put fees with currency and durations with units in the strings. Duplicate entries in the team, gallery or quotes arrays to add people and photos. Review the sample curriculum against the actual lessons.

- The header uses “Driving School” until the name is set. The HTML contains a noindex tag until both the name and absolute HTTPS site URL are set. The build then emits canonical and Open Graph URLs and JSON-LD for a LocalBusiness and EducationalOrganization. The schema omits unknown phone, email, address and hours fields.
- Enter the WhatsApp number with international country code and digits only. Use a dialable international phone number and a plain email address. Use the map embed's HTTPS src value. Supply full social URLs and public paths like `./photos/lesson.webp` for files under `public/photos/`.
- The form opens a draft with the selected course, name and phone. Visitors send it themselves. There is no submission database. Until a number is set, chat links point to the enquiry section and the form reports the missing destination. The map and unconfigured contact channels stay as labelled placeholders.
- Set each act's `side` to `left` or `right`. Edit `settings` to change pin distance, swap point, lap times, load minimum, puff counts and DPR caps. Keep the mobile width in sync with the media queries in [src/style.css](src/style.css).
- Change the CSS variables at the top of that stylesheet. Match the inline loader palette in [index.html](index.html) and any new paint in [parts.js](src/scene/parts.js), [models.js](src/scene/models.js) and [ground.js](src/scene/ground.js). Run `npm run posters` to redraw all four PNGs from the original meshes.
- Sound starts off. Enable the speaker and tap the logo for the horn. Five logo taps trigger a short hidden tune and a badge. The arrow controls jump between practice scenes.

### All 49 placeholders

Each name below appears between double braces in the config.

| Area | Names |
|---|---|
| Identity | SCHOOL_NAME, SITE_URL, SCHOOL_STORY, SCHOOL_MISSION, WHY_CHOOSE_US |
| Location | ADDRESS, CITY, STATE, PIN_CODE, WORKING_HOURS, MAP_EMBED_URL |
| Contact | PHONE, WHATSAPP_NUMBER, EMAIL, INSTAGRAM_URL, YOUTUBE_URL, FACEBOOK_URL |
| Car | CAR_PRICE, CAR_DURATION, CAR_LESSONS, CAR_PRACTICE_TIME, CAR_INSTRUCTOR_CERTIFICATION, DUAL_CONTROL_CARS, CAR_SLOTS, CAR_TEST_SUPPORT |
| Two-wheeler | RIDER_PRICE, RIDER_DURATION, RIDER_LESSONS, RIDER_PRACTICE_TIME, TWO_WHEELERS, SAFETY_GEAR, RIDER_SLOTS, RIDER_TEST_SUPPORT |
| Other courses | REFRESHER_PRICE, REFRESHER_DURATION, LICENCE_FEE, LICENCE_TIMELINE |
| Team | INSTRUCTOR_NAME, INSTRUCTOR_BIO_AND_CREDENTIALS, INSTRUCTOR_PHOTO |
| Student contributions | STUDENT_PHOTO_1, STUDENT_CAPTION_1, STUDENT_PHOTO_2, STUDENT_CAPTION_2, STUDENT_TESTIMONIAL, STUDENT_NAME |
| FAQ | FIRST_LESSON_REQUIREMENTS, SCHEDULING_POLICY, FEE_INCLUSIONS |

## Motion and assets

The loader tracks five completed stages, each worth one fifth. They are the font, decoded sprites, app, scene module and first frame. The poster path takes over the last two steps when needed. A minimum time smooths fast loads. The progress display measures milestones, not bytes. A bounded pool of reusable translucent sprites handles smoke before WebGL starts. The car and both wheels are local renders.

The frontend-design and build-awwwards-quality-sites direction uses a learner plate and a toy driving range. Saira is locally hosted under [SIL OFL 1.1](public/OFL.txt) from the [Saira project](https://github.com/Omnibus-Type/Saira). The interface uses [Phosphor](https://phosphoricons.com/) icons via react-icons, available offline. The L mark, 3D scenes and Web Audio horn are original. Use genuine, approved staff and learner material.

The desktop course uses one R3F canvas with merged static parts and shadow mapping. Phones use contact shadows and a smaller pixel budget. Wheel motion follows signed travel. Steering follows sampled curvature around the rear axle. A paused, hidden or offscreen stage switches to demand rendering. Reduced motion and viewports shorter than 580 CSS pixels get two still sections in normal flow. WebGL failure falls back to renders from the same models. The pointer uses a normal-blend steering wheel on fine mouse hover with native fallback. This adapts the cursor skill to the single-canvas budget and skips a second WebGPU trail. Images and the map use native lazy loading.

## Optional GLB replacement

The supplied build needs no downloaded vehicles. For an optional replacement, [Kenney Car Kit](https://kenney.nl/assets/car-kit) and [Quaternius Cars Pack](https://quaternius.com/packs/cars.html) list CC0. The latter includes Blender, FBX and OBJ files suitable for export to GLB. [Poly Pizza's vehicle credits](https://poly.pizza/l/fL7LhqoSKl/credits) mix CC0 and CC BY 3.0. For example, the Quaternius Police Car is marked CC0, while the Google Motorcycle requires attribution. Check the specific download, retain its licence and source link and use a CC0 entry for a no-attribution build. No external scooter has been bundled.

1. In Blender use Y up and local positive Z forward in the exported GLB. Place the root on the ground at the rear axle. Keep separate wheel meshes with their origins at the hubs and axles parallel to X. Apply scale. Match the car's wheelbase of 2.08 scene units or the scooter's 1.54. Export the body and wheels as named nodes. Keep the rider with the leaning body.
2. Limit materials and bake detail into a small atlas. Start with 512 px textures or 1024 px for a hero. Keep the exported asset below 1–2 MB. With a local copy named `input.glb`, use the [glTF Transform CLI](https://gltf-transform.dev/cli) in zsh. The lockfile will pin your installed tool version.

```zsh
npm install --save-dev --save-exact @gltf-transform/cli
mkdir -p public/models
npx gltf-transform optimize input.glb public/models/car.glb --compress meshopt --texture-compress webp
npx gltf-transform inspect public/models/car.glb
du -h public/models/car.glb
```

3. In [Stage.jsx](src/scene/Stage.jsx) import `useGLTF` from `@react-three/drei` and call `const { scene } = useGLTF('./models/car.glb', false, true)` at the top of World. This enables Meshopt. For Draco, change the CLI flag to `--compress draco`, host Three's matching glTF decoder JS and WASM under `public/draco/` and pass `'./draco/'` as the second argument. [Drei loader reference](https://drei.docs.pmnd.rs/loaders/gltf-use-gltf).
4. Pass the loaded scene into a vehicle factory in place of `car()` and include it in the useMemo dependency list. Return the same `{ frame, body, wheels }` object. A convenient method is to reuse the existing pivots, remove their old meshes, then attach the imported body at the body pivot and each wheel to its spin pivot. Recenter the imported meshes in pivot space. Each wheel uses `{ joint, spin, r, x, front }` for steering, rolling, tyre radius, lateral offset and front axle membership. Clone cached meshes and their resources before mutating or disposing them. Dispose any added textures on cleanup.
5. Keep the existing Suspense and error boundary. The frame completion signal waits for the mounted vehicle. Refresh the fallback images with renders of the new model. The included offline rasteriser understands the stock vertex-coloured geometry only. Inspect both loops, wheel contact, cone clearance and the cost on a phone before publishing.

## Deploy to GitHub Pages

The source lives on `main`. GitHub Pages serves the compiled files from the root of `gh-pages`. In [Pages settings](https://github.com/pranavperingeth/DrivingScoolWeb/settings/pages) choose **Deploy from a branch**, **gh-pages** and **/ (root)**.

After updating the source and pushing to `main`, publish a fresh build from your authenticated checkout with

```zsh
npm ci
npm run build
npx gh-pages -d dist --nojekyll
```

Keep the trailing slash in `https://pranavperingeth.github.io/DrivingScoolWeb/` when setting SITE_URL. Vite uses a relative base so scripts, models and images load under the project path.

### Netlify or Vercel

The included [Netlify config](netlify.toml) sets Node 24, build command `npm run build` and output folder `dist`. Connect the project repository to [Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/) or upload the built `dist` folder manually. For Vercel, import the repository as Vite with the same build and output values. Use the production domain in the config and rebuild. No environment variables or backend are required.

## Polish and launch checklist

- [x] Generate the two course posters, body sprite and wheel sprite locally.
- [x] Install dependencies from the lockfile and build the production files.
- [x] Review the desktop Safari preview and a 390 × 844 Safari layout.
- [ ] Replace all 49 tokens. Check the filled logo at phone width. Confirm instructor claims, course details and the local RTO guidance.
- [ ] Confirm consent for photos and student words. Replace any missing gallery images and check their alt text.
- [ ] Open each course sheet, choose its enquiry link and review the WhatsApp draft with the school's actual number. Check Gmail, email, call, map and social destinations.
- [ ] Review keyboard focus, menu, dialog Escape, FAQ, zoom, reduced motion, disabled WebGL and JS-free content on target browsers.
- [ ] Profile a whole loop on a mid-range phone. Aim for 60 fps. Reduce DPR first if needed. Audit the hosted build in desktop Lighthouse with a target of 85 or above for performance.
- [ ] Confirm the canonical URL, Open Graph preview and structured data after setting the school name and URL. Check that no placeholder is public.
