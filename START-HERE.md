# Run the new Be Brave site on your computer (Windows)

You need Node.js 20 or newer (`node -v` in PowerShell to check).

1. Unzip `beebrave-web.zip` somewhere, e.g. `Documents\beebrave-web`.
2. Images: extract `Downloads\beebrave-uploads.zip` into `beebrave-web\public\wp-content\uploads\`
   (you should end up with `public\wp-content\uploads\2026\...` and `...\uploads\beebrave-qr\...`).
3. Open PowerShell in the `beebrave-web` folder and run:

   ```
   npm install
   npm run dev
   ```

4. Open http://localhost:3000 — English version at http://localhost:3000/en/

No database is needed to preview: without `DATABASE_URL` the site uses the content in
`src/content/seed.ts` (same content the database will start with). Forms work too; CVs
are saved to `storage\cv\` and messages are only logged in the terminal.

Pages worth checking:
- http://localhost:3000/experts/aide-kerimova/  (QR certificate URL format)
- http://localhost:3000/kuki-siyaseti/ , /mexfilik-siyaseti/ , /istifade-sertleri/
- Resize the browser or use DevTools device mode (Ctrl+Shift+M) for mobile.

When you're happy: `git push origin main` (the commits are already in the repo).
