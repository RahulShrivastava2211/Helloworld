# Hello World App

A simple web application that displays a button. When clicked, it prompts for a name and fetches its meaning from the Behind the Name website.

## Usage

1. Open `index.html` in a web browser.
2. Click the "Press me" button.
3. Enter a name when prompted.
4. The app will display the meaning of the name.

## Running Locally

To avoid CORS issues with the fetch request, serve the files from a local server:

- Install Node.js if not already installed.
- Install http-server: `npm install -g http-server`
- In the project directory, run: `http-server`
- Open `http://localhost:8080/index.html` in your browser.

## Files

- `index.html`: The main HTML page.
- `hello.js`: The JavaScript code for the app.