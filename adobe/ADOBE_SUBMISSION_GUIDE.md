# Adobe Creative Cloud submission: Vice City Minimal / Afterglow

The form needs a **packaged design folder** made with Adobe's **File → Package** command, plus the Package report. Only Adobe Illustrator can create the `.ai` source file and that report, so you have to do steps 1–6 on your computer. The organisers' guideline PDF warns that a package with missing links or fonts is disqualified.

If you don't have Illustrator, the 7-day free trial works: https://www.adobe.com/products/illustrator/free-trial-download.html

## What's in `VCM_Afterglow_Adobe-Starter.zip`

| File | Use |
|---|---|
| `VCM_Afterglow_Active.svg` | Main artwork, opens in Illustrator with named layers |
| `VCM_Afterglow_AOD.svg` | Always-on state, optional second artboard |
| `VCM_Afterglow_Active@4x.png` | Preview to upload (1864 × 1864, 1:1, 0.8 MB) and reference for checking the import |
| `fonts/Jost-400.ttf`, `fonts/Jost-500.ttf`, `fonts/OFL.txt` | The only font used, SIL Open Font License (commercial use and redistribution allowed) |

## Steps (about 15 minutes)

1. **Install the font first.** Double-click `Jost-400.ttf` and click **Install**, then do the same for `Jost-500.ttf`. If you skip this, Illustrator swaps in another font and the Package report lists Jost as missing.
2. **Open the artwork.** In Illustrator, choose **File → Open** and select `VCM_Afterglow_Active.svg`. You get a 466 × 466 px RGB artboard. Compare it with the PNG.
   - If the neon ring or second hand has no glow, select `Halo_Glow` and `Second_Glow` in the Layers panel and apply **Effect → Blur → Gaussian Blur**, radius 2 px.
   - If `SUN`, `06`, `6,248` or `72%` look like a different font, Jost isn't installed. Go back to step 1 and restart Illustrator.
3. **(Recommended) Add the Always-On state.** Open `VCM_Afterglow_AOD.svg`, press **Select → All**, then **Edit → Copy**, and close it. In the Active file, open **Window → Artboards → New Artboard** (or use the Artboard tool) to add a 466 × 466 artboard to the right. Click it, then choose **Edit → Paste in Place**. Rename the artboards `01_Active` and `02_Always-On`.
4. **Save the source file.** Choose **File → Save As**, set Format to **Adobe Illustrator (ai)**, name it `VCM_Afterglow.ai`, and keep "Create PDF Compatible File" ticked.
5. **Package.** Choose **File → Package**, name the folder `VCM_Afterglow_Package`, and tick these options:
   - Copy Links
   - Collect Links in Separate Folder
   - Copy Fonts Used in Document
   - Create Report

   Click **Package**. There are no linked images, so the Links folder will be empty. That's expected.
6. **Check the report.** Open the `.txt` report inside the package folder. It must show **0 missing fonts and 0 missing links**, and Jost should appear under fonts.
7. **Add the supporting graphics.** Copy `VCM_Afterglow_Active@4x.png` into the package folder.
8. **Zip it.** On Windows, right-click the folder and choose **Send to → Compressed (zipped) folder**. On a Mac, right-click and choose **Compress**. Check that the ZIP is **under 5 MB**; it should be about 1–2 MB.
9. **Fill in the form.**
   - **Challenges:** choose the watchface challenge.
   - **Design Name:** `Vice City Minimal: Afterglow`
   - **Brief Design Concept:** paste the text below.
   - **Packaged Design Folder:** upload the ZIP from step 8.
   - **Final Preview Exports:** upload `VCM_Afterglow_Active@4x.png`.

## Brief design concept (96 words, theme included)

> Theme: Retro-futuristic neon, inspired by the sunsets and nightlife of a coastal Vice City. A midnight analog dial warms into a magenta dusk towards six o'clock. The striped retro sun on the horizon doubles as the battery gauge: each band is 20% of charge, so a full battery is a full sun and a low battery is a sunset. Warm-white hands and batons keep the time readable at a glance, while neon pink, cyan and orange stay as thin accents. Day, date and steps sit inside the inner circle, and the outer ring is purely decorative.

**Theme / category:** Open Innovation / Retro-futuristic minimal analog
