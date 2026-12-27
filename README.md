# WAYU travel website

React + Tailwind, hosted on GitHub Pages, with a browser admin panel at `/admin/`.

## GitHub එකට දැමීම
1. අලුත් repository එකක් හදලා මේ folder එකේ **ඇතුළේ** තියෙන හැම දේම `main` branch එකට upload කරන්න (`.github` folder එකත් ඕන).
2. Repository → Settings → Pages → Source = **GitHub Actions**.
3. Actions tab → "Deploy to GitHub Pages" → Run workflow. Site එක `https://<username>.github.io/<repo>/` හි.

Command line:
```
git init -b main && git add . && git commit -m "WAYU site"
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

## Admin panel
`https://<username>.github.io/<repo>/admin/`

Token එකක් හදන්න: GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens**
- Repository access: **Only select repositories** → මේ repo එක විතරක්
- Permissions → Repository → **Contents: Read and write**
- Expiry date එකක් දාන්න

Save කළාම `public/content.json` commit වෙලා site එක ආයෙ build වෙනවා.

### ආරක්ෂාව
- `/admin/` පිටුව ඕන කෙනෙකුට open කරන්න පුළුවන්, නමුත් token නැතුව කිසිම දෙයක් වෙනස් කරන්න බැහැ.
- Token එක කාටවත් දෙන්න එපා, code එකට දාන්න එපා. සැක හිතුණොත් GitHub එකෙන් revoke කරන්න.
- `<username>.github.io` හි තියෙන අනිත් project pages එකම origin එක බෙදා ගන්නවා. ඔබ විශ්වාස නොකරන scripts එතන host කරන්න එපා.

## Site එක live කරන්න කලින්
- [ ] Admin → Contact: WhatsApp (94XXXXXXXXX), email, phone
- [ ] Destinations: මිල ගණන් සහ ratings (දැන් තියෙන්නේ sample අගයන්)
- [ ] "Best Price Guarantee", "24/7 Support", "Special Offer" ඇත්තටම දෙනවද බලන්න
- [ ] Social links, newsletter endpoint (උදා: Formspree)
- [ ] ඡායාරූප බලලා, ඕන නම් ඔබේම ඒවා upload කරන්න (camping ඡායාරූප ඇතුළුව)

ඡායාරූප Wikimedia Commons වලින් load වෙනවා. Footer එකේ "Photo credits" link එක තියන්න (licence එකට ඕන).

## Local build
`npm install && npm run build` → `dist/`
