# BugHunt -- AI Debugging Assistant

BugHunt is a web-based code debugging project with a React frontend and
a Node.js/Express backend. It provides a code editor, sends submitted
code to a backend endpoint, and displays the returned diagnostic
message.

> **Implementation note:** The current backend delegates analysis to a
> Python script. That script checks Python syntax and then attempts to
> execute the submitted code to identify runtime errors. The current
> frontend editor is configured for JavaScript syntax highlighting, so
> the frontend and backend language handling are not yet aligned.

## Features

-   Code-editing interface powered by Monaco Editor.
-   Debug action that sends code to the backend.
-   Bug report panel for displaying the returned result.
-   Python syntax checking using Python's `ast` module.
-   Runtime exception reporting from the Python analyzer.
-   Separate frontend and backend applications.

## Tech Stack

  Part                    Technologies
  ----------------------- ----------------------------------------
  Frontend                React 18, Vite, Axios
  Code editor             Monaco Editor (`@monaco-editor/react`)
  Backend                 Node.js, Express
  Cross-origin requests   CORS
  Code analysis           Python, `ast`, `traceback`

## Project Structure

``` text
BUGHUNT/
└── bughunt/
    ├── client/
    │   ├── index.html
    │   ├── package.json
    │   └── src/
    │       ├── App.jsx
    │       ├── main.jsx
    │       ├── index.css
    │       ├── components/
    │       │   ├── Navbar.jsx
    │       │   ├── CodeEditor.jsx
    │       │   └── BugReport.jsx
    │       └── pages/
    │           └── Home.jsx
    ├── server/
    │   ├── app.js
    │   ├── package.json
    │   ├── controllers/
    │   │   └── debugController.js
    │   ├── routes/
    │   │   └── debugRoutes.js
    │   └── ai/
    │       ├── bughunt_engine.py
    │       └── test_cases.py
    ├── datasets/
    │   └── bug_samples.json
    └── README.md
```

## How It Works

1.  The user enters code in the Monaco Editor.
2.  Clicking **Debug** sends a POST request to
    `http://localhost:5000/debug` with the code in the request body.
3.  Express receives the request through the `/debug` route.
4.  The controller starts the Python analyzer and passes the submitted
    code to its standard input.
5.  The Python analyzer:
    -   Parses the input with `ast.parse()` to check Python syntax.
    -   If parsing succeeds, attempts to execute the code.
    -   Returns a syntax-error message, runtime-error message, or
        success message.
6.  The frontend displays the returned text in the Bug Report panel.

## Requirements

Install the following before running the project:

-   Node.js and npm
-   Python 3
-   A web browser

The server's `requirements.txt` is currently empty, so no Python
packages are listed there. The analyzer uses Python standard-library
modules.

## Installation and Setup

### 1. Clone the repository

``` bash
git clone https://github.com/Harsh-Kumar05/BUGHUNT.git
cd BUGHUNT/bughunt
```

### 2. Install frontend dependencies

``` bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal from the `bughunt` directory:

``` bash
cd server
npm install
```

Make sure the `python` command is available in your terminal. On some
systems, you may need to change the backend controller to use `python3`
instead.

## Run the Project

Start the backend first:

``` bash
cd bughunt/server
node app.js
```

The backend listens on:

``` text
http://localhost:5000
```

Then start the frontend in a separate terminal:

``` bash
cd bughunt/client
npm run dev
```

Open the local URL printed by Vite in your terminal (typically
`http://localhost:5173`).

## API Endpoint

### Debug submitted code

**Endpoint:** `POST /debug`

**Local URL:** `http://localhost:5000/debug`

**Request body:**

``` json
{
  "code": "print('Hello')"
}
```

**Response format:**

``` json
{
  "result": "No syntax or runtime errors found. Code looks good!"
}
```

The `result` value contains the text returned by the Python analyzer.

## Current Limitations and Important Security Note

-   The Python analyzer uses `exec()` to run submitted code. **Do not
    expose this application to untrusted users or run it with sensitive
    system access.** Arbitrary submitted code can access or modify
    resources available to the process. A secure implementation needs
    isolated execution (for example, a properly configured sandbox or
    container with strict resource and network restrictions).
-   The editor is currently configured with JavaScript language
    highlighting, while the backend analyzer uses Python's parser and
    runtime. Python code is therefore the language supported by the
    current analysis engine; JavaScript debugging is not implemented by
    this backend.
-   The analyzer performs syntax checking and execution-based error
    reporting. It does not currently use an AI model to explain bugs or
    generate code fixes.
-   The `test_cases.py` file contains a placeholder test-case generator;
    it currently returns an `assert True` template rather than
    generating meaningful tests.
-   The sample dataset contains one Python example and is not currently
    used by the debugging flow.
-   The frontend does not currently show dedicated loading or error
    states for failed API requests.

## Possible Future Improvements

-   Add a language selector and matching analyzers for Python and
    JavaScript.
-   Replace direct execution with a secure sandbox.
-   Add AI-powered explanations and suggested fixes.
-   Generate meaningful test cases from submitted code.
-   Add loading indicators and user-friendly API error handling.
-   Add automated tests for the frontend, API, and analyzer.
-   Add environment-based configuration for the backend URL.

## Author

**Harsh Kumar**

GitHub: [Harsh-Kumar05](https://github.com/Harsh-Kumar05)

## License

No license file was included in the provided project files. Add a
`LICENSE` file if you want to define permissions for using, modifying,
and distributing this project.
