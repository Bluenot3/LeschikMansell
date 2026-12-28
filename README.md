# The Leschik Family Archive

A record of the Leschik and Mansell families of Schuylkill County, Pennsylvania. The collection brings family biographies together with census schedules, military records, newspaper notices, marriage indexes and local history.

[Open the archive](https://leschik-family-archive.zenagi.chatgpt.site/) · [Family tree](https://leschik-family-archive.zenagi.chatgpt.site/#tree) · [Timeline](https://leschik-family-archive.zenagi.chatgpt.site/#timeline) · [Records](https://leschik-family-archive.zenagi.chatgpt.site/#records) · [Family keepsake](dist/Leschik-Mansell-Keepsake.pdf)

## Run locally

The complete static site is in `dist/`. From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Visit [localhost:8000](http://localhost:8000/). The site needs no build step, account, API key or database. External research links may require separate archive access.

## Contributing to the collection

Open a pull request with the proposed change and its supporting evidence. For a document, include the repository or publication, record date, page or entry number and a stable link where available. Keep the spelling used in the record, even when another source uses a different spelling.

- Add evidence and source links in `dist/archive.js` or `dist/discoveries.js`.
- Update chapters and timeline entries in `dist/chapters.js`. Each chapter contains an archival note and a list of source IDs.
- Edit family relationships and profiles in `dist/lineage.js`. Recent biographies are defined in `dist/discoveries.js`.
- Check that each edited entry opens the right records. Test the relevant branch, timeline, record search and print layout before proposing a change.

A surname match alone cannot establish a relationship. Keep unverified identifications in the research section until evidence supports a place in the tree. For living relatives, obtain permission before submitting new personal details or photographs. Pull requests and their attachments are public.

## Sources and credits

Individual entries identify the source of each record and distinguish contemporary illustrations from family photographs. Source collections and third-party material retain their respective rights and credits. Font licenses accompany the files in `dist/assets/`.
