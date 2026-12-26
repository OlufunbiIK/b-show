# Oh Baby! · Gender reveal invite (Eventlybuilt)

Next.js 16 · GSAP + ScrollTrigger · Motion

## Run
```bash
npm install
npm run dev     # http://localhost:3000
```

## Where to edit
- **Names, date, venue, programme, menu, gifts copy:** `app/markup.ts`
- **The answer (girl or boy) and party time:** top of `public/invite.js` (`GENDER`, `PARTY`)
- **Gift list:** `GIFTS` in `public/invite.js`
- **Colours and fonts:** `:root` in `app/globals.css`
- **Images:** `public/img`

## Note
Votes, gift claims, messages and voice notes are saved in each guest's own browser
(localStorage) for this showcase. For a real client, connect them to a database
(e.g. Supabase) so the couple sees everyone's entries.
# b-show
