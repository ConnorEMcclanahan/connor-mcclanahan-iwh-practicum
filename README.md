# Welcome to the Integrating With HubSpot I: Foundations Practicum

This repository is for the Integrating With HubSpot I: Foundations course. This practicum is one of two requirements for receiving your Integrating With HubSpot I: Foundations certification. You must also take the exam and receive a passing grade (at least 75%).

To read the full directions, please go to the [practicum instructions](https://app.hubspot.com/academy/l/tracks/1092124/1093824/5493?language=en).

**Custom object list view (developer test account `149997376`):** https://app-eu1.hubspot.com/contacts/149997376/objects/2-258321336/views/all/list

## Custom object
This practicum uses a custom object called **Video Game Character** (`video_game_character`, object type `2-258321336`) with four properties: `name` (Name, string), `bio` (Bio, multi-line text), `franchise` (Franchise, string), and `role` (Role, string). It is associated with the standard **Contact** object, and the app reads and writes records through the HubSpot CRM v3 objects API.

> **Note on credentials:** HubSpot retired the creation of new legacy private apps on 2026-10-26, so this project authenticates with an equivalent-scope **Service Key** named `Connor's Practicum Private App` (`crm.schemas.custom`, `crm.objects.custom`, `crm.objects.contacts` — read and write). The key lives in `.env`, which is gitignored; no token is committed to this repository.

___
## Tips:
- Commit to your repository often. Even if you make small tweaks to your code, it’s best to be committing to your repository frequently.
- The subject of the custom object is up to you. Feel free to get creative!
- Create a developer test account, and keep its access token out of this repository (use the gitignored `.env` file).
- Ensure you re-merge any working branches into the main branch.
- DO NOT ADD YOUR PRIVATE APP TOKEN TO YOUR REPOSITORY. 

## Pre-requisites:
- Using [Node](https://nodejs.org/en/download) and node packages
- Using [Express](https://expressjs.com/en/starter/installing.html)
- Using [Axios](https://axios-http.com/docs/intro)
- Using [Pug templating system](https://pugjs.org/api/getting-started.html)
- Using the command line
- Using [Git and GitHub](https://product.hubspot.com/blog/git-and-github-tutorial-for-beginners)

## Requirements
- All work must be your own. During the grading process we will check the revision history. Submissions that do not meet this requirement will not be considered.
- You must have at least two new routes in your index.js file and one new pug template for the homepage.
- You must create a developer test account and link to it in your README.md file. Submissions that do not meet this requirement will not be considered.

## Running locally
1. Install dependencies with `npm install`.
2. Create a `.env` file in the project root (it is gitignored) containing:
   - `HUBSPOT_ACCESS_TOKEN` — the access token for the test-account service key described above.
   - `HUBSPOT_OBJECT_TYPE` — `2-258321336`, the Video Game Character object type.
   - `PORT` — optional, defaults to `3000`.
3. Start the app with `npm start`, or `node index.js`.
4. Open [http://localhost:3000](http://localhost:3000) to view the table, then use the "Add to this table" link to create a record.
