import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { WIDTH } from "../Common/Constants";

const Styles = StyleSheet.create({
  cardTitle: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "700",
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
  image: { borderRadius: 5, height: 300, width: "100%" },
  imageContainer: { marginTop: 10 },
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
});

export default Styles;
