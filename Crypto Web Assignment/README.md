1. Goal
      Build a small, production-like crypto dashboard that fetches live market data from the CoinGecko API and displays:
All coins overview
A Highlights section

The assignment tests your ability to design, implement, and ship a clean, maintainable, and well-documented codebase with appropriate use of design patterns. More details about functional requirements here
2. Timebox and Scope
Estimated time: 6–8 hours (spread over 2 days)
Keep the scope focused and high-quality. Depth over breadth is preferred.
3. Evaluation Criteria a.k.a. What Skills We’re Testing
Design Patterns
Choosing appropriate patterns, not over-engineering.
Applying patterns to real problems: data fetching, mapping API responses to domain models, state management, sorting/filtering strategies, modular UI composition.
Clean Code
SOLID principles, separation of concerns, small composable units.
Consistent naming, clear structure, meaningful abstractions.
Error handling, resilience, and defensive coding.
Readable tests, thoughtful folder structure, logical commit history.
Linting/formatting, documentation, and clear READMEs.
API and Data Handling
Efficient pagination/infinite scroll.
Caching, debouncing, and basic performance considerations.
Robust handling of loading, error, and empty states.
Env-driven configuration (API base URL, keys).
UI/UX
Usability, responsive layout, accessible interactions (keyboard/focus).
Clear information hierarchy, discoverable interactions.
Page Loading Time: Ensure the page loads efficiently and UX is good. 
Dev Practices
Git hygiene, small commits with useful messages.

4. Notes
Follow best practices for HTML, CSS, and JavaScript and typescript ( optional )
CSS Frameworks (Optional): You may use CSS frameworks like Bootstrap, shadCn, tailwindcss if you prefer.
Create a Reactjs App or Nextjs App. 
5. Deliverables
Source Code: Submit the complete source code for the web page in a GITHUB repo
Hosted Link: Feel free to host on an open platform like Vercel /Netlify. 
README File: Include a README file with instructions on how to set up and run your project
Tech stack and architecture overview
Design patterns used and rationale
Assumptions, limitations, and future improvements
API key instructions and .env.example (no real keys committed)

6. Interview Follow-up Prompts (We’ll discuss these if you’re shortlisted)
Why did you choose those design patterns? What alternatives did you consider?
How would you evolve this into a larger app (module boundaries, scalability)?
How would you handle real-time updates or websockets for live pricing?
How would you harden this for production (monitoring, logging, error boundaries, retries, fallbacks)?
7 . Patterns and Red Flags We’ll Watch For
Directly coupling UI components to API response shapes without adapters
No handling of loading/error/empty states
Monolithic files and god components
Copy-pasted code and inconsistent naming
Hidden API keys in repo


Functional Requirement of Assignment


A) All Coins View
Fetch and display current market data for coins.
Minimum columns:
Rank
Name and symbol (with coin icon if available)
Current price
24h price change (absolute and percentage)
Market cap
24h volume
Features:
Pagination or infinite scrolling
Search by name/symbol
Sort by price, 24h change, market cap, volume
Client-side or server-side filtering/sorting (explain choice in README)
Click a row to view basic details (lightweight detail view or modal is sufficient)
B) Highlights Section Provide at least three of the following:
Top gainers (24h)
Top losers (24h)
Highest volume
Trending coins
Your custom highlight (e.g., top by 7d performance) Each highlight should display a concise, readable summary tile/list and be easy to extend.

C) Resilience and UX States
Loading skeletons or spinners
Retry on failure with basic error messaging
Empty state messaging (no results after filtering, etc.)


API Requirements (CoinGecko)
Use CoinGecko for data.
Documentation: https://www.coingecko.com/api/documentations/v3
Recommended endpoints:
Markets (paged list with pricing/market info):
GET /coins/markets
Example query params: vs_currency=usd, order=market_cap_desc, per_page=50, page=1, price_change_percentage=24h, sparkline=false
Trending (for highlights):
GET /search/trending
Single coin (if you provide a detail view):
GET /coins/{id}
Get your API key by signing up here : https://docs.coingecko.com/docs/setting-up-your-api-key 
Note: CoinGecko may require a (free) API key depending on usage tier and endpoint. If so, use an environment variable and provide a sample .env.example.
Rate limits:
Be mindful of rate limits. Implement debouncing for search and basic caching (e.g., memoization or client cache).
Error handling:
Show user-friendly messages on API errors and log details to the console for debugging.
