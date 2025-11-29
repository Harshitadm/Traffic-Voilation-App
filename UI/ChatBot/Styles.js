import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { HEIGHT, STATUS_BAR_HEIGHT, WIDTH } from "../Common/Constants";

const Styles = StyleSheet.create({
  cardTitle: {
    color: Colors.BLUE,
    fontSize: 16,
    fontWeight: "700",
  },
  chatBotContainer: {
    height: HEIGHT - STATUS_BAR_HEIGHT - 140,
    backgroundColor: Colors.WHITE,
  },
  motivation: {
    color: Colors.BLUE,
    fontSize: 14,
    fontStyle: "italic",
    fontWeight: "700",
    textAlign: "center",
    margin: 10,
  },
  cardText: {
    color: Colors.BLACK_LIGHT,
    fontSize: 14,
    textAlign: "justify",
  },
  container: {
    padding: 20,
  },
  features: {
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    marginTop: 8,
  },
  featuresIcon: {
    color: Colors.GRAY_DARK,
    fontSize: 20,
    height: 20,
    width: 20,
  },
  featuresText: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    marginLeft: 5,
  },
  image: { height: 200, width: WIDTH - 50 },
  imageContainer: { margin: 15 },
  sectionText: {
    color: Colors.BLACK_LIGHT,
    textAlign: "justify",
  },
  sectionTitle: {
    color: Colors.ORANGE,
    fontSize: 16,
  },
  textLink: {
    color: Colors.MATTE_BLUE,
  },
  video: {
    height: 230,
    marginBottom: 10,
    marginTop: 10,
    width: WIDTH - 25,
  },
});

export default Styles;
