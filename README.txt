WAYU - ready-to-upload version

1. මේ folder එකේ ඇතුළේ තියෙන හැම දේම GitHub repo එකක main branch එකේ root එකට upload කරන්න.
   (index.html එක repo එකේ මුලින්ම තියෙන්න ඕන)
2. Settings > Pages > Source = "Deploy from a branch" > main > / (root) > Save
3. Site: https://<username>.github.io/<repo>/
   Admin: https://<username>.github.io/<repo>/admin/

Admin token: GitHub > Settings > Developer settings > Fine-grained tokens
  - Only select repositories: මේ repo එක විතරක්
  - Contents: Read and write
  - Expiry date එකක් දාන්න. Token එක කාටවත් දෙන්න එපා.

Admin එකෙන් Save කළාම content.json වෙනස් වෙලා, විනාඩි කිහිපයකින් site එක update වෙයි.
Design/code වෙනස් කරන්න නම් source project එක (wayu-website.zip) ඕන.
