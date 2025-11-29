import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { HEIGHT, WIDTH } from "../Common/Constants";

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
  containerPrimary: { backgroundColor: Colors.WHITE },
  customScrollContainer: {
    height: HEIGHT - 45,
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
  fineContainer: {
    display: "flex",
    flexDirection: "row",
  },
  fineImage: {
    height: 100,
    width: "30%",
  },
  fineImageAsset: {
    borderRadius: 5,
    height: "100%",
    width: "100%",
  },
  fineDetails: {
    marginLeft: 6,
    width: "68%",
  },
  fineTitle: {
    color: Colors.PRIMARY,
    fontSize: 15,
    fontWeight: "700",
  },
  fineLocation: {
    color: Colors.BLACK_LIGHT,
    fontWeight: "700",
  },
  fineAmount: {
    color: Colors.BLACK_LIGHT,
    fontWeight: "700",
  },
  fineDueDate: {
    color: Colors.BLACK_LIGHT,
    fontWeight: "700",
  },
  iconPaid: {
    bottom: 3,
    color: Colors.GREEN,
    fontSize: 20,
    position: "absolute",
    right: 2,
  },
  iconPending: {
    bottom: 1,
    color: Colors.ORANGE,
    fontSize: 24,
    position: "absolute",
    right: 1,
  },
  image: { height: 180, width: 180 },
  imageContainer: { alignItems: "center", margin: 2 },
  payAllFines: {
    color: Colors.BLACK_LIGHT,
    marginBottom: 8,
    textAlign: "center",
  },
  sectionText: {
    color: Colors.BLACK_LIGHT,
    textAlign: "justify",
  },
  sectionTitle: {
    color: Colors.ORANGE,
    fontSize: 16,
  },
  rowContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 5,
  },
  textLeft: {
    color: Colors.PRIMARY,
    fontSize: 15,
    fontWeight: "700",
    width: "40%",
  },
  textRight: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    width: "60%",
  },
  textLink: {
    color: Colors.MATTE_BLUE,
  },
  textOther: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    fontWeight: "700",
  },
  viewFineImageContainer: {
    height: 310,
    marginTop: 15,
    width: WIDTH - 24,
  },
  viewFineImage: {
    borderRadius: 5,
    height: "100%",
    width: "93%",
  },
  viewFineDetails: {
    marginTop: 10,
    padding: 5,
  },
  viewFineTitle: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  viewFineOtherText: {
    color: Colors.BLACK_LIGHT,
    fontSize: 15,
    fontWeight: "700",
  },
  viewFineButtonsContainer: {
    display: "flex",
    flexDirection: "row",
    marginBottom: 5,
  },
  viewFineButtonPay: {
    backgroundColor: Colors.PRIMARY,
    marginTop: 10,
  },
  viewFineButtonPayContainer: {
    width: "49%",
  },
  viewFineButtonPayTitle: {
    fontSize: 13,
  },
  viewFineButtonBack: {
    backgroundColor: Colors.GRAY_LIGHT,
    marginTop: 10,
    marginRight: 5,
  },
  viewFineButtonBackContainer: {
    width: "49%",
  },
  viewFineButtonBackContainerFull: {
    width: "98%",
  },
  viewFineButtonBackTitle: {
    color: Colors.BLACK,
    fontSize: 13,
  },
});

export default Styles;
