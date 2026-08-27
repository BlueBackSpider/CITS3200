## Java HTTP Request and Build JSON file

Run the Java file to do HTTP Request and build JSON file
We use Maven to handle dependencies to avoid .jar files

### Initial Setup (One time run)

Open the terminal and execute the following:

#### Install JDK (Java)

ensure that the JDK is installed

```bash
javac -version
java -version
```

If it is not install refer to the Java docs on how to install in your OS

#### Install Maven

```bash
sudo apt install maven  # Linux
choco install maven     # Windows
```

#### Change the configs

in pom.xml:

```bash
<groupId>org.apache.maven.plugins</groupId>
<artifactId>maven-compiler-plugin</artifactId>
<version>3.10.1</version>
<configuration>
    <source>{version}</source>  # Change both {version}
    <target>{version}</target>  # to your JDK version
</configuration>
</plugin>
```

#### Set the API Key as the environment variable

create a new file `api/.env` and add your API key to the file.
Alternatively, you can replace `api/.env.example` to `api/.env` and make changes

```bash
PURE_API_KEY = "INSERT_API_KEY_HERE"  # Replace with your API key
```

### Exporting the API

Everything is automatically run in `build.sh`, it will export the API `~10 mins`.
It will also automatically export the webapp as HTML from Svelte components

### Manual Export:

Run the following commands (line by line):

```bash
# execute Java to fetch API data then generate JSON output
mvn -f api/pom.xml clean compile
mvn -f api/pom.xml exec:java -Dexec.mainClass="PureApiToJson"

# move JSON file to Svelte static files
cp api/data/researchers.json src/lib/assets/researchers.json
```
