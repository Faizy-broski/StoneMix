# Stonemix image brief

This brief lists the photos and videos the Stonemix website needs. For each slot it gives where the image goes, its size, and a starting prompt for an AI image tool. The goal is images that look like real photos of a Stonemix volumetric truck at work in Surrey and south-west London, not obvious AI renders.

## Before you start

- **The client's sample photos can't be used as they are.** The photos and videos sent so far (stonemix.zip) show other companies' names and phone numbers on the trucks ("Best London Concrete Ltd", "West London Concrete Ltd"). Use them only as a reference for the type of truck (a volumetric mixer: bins on the back, mixing auger at the rear, no rotating drum). Don't publish them unless the client confirms in writing that Stonemix owns those trucks or may use the photos, and that the other names should stay visible.
- **No drum mixers anywhere.** Stonemix sells volumetric concrete, so every truck shown must be a volumetric mixer. The current hero video and the services backdrop show a drum mixer and should be replaced (slots 1 and 2).
- **Brand:**
  - Navy `#0F3050`
  - Red `#E43D2F`
  - White / light grey body
  - "STONE" in navy and "MIX" in red, bold sans-serif, on the body side panel
  - Phone number on the cab: **07865 395111**
  - Logo file: `public/images/logo.svg`

## Realism checklist (every image)

- [ ] Every truck is a volumetric mixer: hopper bins, a rear auger and chute, a water tank, and no drum.
- [ ] Lettering is crisp and spelled correctly: STONEMIX and 07865 395111. Fix any AI-garbled text by hand in Photoshop or Figma.
- [ ] Wheels are round, axle counts are consistent (8×4 rigid), and mirrors and cab details are plausible.
- [ ] The setting is the UK: UK number plates (or plates blurred), left-hand traffic, brick suburban houses, overcast or soft daylight.
- [ ] Workers wear correct PPE (hi-vis, hard hat, boots) and have natural hands and faces. Crop or blur faces if they look wrong.
- [ ] No other company's names or logos appear anywhere.
- [ ] Final files are 2× the display size, WebP or JPEG at quality 80, and under 400 KB where possible.

## Done so far

- `public/images/photos/volumetric-pour.jpg`: the truck pouring into formwork (1774×887). It is now the home and inner-page hero (replacing the drum-mixer video), the volumetric section image and the first gallery photo. The extra wheel under the fuel tank was removed, and the garbled rear plate was blurred. A sharper version at least 2560 px wide would improve the full-screen hero.
- `public/images/photos/truck-side.png`: the side-on cutout (1600×609, transparent). It is now used in the material lab (slot 8; the callouts are aligned to it), on the About page, and as the faded watermark in "Why choose".

The other slots below are still open, and these should keep the same livery as the two images above (white body, navy and red diagonal stripes, STONEMIX in navy and red).

## Slots

| # | Where | Size / ratio | What to show |
|---|-------|--------------|--------------|
| 1 | Home hero video + inner-page heroes (`public/vid/hero-bg.mp4`, poster `public/images/hero-bg.svg`) | 1920×1080, 16:9, 10–15 s loop, under 6 MB, no audio | A Stonemix volumetric truck pouring through its auger chute into a foundation trench, with the camera slowly tracking. Keep the left 45% darker or calmer: it sits behind the headline. |
| 2 | Services section backdrop (`services-bg.svg`) | 2880×2028 | A dark, moody close-up of the rear auger and chute, with concrete flowing. Navy colour grade. |
| 3 | Volumetric Concrete card (`s2.svg`) | 1600×900, 16:9 | A side view of the truck on a residential drive, mixing. |
| 4 | Concrete Pumping card (`s3.svg`) | 1600×900 | A line pump with its hose running through a side passage to a back-garden slab, and the Stonemix truck at the kerb. |
| 5 | Screed card (`s4.svg`) | 1600×900 | Liquid screed flowing over underfloor heating pipes in a new-build interior. |
| 6 | Commercial Concrete card (`s1.svg`) | 1600×900 | The truck on a small development site, with formwork and rebar. |
| 7 | Domestic Concrete card (`outcome1.svg`) | 1600×900 | A finished patio or shed base in a suburban back garden, with the truck visible through the gate. |
| 8 | Material lab truck cutout | Transparent PNG, 2068×1516 (frame 1034×758; truck about 760 px wide, wheels on y ≈ 518) | A clean side-on studio cutout of the Stonemix truck, facing right. It replaces the drawn truck in `components/site/volumetric-truck.tsx`, and the callout dots in `TRUCK_PARTS` (`lib/site.ts`) must then be re-aligned to the auger, aggregate bins, cement bin and water tank. |
| 9 | Gallery (6 images) | 760×610 each (380:305) | A mix of pours, the truck on different sites, a close-up of fresh concrete, a finished driveway, and pumping. |
| 10 | Why-choose video (`public/vid/choose.mp4`) | 1063×1234 portrait | A slow-motion pour into rebar formwork from the auger chute. |

## Prompt template

> Photorealistic photo, shot on a 35mm lens, natural overcast British daylight. A white and navy **volumetric concrete mixer truck** (bins on the back, rear mixing auger and chute, no drum) with bold "STONEMIX" lettering, STONE in navy #0F3050 and MIX in red #E43D2F, and "07865 395111" on the cab door. [SCENE FROM SLOT TABLE]. Suburban Surrey setting, red-brick houses, UK number plates. Realistic dirt and wear, true-to-life scale, no text other than STONEMIX and the phone number, documentary style, not CGI.

Negative prompt: `drum mixer, rotating drum, cartoon, CGI, plastic, warped text, extra wheels, distorted hands, American trucks, left-hand-drive, watermark`

When the files are ready, put them in `public/images/photos/` (or replace the files named above) and update `ASSETS` / `SERVICES` / `GALLERY` in `lib/site.ts`. Commit and push them: production serves images from the GitHub repo through jsDelivr.
