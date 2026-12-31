# Importing your own flashcards

Open **Learn → Import your own flashcards** (`/practice/cards`). Cards you import are studied on the same schedule as chapter words, and due ones appear on the Dashboard and in Smart review.

## The file

A CSV file with two columns. The page has an example you can download.

```csv
korean,english
연장,tool
"안전모","helmet, hard hat"
```

- **First line:** `korean,english` (either order, capital letters are fine). It is required, so a file with other columns is never read the wrong way.
- **One card per line.** Put a value that contains a comma in quotation marks, and write a quotation mark inside it as `""`.
- **Korean:** 1–100 characters, with at least one Hangul letter. **English:** 1–200 characters.
- **Encoding:** UTF-8. In Excel, choose "CSV UTF-8". Google Sheets and Numbers already use it.
- Semicolons or tabs instead of commas also work.
- Up to 1 MB per file and 2,000 cards of your own in total.

## What happens to each line

The file is checked on your device; it isn't uploaded. Before anything is saved, the page shows how many cards would be added and lists every line that can't be, with its line number and the reason. You then add the good ones or cancel. Empty lines are ignored.

| Line | Result |
|---|---|
| A new word | Added |
| Wrong number of columns, missing Korean or English, no Hangul, too long, a line break inside a value, or text after a closing quotation mark | Not added, listed |
| A word already in your cards | Not added, listed. The saved card, its meaning and its reviews are kept |
| A word that appears earlier in the file | Not added, listed. The first one is used |

The whole file is refused, and nothing is added, when its lines can't be trusted: not UTF-8, no `korean,english` line, a quotation mark that never closes, no cards, or more cards than the limits.

To change a meaning, remove the card and import it again; its reviews continue.

## Where cards are kept

In this browser's saved progress (`cardRecords`, since saved-data version 14) and in backups. Restoring a backup adds missing cards, including ones you removed since, and keeps the ones already here.

**Account sync.** If you are signed in, the cards are copied to your other devices, and a card you remove is removed there too. The file itself is never uploaded, only the cards. Review progress is not synced yet, so each device schedules the cards by what you studied on it.

- If two devices add the same word with different meanings, both show the one added first. Removing it removes both.
- If one device removes a word while another, not yet synced, adds it again, the new card stays.
- Two devices together can go over 2,000 cards. All are kept; you can import more once you are under the limit.

The rules are in `src/domain/words/importCards.ts`, tested line by line in `importCards.test.ts`.
