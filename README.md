# piXel AI

En liten webbapp med:
- AI-chatt via OpenAI API
- sparade chattar i webbläsarens localStorage
- knapp för att göra text mer naturlig
- inbyggd spelare för YouTube- och Vimeo-länkar
- animerade, färgglada fyrkantiga pixelblock

## Kör lokalt

1. Installera Node.js 18 eller senare.
2. Öppna terminalen i projektmappen.
3. Kör `npm install`.
4. Sätt API-nyckeln som miljövariabel (lägg den aldrig i `public/` eller i frontend-koden):
   - macOS/Linux: `export OPENAI_API_KEY="din-nyckel"`
   - Windows PowerShell: `$env:OPENAI_API_KEY="din-nyckel"`
5. Starta med `npm start`.
6. Öppna `http://localhost:3000`.

Valfritt: sätt `OPENAI_MODEL` om du vill använda en annan modell som ditt API-konto har tillgång till.

## Publicera

Ladda upp projektet till ett privat GitHub-repo och importera det i en Node-kompatibel host, exempelvis Render eller Railway. Lägg till `OPENAI_API_KEY` som en hemlig miljövariabel i hostens inställningar. Publicera aldrig API-nyckeln i källkoden.

## Bra att veta

- Sparade chattar ligger i webbläsaren på enheten. De synkas inte automatiskt mellan olika enheter.
- AI-användning kan kosta pengar och ha leverantörens gränser. "Unlimited" kan därför inte garanteras.
- Videospelaren bäddar in publika YouTube- och Vimeo-videor. Vissa videor tillåter inte inbäddning.
- Funktionen "Gör texten mänskligare" är ett skrivstöd. Läs igenom resultatet och se till att texten fortfarande uttrycker dina egna tankar.
