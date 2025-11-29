import { StyleSheet } from "react-native";
import Colors from "../Common/Colors";
import { HEIGHT, STATUS_BAR_HEIGHT, WIDTH } from "../Common/Constants";

const Styles = StyleSheet.create({
  basicTitle: {
    color: Colors.PRIMARY,
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonSaveButtonContainer: {
    marginLeft: 6,
    width: "48%",
  },
  buttonSaveButtonContainerFull: {
    width: "98%",
  },
  buttonCancelButtonContainer: {
    width: "48%",
  },
  buttonCancelContainer: {
    backgroundColor: Colors.GRAY_LIGHT,
  },
  buttonCancelTitle: {
    color: Colors.BLACK_LIGHT,
    fontSize: 12,
  },
  buttonSaveContainer: {
    backgroundColor: Colors.PRIMARY,
  },
  buttonSaveTitle: {
    fontSize: 12,
  },
  cameraContainer: {
    height: HEIGHT - STATUS_BAR_HEIGHT - 113,
    width: WIDTH,
  },
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  documetAvailable: {
    color: Colors.GREEN,
  },
  documetUnavailable: {
    color: Colors.RED,
  },
  fineContainer: {
    display: "flex",
    flexDirection: "row",
    marginTop: 10,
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
  iconsContainer: {
    alignItems: "center",
    bottom: 10,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    position: "absolute",
    width: WIDTH,
  },
  iconCamera: {
    color: Colors.WHITE,
    fontSize: 36,
  },
  iconClose: {
    color: Colors.WHITE,
    fontSize: 45,
    marginLeft: 20,
  },
  iconCloseModal: {
    color: Colors.GRAY_LIGHT,
    fontSize: 32,
    position: "absolute",
    left: 10,
    top: 10,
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
  modal: {
    alignItems: "center",
    backgroundColor: Colors.MODAL_BACKDROP,
    display: "flex",
    justifyContent: "center",
    height: "100%",
    width: "100%",
  },
  modalImageContianer: {
    height: 300,
    width: WIDTH - 50,
  },
  modalImage: {
    borderRadius: 5,
    height: "100%",
    width: "100%",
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
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
    marginTop: 10,
    width: WIDTH - 24,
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
  rowContainer: {
    display: "flex",
    flexDirection: "row",
  },
  textHint: {
    color: Colors.GRAY_DARK,
    fontSize: 13,
    marginBottom: 15,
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
  viewFineImageContainer: {
    height: 310,
    marginTop: 5,
    width: WIDTH - 50,
  },
  viewFineImage: {
    borderRadius: 5,
    height: "100%",
    width: "100%",
  },
});

export default Styles;
