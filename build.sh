#!/bin/bash

# execute Java to fetch API data then generate JSON output
mvn -f api/pom.xml clean compile
mvn -f api/pom.xml exec:java -Dexec.mainClass="PureApiToJson"

# move JSON file to Svelte static files
cp api/data/researchers.json src/lib/assets/researchers.json

# build SvelteKit app
npm run build