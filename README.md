# Shivaji Bojja — Portfolio

## Manning affiliate links

All Manning links on the site go through `/go/<slug>` (and `/go/manning` for the Manning home page), which adds the tracking parameters and forwards the visitor.

- `AFFILIATE_AID` and `REF_ID` are set in `src/data/bookLinks.ts`, together with each book's plain Manning URL.
- `LINK_MODE` is `"affiliate"` by default. Switch it to `"direct"` **only after Manning approves the DirectLink URLs**.
