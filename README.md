# CampusJugaad 🎓

**college students, thank me later.**

36 free tools for the exact headaches of student life — exam-form photos, portal-sized PDFs, bunk maths, CGPA panic. Everything runs **in your browser**. No sign-up, no uploads, no watermarks, ₹0 forever.

## Why

Every student has opened a sketchy site at 11:58 pm to shrink a photo to "20 KB, 3.5 × 4.5 cm" before a form deadline — dodging pop-ups and paywalls. CampusJugaad puts all of that in one bookmark. Your files are processed by your own browser (Canvas API + pdf-lib), so a photo of your signature never touches a server.

## Tools

**Student life** — Exam Photo Resizer (SSC/UPSC/NEET/college presets, exact KB) · Signature Resizer · Attendance Bunk Calculator · CGPA/SGPA Calculator · Percentage Converter · Marks Needed Calculator · Citation Generator (APA/MLA) · Resume Keyword/ATS Checker · Timetable Maker · Pomodoro Timer · Stopwatch

**PDF & files** — Merge PDF · Split PDF · PDF Optimizer · Images to PDF · Compress Image to KB · Image Converter (PNG/JPG/WebP) · Image Resizer

**Everyday** — QR Generator · Password Generator · EMI Calculator · SIP Calculator · Unit Converter · Color Picker · Lorem Ipsum

**Developer** — JSON Formatter/Validator · CSV→JSON · JSON→CSV · Base64 · URL Codec · UUID Generator · Timestamp Converter · Markdown Preview · Text Diff

**Text** — Word Counter · Case Converter

Plus: `Ctrl/⌘+K` search, drag-and-drop a file to get tool suggestions, dark mode, mobile-friendly.

## Run locally

No build step. Just open `index.html`, or:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Tech

Vanilla HTML/CSS/JS (single-page app, hash routing). [pdf-lib](https://pdf-lib.js.org/) for PDFs, [qrcodejs](https://davidshimjs.github.io/qrcodejs/) for QR, [marked](https://marked.js.org/) for Markdown — all via CDN. Deployed on Vercel.

## Privacy

There is no backend and no analytics. Files are read with the File API and processed locally; downloads are generated as Blobs. The only network requests are for fonts and the three CDN libraries above.

## License

MIT — see [LICENSE](LICENSE).

Made by [Darshan Purohit](https://github.com/darshanpurohit20), final-year B.Tech IT, Mumbai.
