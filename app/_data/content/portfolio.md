# This Portfolio

The website you are looking at right now.

> Live at [hichem-bahri-portfolio.vercel.app](https://hichem-bahri-portfolio.vercel.app). The code is public on [GitHub](https://github.com/HichemBahri/portfolio).

## Why build one

A CV lists what I did. A portfolio lets someone see it: screenshots of the dashboards, the reasoning behind a design, and a way to ask questions without writing me an email first.

![The home page](/optimized/images/portfolio_1-large.webp)

## How the content works

Nothing on the site is typed into the pages themselves. Everything comes from a small set of data files:

| File | What it drives |
|---|---|
| Projects data | The project cards, the filters, the ranking on the home page and each project page |
| Experience data | The career timeline on the home page |
| About data | Every page of the About section |
| One Markdown file per project | The long write-up you are reading |

Adding a project means adding one entry and one write-up. The cards, the filters, the home-page ranking and the sitemap follow by themselves.

![Projects ranked on the home page](/optimized/images/portfolio_2-large.webp)

![The projects page with its technology filters](/optimized/images/portfolio_5-large.webp)

## An assistant that only knows what the site says

The About section includes an AI assistant. A visitor asks a question in their own words, for example what I built at GETS or when I am available, and gets an answer in a few seconds.

It works the same way as the assistant in my thesis project, on a smaller scale:

- The server gathers the text of the About pages and of every project write-up.
- That text is given to a language model, hosted on Groq, as the only source it may use.
- If a question falls outside it, the assistant says so instead of guessing.

Because the assistant reads the same files as the pages, correcting a sentence on the site corrects its answers too.

![The About section with the AI assistant](/optimized/images/portfolio_4-large.webp)

## Making it readable for everyone

The first version showed the About section as source code and the assistant as a terminal. Developers liked it; recruiters were lost. I kept the look and changed what people read:

- About pages are now plain text with headings and short lists.
- The assistant is a labelled chat with one-click example questions.
- Reading text uses a regular typeface; the code font stays only where there is real code.

## The rest

- **Career timeline** drawn as a branching line: internships on the main track, volunteering as side branches.
- **Contact form** that sends me an email, with a live preview of the message.
- **CVs** in English and Italian, one click from any page.
- **Phone layout** for every page.

![Career timeline](/optimized/images/portfolio_3-large.webp)

![A project page](/optimized/images/portfolio_6-large.webp)

![Contact page](/optimized/images/portfolio_7-large.webp)

![On a phone](/optimized/images/portfolio_8-large.webp)

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Groq (assistant), Resend (email), sharp (images), Vercel (hosting).
