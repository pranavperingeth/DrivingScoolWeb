# Phase 1 · Inspiration board

Checked 15 December 2026. “Reached” means the page responded to the research browser. Motion techniques below are design readings and proposed adaptations. The text browser cannot play WebGL scenes or verify OS motion settings.

| Reference | What happens and how | Decision here |
|---|---|---|
| [Bruno Simon](https://bruno-simon.com/) | A drivable portfolio uses a little vehicle as the visitor’s stand-in, with interaction and recovery controls. | Give the hatchback identifiable wheels, a learner plate and suspension. Let it drive itself so visitors can read. |
| [Igloo](https://www.igloo.inc/) | JS shell reached. [Production coverage](https://webgpu.com/showcase/igloo-inc-procedural-crystals/) describes procedural ice and volume particles tying scenes together. | Use a recurring material, painted tarmac, and use smoke only at the opening cut. |
| [Lusion](https://lusion.co/) | A short proposition and scroll cue open onto project reveals. Staged type provides a quiet foreground. | Pair one large headline with each miniature and delay the copy slightly. |
| [Active Theory](https://activetheory.net/) | JS shell reached. The [studio interview](https://www.commarts.com/webpicks/active-theory-2) describes a WebGL portfolio with its own navigation. | Keep navigation stable above the moving world and give every scene a direct keyboard route. |
| [AirPods Pro](https://www.apple.com/airpods-pro/) | A product silhouette anchors short chapters, with still image descriptions and distinct actions. | Crossfade one subject at a time. Supply still frames and normal document flow for reduced motion. |
| [Shopify Editions](https://www.shopify.com/editions/winter2026) | Themed chapters coexist with a dense feature index. | Offer anchors straight to fees and contact from the pinned story. |
| [Cartier Watches & Wonders](https://immersive-g.com/projects/cartier-watches-and-wonders-24/) | Studio case study available, original campaign availability unconfirmed. [Separate alcoves](https://webgpu.com/showcase/cartier-watches-and-wonders-immersive-garden/) frame each product. | Mirror the layout at the change of vehicle, keep the lighting consistent. |
| [Darkroom](https://darkroom.engineering/) | Small persistent link set connects work, about and contact. | Make the school nav equally direct. |
| [Lenis](https://lenis.dev/) | Scroll demonstration and [integration guide](https://github.com/darkroomengineering/lenis) coordinate native scrolling with a render clock. | Feed Lenis from GSAP and publish scroll updates to ScrollTrigger. |
| [Three.js Journey](https://threejs-journey.com/) | Demonstrations lead into lesson groups and enrolment. | Put practice details behind a course-specific control with the enquiry next. |
| [iPhone](https://www.apple.com/iphone/) | Product families lead into side-by-side browsing. | Give each course the same price and duration positions for quick comparison. |

Safari reached all three Awwwards indexes after the research browser blocked them. [3D](https://www.awwwards.com/websites/3d/), [WebGL](https://www.awwwards.com/websites/webgl/) and [scrolling](https://www.awwwards.com/websites/scrolling/) each featured [URBANEX LIVING SHIFT](https://www.awwwards.com/sites/urbanex-living-shift), tagged with GSAP and Three.js. Borrow the pairing by letting GSAP change which world is visible while Three handles its internal motion. [The Content Architecture](https://www.awwwards.com/sites/the-content-architecture) appeared in the latter two. Its very specific product description reinforced the decision to identify each practice drill in plain language alongside the visual.

## Driving schools

| Site | Structure and adaptation |
|---|---|
| [Maruti Suzuki Driving School](https://www.marutisuzukidrivingschool.com/) | Course selection and school discovery belong together. Connect each fee to the same local enquiry form. |
| [BSM](https://www.bsm.co.uk/) | Skill-specific lesson choices include refresher sessions. Give returning drivers their own course. |
| [RED](https://www.reddrivingschool.com/) | Packages, instructors and learning resources sit beside prominent booking and phone options. Keep instructor evidence near the FAQ and repeat the enquiry action. |
| [AA](https://www.theaa.com/driving-school) | Local instructor discovery helps learners assess fit. Show address, hours and availability questions beside contact. |

## Track references

The [Kerala track drawing](https://kerala.gov.in/assets/ckupload/04-24%20Driving%20Test%20new%20procedure_1708675443.pdf#page=4) illustrates distinct manoeuvre zones. [Local H-test coverage](https://www.keralakaumudi.com/en/kerala/general/major-changes-in-driving-test-mvd-eases-rules-for-%E2%80%98h%E2%80%99-test-1766241) describes evolving rules. Use two parallel marked bays, a transverse connector, poles, a full stop and a reversal. [Rajasthan’s specification](https://transport.rajasthan.gov.in/content/dam/transport/transport-dept/pdf/importantorders/IMPORDER_2017/DRAFT_RFP.pdf#page=76) and [this riding test summary](https://www.icicilombard.com/knowledge-center/rto-guide/rtg/guide-on-drivers-licence-test) inform two connected turns with feet up. [Odisha’s list](https://ct.odisha.gov.in/sites/default/files/2022-01/RFP-100_120_05.01.2022_Vol.3.pdf#page=5) also includes a serpentine. Both models are illustrative, with exaggerated vehicle sizes for legibility. Confirm the local RTO procedure before publishing advice.
