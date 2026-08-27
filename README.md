# CITS3200_TEAM_20 

Oceans Institute Member Expertise Inventory - Data Integration and Display

| Name   | Github       | Student Number |
|--------|--------------|----------------|
| Jason  | jayshira     | 24078797       |
| Alicia | clarebearuwa | 23740463       |
| Ethan  | lou-chan03   | 23362432       |
| Louise | judgee21     | 23775697       |
| Harry  | ickerio      | 22986838       |
| Henry  | HenryGod69   | 23926055       |

## Project Structure

```bash
CITS3200_TEAM_20
├── README.md      # Current file you are viewing
├── build.sh       # Main file to run to output static web files 
├── api            # Directory containing all API related files and configs
├── docs           # Research, mockups, presentations, old code, database files and other documentation
├── src            # SvelteKit web app files and configs
├── static         # SvelteKit web app static files (eg images)
└── tests          # Automated tests on the web app
```

## Requirements

#### SvelteKit Requirements
- Install Node.js (with NPM) or Bun
- Install npm dependencies (`npm install`) (or if using bun `bun i`)

#### Java Requirements
- Install Java Development Kit
- Install Maven (Java dependencies already configured)

## Initial Configuration

#### Java Configs
- After Installing `JDK` and `Maven`, there is a need to configure some files in `/api`
- Make a new file `/api/.env` and copy the provided format given in `/api/.env.example` and add the API Key
- Configure `/api/pom.xml` to change the `JDK` version to your version of `JDK`
- A more detailed guide on the setup is provided in `/api/README.md`

## Execution

To be ran as a CRON job once daily. Outputs static web files.

Deployable on static hosting sites (such as Cloudflare Workers)

```bash ./build.sh
```

or each command individually
```bash
#!/bin/bash

# execute Java to fetch API data then generate JSON output
mvn -f api/pom.xml clean compile
mvn -f api/pom.xml exec:java -Dexec.mainClass="PureApiToJson"

# move JSON file to Svelte static files
cp api/data/researchers.json src/lib/assets/researchers.json

# build SvelteKit app
# or bun run build if using bun
npm run build
```
