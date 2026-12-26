# Project visual sources

Project previews use existing public project material. Local copies are resized or transcoded for delivery, without adding results or changing the depicted behavior. Most videos start on request. The silent BVI highlight plays in view unless reduced motion is enabled. Original project rights and credits remain with their authors.

| Local media | Source |
| --- | --- |
| go2-lio | https://github.com/user-attachments/assets/c56ca79e-c744-48f7-a4ca-7d35727373a3 (Go2-Adaptive-LIO README GIF) |
| go2-rl | https://github.com/user-attachments/assets/186bece2-4a38-41b8-bb13-f0847ca28e86 (Unitree-Go2-Adaptive-RL README GIF) |
| warehouse | https://github.com/user-attachments/assets/6b9a3e39-13b4-4178-8c05-d5df72ebe63b |
| pan-agent | https://github.com/pym96/Pan-agent/releases/download/v0.1.0/pan-agent-demo.mp4 |
| msr | https://github.com/SparklingPumpkin/MSR-3D/tree/main/docs/assets/clips (`bench-orange-cat.jpg` and `.mp4`) |
| pca | Bilibili BV13bsVzMEAB cover, https://i0.hdslb.com/bfs/archive/6ccc1e91f743e267abe03351b7f73983d32e559e.jpg |
| matrix | Screenshot rendered from https://github.com/pym96/matrix (`index.html`, `matrix.js`, `IMG_0992.JPG`) |
| horizon | Screenshot of this site's renderer, adapted from SiddDevZ/horizon (MIT; license retained) |

The Pi Agent Platform diagram summarizes its documented workflow. The skills section uses readable prose and links to design reasoning and regression practices; it does not use a generated diagram.

## Mathematical visualization additions

- `rotation.webp`: repository README screenshot, https://github.com/user-attachments/assets/b588e0e5-5507-4037-8046-28c1ec8416de, from `pym1900/roation_matrix_turorial` (reviewed at `672fa7fe8f108b29a68abe242cae3a02a2d896e0`). Resized to 1280px and encoded as WebP.
- Bilibili and Xiaohongshu profile URLs were provided by the owner. Their feed contents were not available during this update; no titles, metrics, or video links were inferred from those feeds.

## Published Bézier tutorial

- `bezier-published.mp4`: the owner's full published tutorial, https://www.bilibili.com/video/BV1MkVwzzECU/ (title: 自动驾驶中的路径生成基础——多段贝塞尔曲线; owner mid 496878537, matching the supplied profile). Public playback copy at 640×360, 172.853 seconds, original audio retained. Remuxed with faststart; not re-edited or upscaled. Higher-resolution viewing links to Bilibili.
- `bezier-published.webp`: the video's actual cover, https://i0.hdslb.com/bfs/archive/0ede58f5e2adbfa22be1401095f521f0352b4b82.jpg, scaled to 1280px and encoded as WebP.
- Replaces the earlier source-rendered `ComplexBezierScene` preview. The linked animation repository remains the source-code entry.

## MA Sentry

- `ma-sentry.webp`: the existing ROS data-flow diagram in the project README, https://github.com/pym96/MA_Sentry/assets/105438207/6373742c-4ca8-4d8a-8e34-64be34388b41. Converted to WebP at its original size.
- The source link targets `final`, as recommended by the README. Team and upstream credits are preserved in the project notes.
- The secondary link opens the README’s short RViz recording. No claim of a full autonomous run is made from that clip.

## Sentry mapping, ASCII cube, and team training update

- `ma-sentry-mapping.mp4` / `.webp`: the 3.32-second README recording at https://github.com/pym96/MA_Sentry/assets/105438207/54a1b719-e381-4962-ab62-0fa8ce5e9e83. Web transcode at 1280px; audio omitted; poster at 2 seconds. Replaces the architecture image as the main project visual.
- `ascii-cube.mp4` / `.webp`: captured stdout from an actual eight-second run of `pym1900/cc_geometry/rotation_cube.cc`, compiled unchanged with `clang++ -std=c++11 -O2`. Complete output frames are rendered with Menlo on a dark background, using fixed bounds across the recording to center the cube. Original frame order and approximate recording duration are retained. This is executable output, not an independently recreated animation.
- `ma-training.png`: the exact image supplied by the owner in this conversation, unmodified; visible original `void_ccc` attribution retained. The full-resolution file is linked from the preview. It is presented as reference material, not claimed as original artwork.
- Rotation Matrices and Matrix entries are replaced by MA Training and ASCII Rotation Cube.

## November 23 current-project refresh

- `pan-agent-markdown.mp4` / `.webp`: https://github.com/pym96/Pan-agent/releases/download/v0.1.5/pan-agent-markdown-live.mp4, 28.9 seconds, remuxed for faststart; poster at 18 seconds. The v0.1.5 media release records runtime v0.1.4, not the current npm release. Original timing is preserved. See `docs/demo/tui-release56/MARKDOWN-LIVE.md` for the live Kimi Code recording scope.
- Pan description follows the README's npm 0.1.10 release; 0.1.11 remains explicitly a source candidate.
- Pi schematic and copy reflect the optional inference/vLLM path. Evidence source: `docs/evidence/pi-vllm-serve-20261111/README.md`; November 14 profiles have stage reviews while final exact-SHA acceptance remains pending. No performance or production-capacity claim is added.

## December 14 public-release refresh

