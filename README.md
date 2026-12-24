# Word Search Generator

Turn your own word list into a printable word search puzzle with an answer key. Choose the grid size and directions, hide a message, and print or download a PNG.

**[Try the live online demo](https://xnian.app/generators/word-search/?utm_source=github&utm_medium=referral&utm_campaign=word_search)**

## Run locally

Download this repository, extract it, and serve its directory with Python 3.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. Keep all repository files together. The application is ready to use without a build step. A current browser is required. Camera and microphone tools require browser permission and a secure origin such as localhost or HTTPS. Video features depend on browser codec support and available memory.

## Source

- index.html contains the English interface.
- app.js contains the readable application logic and bundled dependencies.
- styles.css contains the responsive styling.

## Privacy

Files are processed on your device. The standalone tool contains no analytics or upload endpoint. Demo links open XNian Studio with GitHub referral parameters.

## How to make a word search

1. **Enter a title and your words.** Use one word per line, up to 30 words. The grid works best with words of three to twelve letters.
2. **Choose the grid and the directions.** Pick a size from 10 × 10 to 20 × 20 and decide whether words may run across, down, diagonally, and backwards. You can also add a hidden message, which is written into the unused squares from the top left.
3. **Press Make puzzle and print.** The preview shows the puzzle page and the answer page exactly as they print. Use Print or save as PDF for paper, Download PNG for an image, or Copy link to share the same puzzle.

## Frequently asked questions

### Why are some words missing from my puzzle?

The page lists every word that did not fit. Short words fit almost anywhere, but long words need free space. Make the grid larger, allow more directions, or remove a few words. Words longer than the grid cannot be placed at all.

### How does the hidden message work?

After the words are placed, the letters of your message fill the empty squares one by one, row by row from the top. The message is not part of the word list, so players only find it when they read the leftover letters. The answer page shows the message.

### Can two people get the same puzzle from a link?

Yes. A copied link contains the words, the settings, and a seed. Opening the link rebuilds exactly the same puzzle, with the same letter fill, on any device.

### Can I make a puzzle in another language?

Yes. Keep the letters of your language in the words, and the empty squares are filled with letters from your own list, so the grid looks natural.

### Are the puzzles free to print for a class?

Yes. There is no limit and no account. Puzzles are made in your browser and your word list never leaves your device.

## License

MIT © 2026 MZCretin. See [LICENSE](LICENSE).
