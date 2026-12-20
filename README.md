# MOD STUDIO X VIDEO

Desktop video editor built with Electron, React, TypeScript and Vite.

## Current capabilities

- Import video and audio files into a project.
- Multiple independent video and audio tracks.
- Timeline clip positioning, drag-and-drop between compatible tracks, edge trimming, split, snapping and ripple delete.
- Undo/redo for timeline edits and keyboard shortcuts.
- Sequential video preview synchronized to the timeline playhead.
- Voiceover recording while watching the video, with pause/resume, independent takes, and replacing a selected take from the playhead while preserving audio before/after the retake.
- Automatic project version history with up to eight recent timeline snapshots and one-click restore.
- Per-clip playback speed, volume and mute; track volume and mute.
- Text overlays with timed visibility.
- Import and export timed subtitles in SubRip (`.srt`) format; imported subtitle cues become editable text overlays.
- Per-clip color grading controls for brightness, contrast, and saturation, applied in preview and FFmpeg export.
- Preview color effects: monochrome, warm tone and vivid saturation.
- Fade-in/fade-out transitions on video and audio clips.
- Circle and rounded masks in preview and MP4 export.
- Native project save/open using `.msxv` files.
- Automatic local session snapshots with recovery of the latest autosaved project on desktop restart (media paths must remain available).
- MP4 export through bundled FFmpeg, with selectable 720p, Full HD, 2K and 4K output and 24/30/60 FPS.
- Export mixes audio from video sources and separate audio/voiceover clips.
- Separate WAV audio export mixes enabled timeline audio and source-video sound, respecting timing, speed, volume, mute and fades.
- Voiceover takes can carry correction comments saved with the project and shown on the timeline.

## Build

Requirements: Node.js 20+ and Windows for the installer build.

```bash
npm install
npm run dev:electron
npm run build
```

The GitHub Actions workflow builds the Windows x64 NSIS installer and uploads it as the `MOD-STUDIO-X-VIDEO-Windows` artifact.

## Current limitations and verification notes

- The preview composites overlapping video clips from multiple tracks and synchronizes playback to the timeline.
- Nested sequences are supported in the project model, preview and export expansion. Deeply nested projects and complex mixed-track timing still need real-project testing.
- Voiceover recording supports recording while watching the preview, pause/resume, independent takes, replacing a selected take from the playhead, per-clip volume and correction comments.
- Motion tracking is a local frame-template matcher that creates manual motion keyframes. It is not semantic object recognition and can drift when the subject changes appearance, becomes occluded, or leaves the search area.
- MOD AI provides Whisper transcription and a project-aware editing assistant after the user configures their own OpenAI API key. Provider usage may incur separate charges.
- Export includes MP4/MOV options and a ProRes 4444 alpha mode. Alpha, overlap transitions, complex masks and Bézier filter expressions should be checked with representative source footage before relying on them in a final production.
- Project files store absolute media paths. Keep source media available when reopening a project on another computer; missing-media relinking skips ambiguous duplicate filenames rather than guessing.
- The build pipeline verifies TypeScript compilation, Vite bundling and Windows installer packaging. It does not replace hands-on playback and export testing in the installed Windows application.


## Advanced editing tools

- Animated transform keyframes for video clips: position, scale, and opacity, with interpolation in preview and MP4 export.
- Import `.cube` 3D LUT files and apply them to selected clips during MP4 export.
- Timeline markers with correction notes, restored with autosave and project files.
- Replace/relink an imported media file without rebuilding the timeline.
- Starter title templates for intro, Shorts, and cinematic projects.
- Separate voiceover takes are added as independent clips on the audio timeline.

Automatic object recognition/tracking and provider-backed AI features are not enabled; the animation panel supports manual motion keyframes.

## Project formats and templates
- Choose 16:9, 9:16 (Shorts/Reels), 1:1, 4:5, or 4:3 output aspect ratios; the preview follows the selected format.
- Project aspect ratio is saved in project files, autosave, and version history.
- Starter project templates add timed title sequences and timeline markers for YouTube, Shorts/Reels, square posts, and social stories.


## Bulk editor upgrade (in progress)
- Multi-select timeline clips with Shift-click, group/ungroup clips, move a selected group together, and delete selected clips together.
- The selected project aspect ratio is also persisted as a local preference between launches.
- AI object recognition, speech transcription, automatic pause removal, and provider-backed generation remain unavailable until a real model/provider is configured. These are not represented as working features.


