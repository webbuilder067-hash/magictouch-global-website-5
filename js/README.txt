# MagicTouch Public Website — Update Package

This is a **targeted update package** for the existing public website repository:
`webbuilder067-hash/magictouch-global-website-5`

## Files to replace/add
- Replace `js/main.js` with the file in this package.
- Replace `js/contact.js` with the file in this package.
- Add `js/site-manager.js` from this package.

Do not delete or replace the existing HTML, CSS, images, or logo assets.

## What this update does
- Keeps the mobile navigation and footer year behavior.
- Loads the shared image manager on every public page.
- Reads `site_settings.setting_key = public_page_images` from the existing Supabase project.
- Applies the admin dashboard image assignments for the logo and page hero images.
- Preserves the original hard-coded images if Supabase is unavailable or an image URL is blank.
- Removes the duplicate contact-form submit handler from `main.js`; `contact.js` remains the single form handler.

## Important
The Admin Dashboard stores image assignments under the `public_page_images` setting with these keys:
`logo`, `home_hero`, `about`, `services`, `how_it_works`, `contact`.

This package connects those image assignments to the public pages. It does not yet make every paragraph/headline editable from the dashboard; the existing content editor's records need agreed content keys and matching page fields before text can be safely mapped.

After replacing/adding the files, commit the changes to the existing public website GitHub repository and let the current Cloudflare Pages deployment run. Check all five pages and the contact form before connecting the custom domain.
