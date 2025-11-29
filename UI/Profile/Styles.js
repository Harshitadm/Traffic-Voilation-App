import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";

const Styles = StyleSheet.create({
  basicTitle: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },
  buttonSaveContainer: {
    backgroundColor: Colors.PRIMARY,
    width: 100,
  },
  buttonSaveTitle: {
    fontSize: 12,
  },
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  inputContainer: {
    marginTop: 3,
  },
  inputErrorText: {
    color: Colors.MATTE_RED,
    marginLeft: 0,
    marginTop: 0,
  },
  inputFieldContainer: {
    marginLeft: -10,
  },
  inputFieldLabel: {
    color: Colors.BLACK_LIGHT,
  },
  inputFieldValue: {
    fontSize: 15,
    marginBottom: -6,
    marginTop: -6,
  },
  passwordVisibilityIcon: {
    color: Colors.GRAY_DARK,
    fontSize: 25,
    marginBottom: -5,
  },
  profileDetailsContainer: {
    alignItems: "center",
    borderBottomColor: Colors.GRAY,
    borderBottomWidth: 1,
    justifyContent: "center",
    marginBottom: 20,
    padding: 20,
  },
  profilePicture: {
    borderColor: Colors.GRAY_DARK,
    borderRadius: 50,
    borderWidth: 0.5,
    height: 75,
    width: 75,
  },
  profilePrimaryText: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    marginTop: 15,
  },
  profileSecondaryText: { fontSize: 18 },
  profileTitle: {
    fontSize: 20,
  },
  saveButtonContainer: {
    alignItems: "flex-end",
    paddingRight: 20,
  },
  sectionContainer: {
    backgroundColor: "white",
    borderRadius: 5,
    elevation: 3,
    marginTop: 10,
    marginBottom: 10,
    padding: 10,
    shadowColor: Colors.GRAY_DARK,
    shadowOpacity: 0.26,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
  },
});

export default Styles;
