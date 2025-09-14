# Deluxe Admin App

## Overview
The Deluxe Admin App is a web application that allows users to log in using their Google accounts. Upon successful login, users are welcomed to the Deluxe Admin interface.

## Features
- Google authentication for secure login.
- User-friendly interface with a welcome message after login.
- Redirects users to the appropriate pages based on authentication status.

## Project Structure
```
deluxe-admin-app
├── src
│   ├── components
│   │   ├── Login.tsx
│   │   └── Welcome.tsx
│   ├── pages
│   │   ├── Home.tsx
│   │   └── AuthCallback.tsx
│   ├── utils
│   │   └── googleAuth.ts
│   └── types
│       └── index.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd deluxe-admin-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Start the development server:
   ```
   npm start
   ```
2. Open your browser and go to `http://localhost:3000` to view the application.

## Google API Setup
To enable Google login functionality, you need to set up a project in the Google Developer Console and obtain the necessary credentials. Follow these steps:
1. Go to the [Google Developer Console](https://console.developers.google.com/).
2. Create a new project.
3. Enable the Google API for authentication.
4. Create OAuth 2.0 credentials and configure the redirect URIs.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.