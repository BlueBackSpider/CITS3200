import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import java.io.File;
import java.io.IOException;

public class JsonExporter {

    private static final String FOLDER_PATH = "api/data/";
    private static final String ORG_UNIT_ID = "41433514";
    private static final int PAGE_SIZE = 1000;

    public static void saveProfilesToJson() throws IOException, InterruptedException {

        ObjectMapper mapper = new ObjectMapper();
        ArrayNode allProfiles = mapper.createArrayNode();

        int itter = 1;
        int offset = 0;
        JsonNode page;

        do {
            page = JsonParser.parseProfile(
                    "organisational-units/" + ORG_UNIT_ID + "/persons",
                    new String[]{"size=" + PAGE_SIZE, "offset=" + offset},
                    itter
            );

            if (page == null || !page.isArray()) {
                break; // safety check
            }

            page.forEach(allProfiles::add);
            offset += PAGE_SIZE;
            itter += 1;

        } while (page.size() == PAGE_SIZE); // stop when last page is < full size

        // Ensure folder exists
        new File(FOLDER_PATH).mkdirs();

        // Pretty-print the JSON to disk
        mapper.writerWithDefaultPrettyPrinter()
              .writeValue(new File(FOLDER_PATH + "researchers.json"), allProfiles);

        System.out.println("----- Exported " + allProfiles.size() + " profiles to " + FOLDER_PATH + "researchers.json -----\n");
    }
}