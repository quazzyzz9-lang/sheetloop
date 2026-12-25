# SheetLoop

An original MIT-licensed, browser-only sprite sheet builder. Extract the ZIP and open `index.html` in a modern browser supporting Canvas and createImageBitmap. No server, installation, network requests, accounts or third-party libraries are required. Files remain local. The optional Node.js test runner is not needed to use the app.

## Usage
Add PNGs (multiple selection supported). Imports are naturally sorted by filename; use Up/Down to reorder, Remove to delete, or Natural sort to restore filename order. Adding more files sorts the entire list again. Load generated example replaces the current frames with eight original orbit frames. Set columns, cell width/height and padding. Frames are drawn at native size, top-left aligned; smaller frames leave transparent space and larger frames are rejected rather than clipped or scaled. Padding is on all four sides of each cell. The sheet includes all configured columns even in a partial final row. Play/Pause previews the current order; editing FPS stops playback, so press Play again. Layout edits also stop playback and reset the preview. Export PNG and JSON without changing the layout between exports.

## Manifest v1
JSON fields: `version` (1), `width`, `height` (sheet pixels), `columns`, `rows`, `cellWidth`, `cellHeight`, `padding` (pixels), and `frames` (ordered array). Each frame contains `name` (original filename or generated name), `x`, `y` (zero-based top-left pixel coordinates in sheet), `width`, `height` (native image dimensions). Names may repeat; array index is the unique positional identifier. Rectangles are half-open: [x,x+width), [y,y+height). For index i, x=(i % columns)*(cellWidth+2*padding)+padding; y=floor(i/columns)*(cellHeight+2*padding)+padding. Sheet width=columns*(cellWidth+2*padding); height=rows*(cellHeight+2*padding). Example first frame: {"name":"orbit-1.png","x":2,"y":2,"width":64,"height":64}. The example sheet is 272 by 136 pixels.

## Limits and behavior
Maximum 256 frames, 32 MiB per input file, 4096 pixels per side for inputs and sheet, 16,777,216 combined decoded source pixels and sheet pixels (separate limits). Cell dimensions 1–4096, columns 1–256, padding 0–256, FPS 1–60; integers only. PNG signature and IHDR dimensions are checked before browser decoding. Corrupt files rejected by the browser are reported; this is not a full PNG conformance validator. Animated PNGs are not expanded into individual frames. Limits reduce memory pressure but cannot guarantee allocation success on every device. Invalid layouts disable exports. Valid files in a mixed import are retained. The checkerboard is CSS only, never exported.

## Tests
Optional: run `node tests/layout.test.js` from the extracted directory. Uses Node's built-in assertions only. Automated assertions cover layout coordinates, partial rows, natural sorting, invalid settings, frame fit, frame count, allocation bounds and PNG header validation.

Manual browser checks (not executed during creation):
1. Disconnect network, open index.html via file://, load generated example; expect 272 × 136 and eight frames.
2. Export both files; inspect PNG transparency and JSON first frame at (2,2), fifth at (2,70). Verify dimensions and colors in an image viewer.
3. Import frame10.png, frame2.png and frame1.png; verify natural order, then reorder/remove and compare exports.
4. Play at 8 FPS, pause, change to 2 FPS and play again. Check order and looping. Verify invalid FPS is rejected.
5. Set cell width below a frame width, blank columns, negative padding, and huge sheet dimensions; verify errors and disabled exports. Restore valid settings.
6. Import a renamed text file, truncated PNG, oversized PNG and a valid PNG together; verify rejected files report errors and valid files remain. Try exceeding cumulative pixel and frame limits.
7. Tab through controls, use keyboard buttons, check focus after reorder/remove, inspect narrow viewport and screen reader labels/status. Verify no network requests in browser developer tools.

## License
MIT; see LICENSE. No external assets are included.
