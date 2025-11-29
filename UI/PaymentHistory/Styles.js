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
  filterContainer: {
    backgroundColor: Colors.GRAY_LIGHT,
    borderRadius: 25,
    marginBottom: 15,
    marginLeft: 10,
    marginRight: 10,
    marginTop: 10,
    paddingLeft: 5,
    paddingRight: 5,
  },
  filterInputContainer: {
    marginBottom: -22,
    marginTop: 1,
  },
  filterInputContainerStyle: {
    borderBottomWidth: 0,
  },
  filterInputStyle: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
  },
  image: { height: 180, width: 180 },
  imageContainer: { alignItems: "center", margin: 2 },
  paymentUserName: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "700",
  },
  paymentHint: {
    color: Colors.BLACK_LIGHT,
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  paymentViolation: { color: Colors.BLACK_LIGHT, fontWeight: "700" },
  paymentDate: { color: Colors.BLACK_LIGHT, fontWeight: "700" },
  paymentAmount: { color: Colors.BLACK_LIGHT, fontWeight: "700" },
  paymentStatus: {
    bottom: 12,
    color: Colors.BLACK_LIGHT,
    fontWeight: "700",
    position: "absolute",
    right: 12,
  },
  paymentRef: {
    color: Colors.BLACK_LIGHT,
    fontWeight: "700",
    position: "absolute",
    top: 12,
    right: 12,
  },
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
  textSuccess: {
    color: Colors.MATTE_GREEN,
  },
  textFail: {
    color: Colors.MATTE_RED,
  },
});

export default Styles;
