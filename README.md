# Cerbos Policy Viewer

A tiny Node.js app to view policies from a running [Cerbos](https://cerbos.dev) server via the **Admin API**.
This was vibe-coded using **ChatGPT-5**.

## Features

* Connect to a Cerbos Admin API instance with URL, username, and password
* List all policy IDs
* Click on a policy to view the **full policy definition** (including rules, roles, and conditions)

## Usage

```bash
# install dependencies
npm install

# run the app
node app.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

Enter your **Cerbos Admin API URL**, **username**, and **password**, then browse your policies.
