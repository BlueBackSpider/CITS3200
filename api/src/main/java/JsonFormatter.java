import com.fasterxml.jackson.databind.JsonNode;

public class JsonFormatter {
    // ---------------- JSON helpers ----------------
    public static String textify(JsonNode n) {
        return (n == null || n.isNull()) ? "" : n.asText();
    }

    public static String stringify(JsonNode n) {
        return (n == null || n.isNull()) ? "" : n.toString();
    }
}