import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import io.github.cdimascio.dotenv.Dotenv;

public class ApiClient {

    private static Dotenv dotenv;
    private static String API_KEY;    
    private static final String BASE_URL = "https://api.research-repository.uwa.edu.au/ws/api/524/";
    private static final HttpClient client = HttpClient.newHttpClient();
    private static final ObjectMapper mapper = new ObjectMapper();
    
    /* ----------------------------------------------------------
     * API-Key fetcher
     * ---------------------------------------------------------- */

    private static void setApiKey() {
        try {
            dotenv = Dotenv.configure()
                    .directory("api")
                    .load();
            API_KEY = dotenv.get("PURE_API_KEY");
        } catch (Exception e) {
            System.out.println("----- ERROR: Please make a .env file -----");
            System.exit(1);
        }
    }

    /* ----------------------------------------------------------
     * HTTP fetcher
     * ---------------------------------------------------------- */
    public static JsonNode fetchJson(String endpoint, String[] args) throws IOException, InterruptedException {
        String url = BASE_URL + endpoint;

        if (args != null && args.length > 0) {
            StringBuilder sb = new StringBuilder(url);
            sb.append("?");
            for (int i = 0; i < args.length; i++) {
                if (i > 0) sb.append("&");
                sb.append(args[i]);
            }
            url = sb.toString();
        }

        // System.out.println("Fetching: " + url); // Debugging
        if (API_KEY == null)
            setApiKey();
            
        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("Accept", "application/json")
                .header("api-key", API_KEY)
                .GET()
                .build();

        HttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());

        try {
            JsonNode node = mapper.readTree(res.body());
        } catch (IllegalStateException e) {
            System.out.println("----- ERROR: Please enter a valid API-Key -----");
            System.exit(1);
        }

        return mapper.readTree(res.body());
    }
}