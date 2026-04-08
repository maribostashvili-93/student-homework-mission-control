# HTML დავალებების რეპო

ეს რეპო გამოიყენება HTML/CSS დავალებების, ინსტრუქციების და სტუდენტური პლატფორმის ასატვირთად.

## რა არის აქ

- `index.html` — მთავარი ქართული dashboard
- `assignment.html` — კონკრეტული მისიის დეტალები
- `data.js` — ყველა დავალება, ტექსტი, ქვიზი და რესურსი
- `styles.css` — ვიზუალი
- `script.js` / `assignment.js` — ინტერაქტივი
- `homework-*` — თვითონ დავალებების საქაღალდეები

## როგორ ავტვირთო GitHub-ზე

1. GitHub-ზე შექმენი ახალი repository
2. ტერმინალში გაუშვი:

```bash
git remote add origin <შენი-repository-url>
git add .
git commit -m "Initial course dashboard"
git branch -M main
git push -u origin main
```

## როგორ დავამატო ახალი დავალება

ახალი მისია ემატება `data.js` ფაილში `missions` მასივში.

## იდეა

ეს პლატფორმა უნდა იყოს სტუდენტებისთვის მარტივად გასაგები, ქართულენოვანი და ვიზუალურად მოტივაციური.
