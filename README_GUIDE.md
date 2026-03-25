# Daniel's Computer - Guide til tilpasning

Dette projekt er en simuleret computer til et murder mystery-spil. Det er bygget i ren HTML, CSS og JavaScript.

## Mappestruktur
- `index.html`: Hovedfilen med strukturen.
- `css/style.css`: Design og Mac-æstetik.
- `js/script.js`: Al logik, passwords og fil-indhold.
- `assets/`: Her skal du placere dine egne billeder.
  - `backgrounds/`: Baggrunde til låseskærm og skrivebord.
  - `profile/`: Profilbillede af Daniel.
  - `receipts/`: Screenshots/billeder til Receipts-mappen.
  - `images/`: Almindelige billeder.

## Sådan ændrer du indholdet

Alt indhold styres fra toppen af `js/script.js`.

### 1. Ændring af passwords
Find `CONFIG` objektet i starten af `js/script.js`:
```javascript
const CONFIG = {
    loginPassword: "password123", // Ændr password til låseskærmen her
    archivePassword: "geheim",      // Ændr password til den låste mappe her
    userName: "D1NI5L",
    profilePic: "assets/profile/daniel_profile.png",
};
```

### 2. Tilføjelse af egne billeder
1. Læg dine billedfiler ind i de relevante mapper under `assets/`.
2. I `js/script.js` finder du `FILESYSTEM` objektet.
3. Opdater `src` stien for det billede, du vil ændre:
```javascript
{ name: "anne_amalie.png", type: "image", src: "assets/receipts/dit_eget_billede.png" },
```
*Hvis billedet ikke findes på stien, vil appen automatisk vise en placeholder med filnavnet.*

### 3. Ændring af tekst (Noter)
Find den relevante fil i `FILESYSTEM` og ret i `content` feltet:
```javascript
{ name: "notes.txt", type: "text", content: "Skriv din egen tekst her..." },
```

### 4. Ændring af baggrundsbilleder
Gå til `css/style.css` og find sektionerne for `#lock-screen` og `#desktop`. Ret URL'erne:
```css
#lock-screen {
    background-image: url('../assets/backgrounds/lock_bg.jpg'), ...;
}
#desktop {
    background-image: url('../assets/backgrounds/desktop_bg.jpg'), ...;
}
```

## Tips til spillet
- **Receipts** er den vigtigste mappe. Sørg for at lægge de mest spændende spor her.
- Den **låste mappe** (Archive) i Receipts kræver en ekstra kode, hvilket kan være en belønning for at finde et hint et andet sted i spillet.
- Appen er designet til at køre direkte i en browser. Du skal bare åbne `index.html`.