## Дополнительные инструменты
- Поиск импортированных медиафайлов по названию.
- Копирование и вставка набора визуальных эффектов и переходов между клипами.
- Автовыравнивание выбранных клипов подряд без промежутков.
- Полноэкранный режим предпросмотра.
- Дополнительный контейнер экспорта MOV (H.264/AAC); MP4 остаётся форматом по умолчанию.

- Per-clip audio export processing: bass/treble EQ, compressor and FFmpeg noise reduction.
- Video export can be saved as MP4 or MOV.
- Saving over an existing project creates a neighboring `.bak` copy first.

Audio EQ, compressor and noise-reduction switches are per-clip export filters. They are not live monitoring effects. Automatic CV object tracking, nested sequences, editable Bézier animation curves, true export queue, transparent video output, AI transcription, and AI-assisted editing still require additional implementation and/or external model integration; they are not claimed as completed in this release.


## Расширение монтажных инструментов
- Очередь экспорта: несколько заданий с разными разрешениями и MP4/MOV выполняются последовательно, с отдельным диалогом сохранения для каждого файла.
- Дополнительные фильтры: cinematic, vintage, мягкое размытие, резкость и ночной тон.
- Дополнительные маски: эллипс, левая и правая половины кадра.
- Новые инструменты требуют проверки на реальных исходниках после сборки; nested sequences, AI/CV tracking и редактируемые кривые анимации остаются отдельными крупными задачами.

- Workspace presets: standard, expanded preview, and expanded media library; the media bin has All/Video/Audio folder filters and filename search.


## Audio workflow additions
- Audio waveform overview for the selected audio clip, decoded locally in the editor when the browser can read the source media.
- Optional automatic music ducking: during export, non-voiceover audio clips are reduced to 28% while clips named as voiceover are active, with a short lead-in and tail. Toggle it in the Sound panel. This is an export mix feature, not live monitoring.

- Optional transparent-background export to MOV using ProRes 4444 with an alpha channel; enable it in the export toolbar. This mode is larger than H.264 and is intended for compositing workflows.


## Keyframe editing upgrade
- Select existing keyframes from a visual keyframe strip and edit their timeline time, X/Y position, scale, opacity and easing curve.
- Update an existing keyframe in place, move it in time, create additional frames, or remove selected frames.
- This is a manual keyframe editor; automatic object tracking still requires a CV model and is not claimed as implemented.


## Advanced masks, chroma key and audio safety
- Added top/bottom half, diamond, triangle and star alpha masks alongside circle, ellipse and rounded masks.
- Chroma key now supports a chosen key color, similarity and edge blend settings in the FFmpeg export pipeline.
- Added an optional audio peak limiter to video and WAV export processing.
- Mask preview is available in the editor; chroma key quality is evaluated in exported output rather than represented as a fake real-time preview.


## Transition library and timeline distribution
- Added selectable fade-in/fade-out transition presets and per-edge duration controls for the selected clip.
- Added equal-gap distribution for multiple selected clips, alongside contiguous auto-alignment.
- The transition library currently provides clip-edge fades; overlap-based transitions such as true cross-dissolve and wipe are still future work.


## Spectrogram and custom animation curves
- The selected audio clip now displays a locally calculated frequency spectrogram alongside its waveform. Analysis is performed in the renderer using decoded audio samples; no media is uploaded.
- Keyframe easing includes editable cubic Bezier Y handles in addition to linear and standard ease presets. The same curve is used in preview and FFmpeg export interpolation.
- The WAV export path now applies the optional peak limiter, matching the video export path.

## Remaining advanced systems
- Nested sequences, model-backed automatic object tracking, provider-backed AI editing/transcription, full matte spill suppression, and true multi-track transition presets are not claimed as complete in this build. They require additional project/render pipeline work or an explicitly configured model provider.


## Overlap transitions and media folders
- The transition panel applies Cross Dissolve, Wipe, Slide, and Zoom to exactly two selected video clips by creating a real timeline overlap. Dissolve uses alpha fades; Wipe uses a time-varying alpha matte; Slide animates the incoming layer; Zoom scales the incoming layer during its transition.
- User-created media-bin folders can be created and assigned to individual imported assets. Folder definitions persist locally and each clip's assigned folder is stored in project/autosave data.


### MOD AI integration
- Whisper speech recognition can generate timeline subtitles from the selected clip.
- The MOD AI editing assistant can inspect a compact project timeline summary and answer editing questions.
- Requires a user-provided OpenAI API key. The desktop app stores the key encrypted using Electron `safeStorage`; API usage is billed by the provider separately.

- Transitions include an alpha dissolve that composites over the previous clip when timeline clips overlap.
- Bezier animation now exposes all four cubic control coordinates (X1/Y1/X2/Y2), a curve preview, and matching FFmpeg export interpolation.
