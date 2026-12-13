# Contributing to SellerForge Web Tools

Contributions, bug reports, and pull requests are welcome!

## Local Development
1. Clone the repo:
   ```bash
   git clone https://github.com/zhurui231/sellerforge-web-tools.git
   cd sellerforge-web-tools
   ```
2. Run unit tests & syntax checks (requires Node.js >= 18):
   ```bash
   npm run lint
   npm test
   ```
3. Open any browser utility directly in your browser (no build step required):
   ```bash
   open tools/text-to-diagram/index.html
   ```

## Guidelines
- Keep all browser tools dependency-free and privacy-first (no mandatory sign-ups or hidden tracking).
- Add unit tests under `tests/` for any new parser, utility, or Edge worker logic.
- Ensure `npm test` and `npm run lint` pass before opening a pull request.
