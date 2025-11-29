import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { WIDTH } from "../Common/Constants";

const Styles = StyleSheet.create({
  basicTitle: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },
  buttonSendStyle: {
    backgroundColor: Colors.PRIMARY,
    marginTop: 12,
  },
  buttonSendTitleStyle: {
    fontSize: 13,
  },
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
  image: { height: 180, width: 180 },
  imageContainer: { alignItems: "center", margin: 2 },
  inputStyle: {
    borderColor: Colors.GRAY,
    borderRadius: 5,
    borderWidth: 1,
    fontSize: 15,
    padding: 8,
    textAlignVertical: "top",
  },
  inputLabel: {},
  inputFieldLabel: {
    color: Colors.BLACK_LIGHT,
  },
  inputContainer: {
    borderBottomWidth: 0,
    marginTop: 15,
  },
  inputError: {},
  inputFieldContainer: {
    marginLeft: -10,
  },
  inputFieldValue: {
    fontSize: 15,
    marginBottom: -6,
    marginTop: -6,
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
});

export default Styles;
