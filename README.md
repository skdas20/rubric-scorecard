# Rubric Scorecard

![Screenshot of the example running in the browser](docs/preview.png)

Build a weighted rubric scorecard from levels you choose and see how each criterion contributes.

[Live demo](https://skdas20.github.io/rubric-scorecard/) · [Usage guide](docs/usage.md)

## How do I try the example?

Open the demo, select **Load example**, then **Score rubric**. The sample reports 75% and shows the contribution of both criteria.

## Features

- Weighted contributions and explicit maximum scores.
- Rejects missing values, duplicate names, and out-of-range scores.
- Local processing and Markdown export with no sign-in.

## How do I run my own copy?

Use this GitHub template and clone your copy. Run `npm run build` using Node.js 24 and serve `out/` with any static server. There are no runtime packages.

## FAQ

**What are the limits?** Reports the arithmetic from your entries. It does not select grades, propose scores, or store student records.

**Where is my data sent?** Text stays in this browser tab and clears when you reload. Download a copy before leaving.

**How do I hide the credit?** Clear **Show template credit**. It also removes the credit line from future exports. Please keep it if you can.

## Built with this template

- [Official example](https://skdas20.github.io/rubric-scorecard/)

Have an adaptation to share? Open a PR with a public link and a sentence describing it.

[MIT](LICENSE)
