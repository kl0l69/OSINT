
# (アルシンク) - OSINT Aggregator

ARSIENK is an advanced web application specialized in Open Source Intelligence (OSINT) gathering, built as a client-only tool without the need for a backend server. The project aims to provide a secure and effective interface for analysts and researchers to gather publicly available information from various digital platforms.
 - [from here :](https://os1n.netlify.app/)
## Important Legal and Ethical Notice

This tool is designed **for legitimate educational and research purposes only**.
- **Responsibility**: You are fully responsible for how you use the collected data.
- **Legitimate Use**: The application must only be used to collect **publicly available information**.
- **Restrictions**: It is strictly prohibited to use this application to violate others' privacy, for harassment, or for any other illegal or unethical purposes.
- **Terms of Service (ToS)**: End users are responsible for complying with all applicable laws and terms of service of the platforms being searched.

**Any illegal use is the responsibility of the end user.**

---

## Key Features

- **Dynamic Query Generation (Dorks)**: Create advanced Google Dorks customized for each platform based on username or other identifiers.
- **Fully Browser-Based**: No search data is sent to external servers, ensuring maximum privacy and security.
- **Linux Tools Library**: Dedicated section featuring common Linux commands used in OSINT and cybersecurity with practical, copyable examples.
- **Extensible**: Flexible design allowing easy addition of new platforms and search templates via `JSON` files in the `src/data` folder.
- **Dark/Light Theme**: Modern and customizable user interface.

## Running Locally

This project is built using React + Vite. To run locally, follow these steps:

1.  **Clone the Repository:**
    ```bash
    git clone <repository_url>
    cd arsienk-project
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```
3.  **Run Development Server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```
4.  Open your browser at `http://localhost:5173` (or the port shown in the terminal).

## API Key Management

The tool may support the use of public APIs (such as GitHub API) in the future.
- **Storage**: Any API key you add will be stored **locally only** in the browser's `localStorage`.
- **Security**: These keys are never sent to any server. However, always be cautious when entering sensitive keys in any web application.

## Limitations and Backend Requirements

As this application runs entirely on the client side, it faces some natural limitations:

1.  **CORS (Cross-Origin Resource Sharing)**: The application cannot fetch data directly from most sites (like Facebook, Instagram) due to CORS security policies. The solution is to create a Google Dork and open it in a new window for the user to search manually.
2.  **Scraping**: Client-side scraping attempts are not possible and violate most websites' terms of service.
3.  **Key Protection**: Storing API keys in the browser is not 100% secure.

To overcome these limitations, a **Backend Server** could be developed to provide the following features:
- **Proxy Server**: To make requests on behalf of the client and bypass CORS restrictions.
- **Safe Scraping**: Use tools like Puppeteer or Playwright on the server to perform organized and legal scraping operations.
- **Rate Limiter**: To manage the number of requests sent to different platforms and avoid bans.
- **Key Vault**: For secure API key storage.
- **Central Database**: To store results and allow advanced analysis.

## Contact Developer

This project was developed by **Mohamed (Arsinek)**.
- **Phone / WhatsApp**: `+201141345223`
- **Email**: `ayrn194@gmail.com`
- **GitHub**: [@kl0l69](https://github.com/kl0l69)

---

