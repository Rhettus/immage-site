// The feature showcase. Copy follows the user guide's own descriptions.
// A feature with `media` gets a full row (a still, or a before/after
// slider when `compare` is set); the rest are cards until screenshots exist.
export interface Feature {
  id: string;
  guide: string; // guide page id (and optional #anchor)
  title: string;
  lede: string;
  points: string[];
  media?: { src: string; alt: string; width: number; height: number; fit?: "top" };
  compare?: { before: string; after: string; alt: string; width: number; height: number };
}

export const features: Feature[] = [
  {
    id: "adjustments",
    guide: "adjustments",
    title: "The panels you already know",
    lede: "Basic, Tone Curve, HSL / Color, B&W Mix, Color Grading, Detail, Lens Corrections, Transform and Effects, with their usual slider names.",
    points: [
      "No process version to pick: AgX tone mapping plays that part.",
      "Adjust mode: pick a slider with a letter, then change it with the wheel or arrow keys.",
      "HSL's Custom tab adjusts any colors you pick from the photo.",
    ],
    compare: {
      before: "media/basic-before.webp",
      after: "media/basic-after.webp",
      alt: "A raw photo of the front of a red vintage Ford, flat with every edit reset, and edited with Basic contrast, highlights and shadows plus the Kodachrome 64 film look",
      width: 1414,
      height: 1058,
    },
  },
  {
    id: "color-grading",
    guide: "adjustments#color-grading",
    title: "Color grading on wheels",
    lede: "Shadows, Midtones, Highlights and Global, each with a hue, saturation and luminance. Drag a wheel, or switch to sliders.",
    points: [],
    media: {
      src: "media/color-grading.webp",
      alt: "The Color Grading wheels for Midtones, Shadows and Highlights, with the shadows pushed toward teal and the highlights toward orange",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "masks",
    guide: "masks",
    title: "Masks, with AI selections",
    lede: "Brighten a face, darken the sky, warm the foreground. Each mask has its own sliders.",
    points: [
      "AI Subject, Sky, Background, People and Select Object, with soft edges for hair and fur.",
      "Face masks for skin, eyes, lips, hair and more, on every face or the ones you pick.",
      "Brushes, gradients, and color, luminance and depth ranges.",
      "Hover a range control to preview the selection.",
    ],
    media: {
      src: "media/masks.webp",
      alt: "A linear gradient mask from the top of the photo, shown with its overlay, and the Masks panel with the mask's own Exposure at -0.70",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "heal",
    guide: "heal",
    title: "Heal, clone, fill and blur",
    lede: "Remove dust spots, blemishes and distractions. Immage picks the source; you can move it.",
    points: [
      "Fill and Blur layers even out skin tones and color blotches, each with its own settings.",
      "Generative removal: paint over a distraction or select it with AI, and AI fills the space.",
      "Removals and AI Denoise share one DNG per Bayer RAW, and you can undo them later.",
      "Select several spots to change or delete them at once.",
    ],
    media: {
      src: "media/heal.webp",
      alt: "The Heal panel with the Generative remove brush on, and a painted area tinted on the grille of the red vintage Ford",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "crop",
    guide: "crop",
    title: "Crop & Geometry",
    lede: "Crop, straighten, rotate, shear and correct perspective in one tool, with the pixel size and angle shown as you work. A RAW shot at an in-camera aspect ratio opens with the crop of its JPEG.",
    points: [],
    media: {
      src: "media/crop.webp",
      alt: "The Crop & Geometry panel with the crop frame, straighten, rotate, shear and perspective controls",
      width: 1600,
      height: 784,
    },
  },
  {
    id: "negative",
    guide: "negative",
    title: "Film negatives",
    lede: "Turn a camera scan of a negative into a positive with darktable's negadoctor, in guided steps that crop, level and set color and tone. Calibrate roll converts a whole roll consistently in one go.",
    points: [],
  },
  {
    id: "merge",
    guide: "library#hdr-merge",
    title: "HDR and panorama merge",
    lede: "Merge bracketed or overlapping raws into one new DNG you keep editing.",
    points: [],
  },
  {
    id: "find",
    guide: "library#find",
    title: "Find any photo",
    lede: "Search by what is in the photo, by file name, or filter by rating, picks, camera, lens, keywords, date and more.",
    points: [
      "Smart search finds photos by what they show, in one folder or across the Library Index.",
      "Range sliders for ISO, aperture, shutter speed, focal length and megapixels.",
      "Collections keep saved filters and Immich albums a click away.",
    ],
    media: {
      src: "media/find.webp",
      alt: "Find in the column beside the grid, with two filters on and the ISO range slider open, leaving four photos of the red vintage Ford",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "auto-cull",
    guide: "library#auto-cull",
    title: "Auto Cull",
    lede: "Pick General, Portrait, Wildlife or Landscape, or a Quick cull. Auto Cull finds blurry photos and groups look-alikes into sets, suggesting which to keep. Nothing is moved or deleted.",
    points: [
      "Subject focus checks sharpness on faces or the main subject; Portrait also rejects closed eyes.",
      "Review set by set with 1 to 6 photos side by side, pin the Best frame, or go full screen.",
      "Merge or split off sets as you review, and resume an unfinished cull later.",
      "Analysis stays on your device.",
    ],
    media: {
      src: "media/auto-cull.webp",
      alt: "Auto Cull's results for a burst of a small yellow bird on a branch: the bar over the grid reads 1 set, 10 to reject, with Start review and Apply, one frame marked Best, one Keep and the others Reject",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "library-index",
    guide: "library-index",
    title: "Library Index",
    lede: "Add folders to the Library Index to browse their subfolders, counts and camera details even when a drive or NAS is disconnected. Find searches it across all folders.",
    points: [],
  },
  {
    id: "statistics",
    guide: "statistics",
    title: "Statistics",
    lede: "See your cameras, lenses, settings, shooting hours, locations and keeper rates, and click any chart to filter your photos.",
    points: [],
    media: {
      src: "media/statistics.webp",
      alt: "The Statistics view showing camera, lens, exposure, time and top-image charts",
      width: 1600,
      height: 784,
    },
  },
  {
    id: "tethering",
    guide: "tethering",
    title: "Tethered shooting (Experimental)",
    lede: "Shoot from Immage over USB or Wi-Fi with live view, camera settings and focus control; new photos appear as you take them. Use a self-timer, intervals or bracketing, and frame with grids or a library photo overlay. Save a shoot as a session, or scan film and have each frame arrive converted and cropped.",
    points: [],
  },
  {
    id: "videos",
    guide: "library#videos",
    title: "Videos beside your photos",
    lede: "Browse and cull videos from folders, Immich and Immage Accelerator. Hover for a muted loop; double-click to play.",
    points: [],
  },
  {
    id: "looks",
    guide: "presets-and-looks",
    title: "Presets and 53 film looks",
    lede: "Editing presets save adjustments, darktable module presets and metadata, and apply to one photo or a whole selection in one undoable step. Looks are film emulations from João Almeida's t3mujinpack, with their own strength. Both preview live on your photo.",
    points: [],
    media: {
      src: "media/presets.webp",
      alt: "The Presets panel with its groups, and live previews of the photo for the Color Slide film looks",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "zones",
    guide: "zone-system",
    title: "The Zone System",
    lede: "See a black and white photo's tones as zones 0 to X, place them where you want them, and fine-tune any band of tones.",
    points: [],
    media: {
      src: "media/zones.webp",
      alt: "A black and white version of the Ford with the Zone System panel: a histogram of zones 0 to X and the placement curve",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "film-simulation",
    guide: "film-simulation",
    title: "Film simulation",
    lede: "Render a photo as a real film stock developed and printed on paper, from measured data, with darktable's spektrafilm.",
    points: [
      "Pick a film and paper from tiles that preview your photo.",
      "Set exposure, color, grain and halation, or save it all as a preset.",
    ],
    media: {
      src: "media/film-simulation.webp",
      alt: "The Film Simulation panel's first step, with Kodak Gold 200 picked from tiles that preview the photo",
      width: 1600,
      height: 1046,
    },
  },
  {
    id: "denoise",
    guide: "adjustments#detail",
    title: "AI Denoise",
    lede: "Denoise one RAW or a whole selection, with a before and after preview. Open the DNG again to change the amount and keep your edits.",
    points: [],
  },
  {
    id: "rename",
    guide: "library",
    title: "Rename, move and copy",
    lede: "Rename from photo information and sequence numbers, and sort into folders such as year/month/day. Edits and sidecars follow.",
    points: [],
  },
  {
    id: "advanced",
    guide: "advanced-mode",
    title: "Module order, presets and color calibration",
    lede: "Advanced mode adds darktable modules, Liquify, external raster masks, on-photo pickers and curve handles, presets, saved card layouts and module order, and profiles a ColorChecker or SpyderCheckr.",
    points: [],
  },
  {
    id: "assistant",
    guide: "ai-assistant",
    title: "Edit with an AI assistant",
    lede: "Let an assistant that supports local MCP servers, such as Claude Code, Codex CLI or Gemini CLI, edit the photo you have open. Watch each change, undo it in History, or stop it from the toolbar. Off until you turn it on.",
    points: [],
  },
  {
    id: "snapshots",
    guide: "history-and-sync#compare-snapshots-of-an-edit",
    title: "Snapshots of an edit",
    lede: "Keep a moment of an edit, compare it with where you are now, and restore it if it was better. Snapshots last until Immage closes.",
    points: [],
  },
  {
    id: "command-line",
    guide: "command-line",
    title: "Command line",
    lede: "Export photos with your presets, and save or restore Immage backups, from a script.",
    points: [],
  },
  {
    id: "edit-in",
    guide: "edit-in",
    title: "Edit In other programs",
    lede: "Send photos to PhotoCraft, Helicon Focus, Macro Studio, DxO PureRAW, or your own editor, RAW preprocessor or focus stacker. Results come back beside their originals.",
    points: [],
  },
  {
    id: "accelerator",
    guide: "immage-accelerator",
    title: "Immage Accelerator",
    lede: "Browse network shares from a shared index and cached previews, with thumbnails synced for offline use. Set it up on the NAS with one command.",
    points: [],
  },
  {
    id: "interface",
    guide: "preferences",
    title: "Menus, themes and languages",
    lede: "Menus with their shortcuts, built-in or custom themes, and English, French, German, Italian, Japanese, Portuguese or Spanish.",
    points: [],
  },
  {
    id: "export",
    guide: "export",
    title: "Export with frames and captions",
    lede: "To a folder, beside the originals or to an Immich album, as JPEG, TIFF, PNG, WebP, JPEG XL, AVIF, HEIF, OpenEXR or DNG, with sizes, file-name templates, frames, captions and a watermark. HDR in PQ or HLG for AVIF, HEIF, JPEG XL and PNG.",
    points: [],
    media: {
      src: "media/export.webp",
      alt: "The Export dialog showing format, sizing, naming and destination options",
      width: 1600,
      height: 784,
    },
  },
  {
    id: "print",
    guide: "print",
    title: "Print and soft proof",
    lede: "Print the photo or save it as a PDF, on a to-scale page in the viewer with the photo rendered in place.",
    points: [
      "Cells layout prints contact sheets.",
      "Printer ICC profiles, with Soft Proof (S) and a gamut warning.",
    ],
    media: {
      src: "media/print.webp",
      alt: "The Print panel set to Save as PDF, with the photo placed on a Letter page in the viewer",
      width: 1600,
      height: 1046,
    },
  },
];
