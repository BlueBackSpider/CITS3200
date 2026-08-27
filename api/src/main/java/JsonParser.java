import java.util.List;
import java.util.ArrayList;
import java.io.IOException;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.databind.node.ArrayNode;

public class JsonParser {
    private static final int numOfAwards = 10;
    private static final int numOfProjects = 10;
    private static final int numOfOutputs = 10;

    // ---------------- Private helpers ----------------
    private static void getEmailsAndPhoneNum(JsonNode data, List<String> emailList, List<String> phoneNumList) {

        // Where the nested emails and phone numbers are located
        JsonNode[] emailLocations = new JsonNode[]{
                data.path("studentOrganisationAssociations"),
                data.path("staffOrganisationAssociations"),
                data.path("supervisorForRelations")
        };

        // Recursive JSON Traversal Hell
        for (JsonNode location : emailLocations) {
            if (location.isMissingNode() || !location.isArray() || location.size() == 0) {
                continue; // skip if the node is missing or not an array or empty
            }
            for (JsonNode n : location) {
                JsonNode emails = n.path("emails");
                JsonNode phoneNumbers = n.path("phoneNumbers");

                if (!emails.isMissingNode() && emails.isArray() && emails.size() != 0) {
                    for (JsonNode y : emails) {
                        String email = JsonFormatter.textify(y.path("value").get("value")).toLowerCase();
                        if (!emailList.contains(email))
                            emailList.add(email);
                    }
                }

                if (!phoneNumbers.isMissingNode() && phoneNumbers.isArray() && phoneNumbers.size() != 0) {
                    for (JsonNode z : phoneNumbers) {
                        String phoneNum = JsonFormatter.textify(z.path("value").get("value"));
                        if (!phoneNumList.contains(phoneNum)) 
                            phoneNumList.add(phoneNum);
                    }
                }
            }
        }
    }

    // private static ObjectNode getAwardById(String profileId) throws IOException, InterruptedException {
    //     JsonNode items = ApiClient.fetchJson(
    //             "persons/" + profileId + "/awards",
    //             new String[]{"size=" + numOfAwards, "order=awardDate", "orderBy=descending"}
    //     ).path("items");

    //     ObjectMapper mapper = new ObjectMapper();
    //     ObjectNode root = mapper.createObjectNode();
    //     ObjectNode awardsByYear = mapper.createObjectNode();
    //     root.set("awards", awardsByYear);

    //     DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSSZ");

    //     for (JsonNode n : items) {
    //         String pureId = JsonFormatter.textify(n.get("pureId"));
    //         String name = JsonFormatter.textify(n.path("title").path("text").path(0).get("value"));

    //         String dateStr = JsonFormatter.textify(n.get("awardDate"));
    //         String shortDate = dateStr.substring(0, 10);
    //         String year;
    //         try {
    //             year = ZonedDateTime.parse(dateStr, fmt).getYear() + "";
    //         } catch (Exception ex) {
    //             // fallback for any malformed date
    //             year = dateStr.substring(0, 4);
    //         }

    //         // award object
    //         ObjectNode award = mapper.createObjectNode();
    //         award.put("pureId", pureId);
    //         award.put("name", name);
    //         award.put("date", shortDate);

    //         // add to correct year
    //         ArrayNode yearArr = (ArrayNode) awardsByYear.get(year);
    //         if (yearArr == null) {
    //             yearArr = mapper.createArrayNode();
    //             awardsByYear.set(year, yearArr);
    //         }
    //         yearArr.add(award);
    //     }

    //     return awardsByYear;
    // }

