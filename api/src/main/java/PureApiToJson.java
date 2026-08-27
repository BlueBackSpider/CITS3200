public class PureApiToJson {
    public static void main(String[] args) {
        System.out.println("\n----- Exporting Researcher Profiles -----");
        try {
            JsonExporter.saveProfilesToJson();
            System.out.println("----- Data export completed -----\n");
        } catch (Exception e) {
            e.printStackTrace();
            System.exit(1);
        }
        System.exit(0);
    }
}