import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { HEIGHT, WIDTH } from "../Common/Constants";

const Styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
  },
  iconContainer: {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    height: 30,
    width: 30,
  },
  iconAddFine: {
    color: Colors.PRIMARY,
    fontSize: 32,
  },
  iconFines: {
    color: Colors.PRIMARY,
    fontSize: 21,
  },
  iconHome: {
    color: Colors.PRIMARY,
    fontSize: 25,
  },
  iconLogout: { color: Colors.PRIMARY, fontSize: 26, marginLeft: 4 },
  iconProfile: { color: Colors.PRIMARY, fontSize: 25 },
  iconHistory: { color: Colors.PRIMARY, fontSize: 25 },
  iconSettings: { color: Colors.PRIMARY, fontSize: 25 },
  iconDocuments: { color: Colors.PRIMARY, fontSize: 26 },
  iconNotifications: { color: Colors.PRIMARY, fontSize: 27 },
  iconHelp: {
    color: Colors.PRIMARY,
    fontSize: 22,
  },
  options: {
    backgroundColor: Colors.WHITE,
    height: HEIGHT,
    paddingTop: 15,
  },
  optionContainer: {
    alignItems: "center",
    borderRadius: 5,
    display: "flex",
    flexDirection: "row",
    margin: 7,
    marginLeft: 20,
    marginRight: 20,
    padding: 3,
    paddingLeft: 8,
    paddingRight: 8,
  },
  optioncontainerActive: {
    backgroundColor: Colors.GRAY_LIGHT,
    borderRadius: 5,
  },
  optionText: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 5,
  },
  profileDetailsContainer: {
    // alignItems: "center",
    backgroundColor: Colors.PRIMARY,
    // justifyContent: "center",
    padding: 20,
  },
  profilePicture: {
    borderColor: Colors.GRAY_DARK,
    borderRadius: 50,
    borderWidth: 0.5,
    height: 75,
    width: 75,
  },
  profileSecondaryText: {
    color: Colors.GRAY_LIGHT,
    fontSize: 16,
    marginTop: 5,
  },
  profileTitle: {
    color: Colors.WHITE,
    fontSize: 20,
    fontWeight: "700",
  },
  // Header
  headerContainer: {
    alignItems: "center",
    backgroundColor: Colors.PRIMARY,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    padding: 15,
    width: WIDTH,
  },
  headerIconMenu: {
    color: Colors.WHITE,
    fontSize: 32,
  },
  headerMenuContainer: {
    alignItems: "center",
    display: "flex",
    height: 35,
    justifyContent: "center",
    marginLeft: 5,
    width: 35,
  },
  headerText: {
    color: Colors.WHITE,
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: -35,
  },
  headerTitileContainer: {
    alignItems: "center",
    width: WIDTH - 40,
  },
});

export default Styles;