    private static ObjectNode getProjectById(String profileId) throws IOException, InterruptedException {
        JsonNode items = ApiClient.fetchJson(
                "persons/" + profileId + "/projects",
                new String[]{"size=" + numOfProjects, "order=startDate", "orderBy=descending"}
        ).path("items");

        ObjectMapper mapper = new ObjectMapper();
        ObjectNode root = mapper.createObjectNode();
        ObjectNode projectsByYear = mapper.createObjectNode();
        root.set("projects", projectsByYear);

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSSZ");

        for (JsonNode n : items) {
            String pureId = JsonFormatter.textify(n.get("pureId"));
            String name = JsonFormatter.textify(n.path("title").path("text").path(0).get("value"));
            String link = JsonFormatter.textify(n.path("info").get("portalUrl"));

            String dateStr = JsonFormatter.textify(n.path("period").get("startDate"));
            String shortDate = dateStr.substring(0, 10);
            String year;
            try {
                year = ZonedDateTime.parse(dateStr, fmt).getYear() + "";
            } catch (Exception ex) {
                // fallback for any malformed date
                year = dateStr.substring(0, 4);
            }

            // project object
            ObjectNode project = mapper.createObjectNode();
            project.put("pureId", pureId);
            project.put("name", name);
            project.put("portalUrl", link);
            project.put("date", shortDate);

            // add to correct year
            ArrayNode yearArr = (ArrayNode) projectsByYear.get(year);
            if (yearArr == null) {
                yearArr = mapper.createArrayNode();
                projectsByYear.set(year, yearArr);
            }
            yearArr.add(project);
        }

        return projectsByYear;
    }

    private static ObjectNode getOutputById(String profileId) throws IOException, InterruptedException {
        JsonNode items = ApiClient.fetchJson(
                "persons/" + profileId + "/research-outputs",
                new String[]{"size=" + numOfOutputs, "order=created", "orderBy=descending"}
        ).path("items");

        ObjectMapper mapper = new ObjectMapper();
        ObjectNode root = mapper.createObjectNode();
        ObjectNode outputsByYear = mapper.createObjectNode();
        root.set("outputs", outputsByYear);

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSSZ");

        for (JsonNode n : items) {
            String pureId = JsonFormatter.textify(n.get("pureId"));
            String name = JsonFormatter.textify(n.path("title").get("value"));
            String link = JsonFormatter.textify(n.path("info").get("portalUrl"));

            String dateStr = JsonFormatter.textify(n.path("info").get("createdDate"));
            String shortDate = dateStr.substring(0, 10);
            String year;
            try {
                year = ZonedDateTime.parse(dateStr, fmt).getYear() + "";
            } catch (Exception ex) {
                // fallback for any malformed date
                year = dateStr.substring(0, 4);
            }

            // research-output object
            ObjectNode output = mapper.createObjectNode();
            output.put("pureId", pureId);
            output.put("name", name);
            output.put("portalUrl", link);
            output.put("date", shortDate);

            // add to correct year
            ArrayNode yearArr = (ArrayNode) outputsByYear.get(year);
            if (yearArr == null) {
                yearArr = mapper.createArrayNode();
                outputsByYear.set(year, yearArr);
            }
            yearArr.add(output);
        }

        return outputsByYear;
    }
    
