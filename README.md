# Writing Quote Calculator

A small web tool that estimates a quote for a writing project based on word count, rush delivery, and revisions.

## Live demo

[Writing Quote Calculator](https://writing-quote-calculator.vercel.app/)

## How the quote is calculated

- Base price = words / 1,000 × rate per 1,000 words.
- Rush fee = a percentage of the base price when rush delivery is on.
- Each revision beyond the free ones adds a percentage of the base price.

The defaults are Rp 50.000 per 1,000 words, a 30% rush surcharge, 2 free revisions, and 10% per extra revision. All values can be changed in the form.

Example: 5,000 words, rush on, and 4 revisions requested = base Rp 250.000 + rush Rp 75.000 + extra revisions Rp 50.000 = total Rp 375.000.

## Built with

Next.js, TypeScript, and Tailwind CSS. No backend or database; all calculations run in the browser.

## Run locally

```bash
npm install
npm run dev
```

## Author

[Wian Astrillia](https://belleian.vercel.app)