- `bvi-comparison.jpg`: unmodified Figure 4 from https://github.com/pym96/BVI/blob/8de85338759faf443354773026b6d884be7ef3fe/docs/bvi-comparison.jpg. Public paper results, not a new local rendering. Replaces the private-code placeholder; full-resolution image is linked.
- BVI README now links the paper, public code, per-scene scores and training instructions.
- Pan Agent npm registry reports 0.1.11; the older recording and its version attribution remain unchanged.
- MSR-3D README reports code v1.2.0 with data v1.1.0. Pi integration evidence still marks final exact-SHA acceptance pending.
- Skills descriptions follow the current public library, including optimization-review and executable-contracts. About interests follow the GitHub profile README.

## December 24 · Pan Agent screenshot support

- The owner's Pan-Agent-Homepage-20261224 handoff supplies the five original files under `public/media/pan-agent/`. The MP4, cover, English transcript, on-screen poster and print PDF match the delivery checksums. The Chinese transcript is a translation for this site.
- The silent 44-second illustration uses scripted model replies and real local tools in its offline task. The separate screenshot example at 00:29 targets [the merged revision](https://github.com/pym96/Pan-agent/pull/268), not npm 0.1.14. The timings and controls follow the delivered HTML player. The new video replaces the historical Markdown clip on the project card.
- [Test results](https://github.com/pym96/Pan-agent/issues/266#issuecomment-8028793069) and [hosted CI](https://github.com/pym96/Pan-agent/actions/runs/51557316271) refer to the source change. The video illustrates the interaction and does not document live provider calls.

## December 24 · Pan Agent SQLite recovery

- The 67-second silent film “Where are the other six?”, poster and English transcript in `public/media/pan-agent/recovery/` come from the owner's Pan-Agent-Recovery-20261224 handoff. The Chinese transcript and chapter labels are translations. Chapter times follow the supplied chapters.json.
- The film combines animation with excerpts from [one Pan v0.1.0 run](https://github.com/pym96/Pan-agent/blob/e2dc3756def497df9c182824188444be20fe125e/docs/evidence/tui-release56/HARBOR-COMPLETED.md) using Kimi Code k3-256k and external Docker tools. All seven checks refer to [db-wal-recovery by Xiangning Lin](https://github.com/harbor-framework/terminal-bench-2/tree/main/db-wal-recovery) (Apache-2.0). The film is edited for time.
- Quick Start retains the original 44-second hello.js demo and its own chapter markers.

## December 25 · Pan Agent · The $42 retry

- The supplied Pan-Agent-Live-20261225 package provides the silent 89-second pan-retry.mp4, cover.jpg and English transcript in `public/media/pan-agent/retry/`. The 14 chapter starts, titles and summaries come from chapters.json. The Chinese text is a translation. The separate 4K poster uses frame 369 of Ryan Pan’s revised motion poster and illustrates the outcome with synthetic receipts.
- [Pan source build e2dc375](https://github.com/pym96/Pan-agent/tree/e2dc3756def497df9c182824188444be20fe125e) with Kimi Code generated both patches. An external script relayed the screenshot finding into a coding task, restarted Pan after an interruption and supplied the concurrency error from the independent test. The tests ran separately. The simulated ledger used no real payment service or customer records.
- On Node 26.7.0 the original, first and second versions passed 2/8, 8/8 and 8/8 checks respectively. The extra two-process probe reproduced error 2067 on the first patch. Both calls succeeded and stored one $42 event on the second patch. The race depends on scheduling. The video shows an edited run. The previous SQLite recovery film and Quick Start remain available in Projects.

## December 26 · BVI, AAAI-27 poster v1

- The author’s BVI-AAAI27-Review-01 preview and single-page A0 PDF are unmodified copies from poster run 20261225T110308Z-21c7fc87. The BVI repository hosts the preview and PDF together. Poster v1 describes the research and remains a draft for print purposes.
- The comparison uses the original 1600 × 1036 Garden evaluation PNGs from the poster assets. Both show held-out view DSC07988 from independently trained models. CSS exposes the same 420 × 230 region at (300, 180) on each render, matching the brick and ivy inset. The poster’s separate training decomposition shows the magnitude of each RGB residual channel at 3× gain for visibility.
- The 13-scene mean gives every scene equal weight. At 1× training and 2× rendering before downsampling, the mean VGG-LPIPS for MeshSplatting 4M is 0.329 and for BVI is 0.260. Relative reduction is (0.329 − 0.260) / 0.329 ≈ 20.97%, rounded to 21%. See [Table 1 of the paper](https://arxiv.org/abs/2612.14535). Figure 4 remains linked separately.

## December 26 · BVI Garden films

The [repository poster](https://github.com/pym96/BVI#aaai-27-poster) and the website PDF use the same original. The profile now opens with video. Both silent H.264 files use the five-shot Garden assembly (garden-v4-r2, 1280 × 720 delivery at 30 fps).

- `garden.mp4` is a 16-second edit. The accelerated training replay gives way to a wipe of the final RGB residual magnitude at 3× gain over the combined view. The moving split compares MeshSplatting 4M on the left with BVI on the right at matching camera poses. Both use identical 16:9 framing through the 2.2× push into the brick and ivy detail. The closing shot pulls back to the BVI view. The WebP cover comes from 7.8 seconds.
- `garden-full.mp4` preserves the original 45 seconds, timings, training steps, labels and camera comparisons. The full film and the original comparison PNGs load only when selected. The 21% result refers to the 13-scene evaluation above, independent of the video crop.