    // ---------------- PARSE PROFILE DATA ----------------
    public static JsonNode parseProfile(String route, String[] argv, int itter) {
        // Fetch researcher profiles
        JsonNode data;
        try {
            data = ApiClient.fetchJson(route, argv);
        } catch (IOException | InterruptedException e) {
            e.printStackTrace();
            return null;
        }

        // Initialise Jackson objects
        ObjectMapper mapper = new ObjectMapper();
        ArrayNode results = mapper.createArrayNode();

        int count = 0;
        if (data.size() < 3) {
            System.out.println("Warning: Fewer than 3 nodes in data, unexpected format.");
            return null;
        } else {
            data = data.path("items"); // drill down to the items array
            for (JsonNode n : data) {
                /* DO SOME PREP BEFORE PARSING THE DATA */

                // Get titles array
                List<String> titleList = new ArrayList<>();
                JsonNode titleNode = n.path("titles");
                for (JsonNode tn : titleNode) {
                    titleList.add(JsonFormatter.textify(tn.path("value").path("text").path(0).get("value")));
                }

                // Get units array
                List<String> unitList = new ArrayList<>();
                JsonNode unitNode = n.path("staffOrganisationAssociations");
                for (JsonNode un : unitNode) {
                    String unit = JsonFormatter.textify(un.path("organisationalUnit").path("name").path("text").path(0).get("value"));
                    if (!unitList.contains(unit))
                        unitList.add(unit);
                }

                // Get emails and phone num array
                List<String> emailList = new ArrayList<>();
                List<String> phoneNumList = new ArrayList<>();
                getEmailsAndPhoneNum(n, emailList, phoneNumList);

                // Get profile info
                List<String> infoTypeList = new ArrayList<>();
                List<String> infoValueList = new ArrayList<>();
                JsonNode infoNode = n.path("profileInformations");
                for (JsonNode in : infoNode) {
                    infoTypeList.add(JsonFormatter.textify(in.path("type").path("term").path("text").path(0).get("value")));
                    infoValueList.add(JsonFormatter.textify(in.path("value").path("text").path(0).get("value")));
                } 

                /* PARSE THE JSON OBJECT */

                ObjectNode profile = mapper.createObjectNode();

                // get pure id
                String pureId = JsonFormatter.textify(n.get("pureId")); // Store for later
                profile.put("pureId", pureId);

                // add profile photo if exists
                if (n.path("profilePhotos").isArray() && n.path("profilePhotos").size() > 0) {
                    profile.put("photoUrl", JsonFormatter.textify(n.path("profilePhotos").get(0).path("url")));
                } else {
                    profile.put("photoUrl", "");
                }

                // link back to research repo
                profile.put("portalUrl", JsonFormatter.textify(n.path("info").get("portalUrl")));

                // add name to the object
                String firstName = JsonFormatter.textify(n.path("nameVariants").path(0).path("name").get("firstName"));
                String lastName = JsonFormatter.textify(n.path("nameVariants").path(0).path("name").get("lastName"));

                if (firstName.equals(""))
                    firstName = JsonFormatter.textify(n.path("name").get("firstName"));
                if (lastName.equals(""))
                    lastName = JsonFormatter.textify(n.path("name").get("lastName"));

                profile.put("name", (firstName + " " + lastName).strip());

                // add titles as array
                ArrayNode titlesNode = mapper.createArrayNode();
                titleList.forEach(titlesNode::add);
                profile.set("titles", titlesNode);

                ArrayNode unitsNode = mapper.createArrayNode();
                unitList.forEach(unitsNode::add);
                profile.set("units", unitsNode);

                // add emails as array
                ArrayNode emailsNode = mapper.createArrayNode();
                emailList.forEach(emailsNode::add);
                profile.set("emails", emailsNode);

                // add phone numbers as array
                ArrayNode phonesNode = mapper.createArrayNode();
                phoneNumList.forEach(phonesNode::add);
                profile.set("phones", phonesNode);

                // add profile info as array
                ObjectNode infosNode = mapper.createObjectNode();
                for (int i = 0; i < infoTypeList.size(); i++) {
                    infosNode.put(infoTypeList.get(i), infoValueList.get(i));
                }
                profile.set("sections", infosNode);

                // add keyword array directly
                ArrayNode keyNode = (ArrayNode) n.path("keywordGroups").path(0).path("keywordContainers").path(0).path("freeKeywords").path(0).get("freeKeywords");
                if (keyNode != null)
                    profile.set("keywords", keyNode);
                else
                    profile.set("keywords", mapper.createArrayNode());

                // get awards, projects, and outputs
                try {
                    // ObjectNode awards = getAwardById(pureId);
                    // profile.set("awards", awards);
                    ObjectNode projects = getProjectById(pureId);
                    profile.set("projects", projects);
                    ObjectNode outputs = getOutputById(pureId);
                    profile.set("research-outputs", outputs);

                } catch (IOException | InterruptedException e) {
                    e.printStackTrace();
                }

                results.add(profile);

                count += 1;
                System.out.println("Processed profiles: " + count*itter);
            }
        }
        return results;
    }
}