# HDKUK Card List

A Next.js application that displays GitHub repositories for any user in a card-based layout. Users can search for GitHub usernames, view their public repositories, and filter them in real-time.

## Features

- **User Search**: Enter any GitHub username to fetch and display their public repositories
- **Real-time Filtering**: Filter repositories by name as you type
- **Fallback Handling**: If a user has no repositories or doesn't exist, it falls back to showing Vercel's repositories
- **Error Handling**: Graceful handling of API rate limits and network errors
- **Responsive Design**: Clean, card-based UI that works on all devices
- **Next.js 14**: Built with the latest Next.js features including App Router

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **API**: GitHub REST API
- **Language**: JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd hdkuk-cardlist
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Search for a User**: Enter a GitHub username in the search field and click "Search"
2. **View Repositories**: The app will display all public repositories for that user as cards
3. **Filter Repositories**: Use the repository name filter to search through the repos in real-time
4. **Clear Filter**: Click "Clear filter" to show all repositories again

## API Usage

The app uses the GitHub REST API to fetch user repositories. No authentication is required for public repositories, but be aware of GitHub's rate limits for unauthenticated requests (60 requests per hour).

## Project Structure

```
hdkuk-cardlist/
├── app/
│   ├── _components/
│   │   ├── CardItem.js      # Individual repository card component
│   │   └── CardList.js      # Main component handling user search and filtering
│   ├── _lib/
│   │   └── getRepo.js       # GitHub API utility function
│   ├── globals.css          # Global styles
│   ├── layout.js            # Root layout
│   ├── Loading.js           # Loading component
│   ├── not-found.js         # 404 page
│   └── page.js              # Home page
├── public/                  # Static assets
├── package.json
├── next.config.mjs
├── tailwind.config.mjs
├── postcss.config.mjs
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
