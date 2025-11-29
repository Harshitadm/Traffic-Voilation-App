import React, { Component } from "react";
import moment from "moment";
import { View, Text, Image, Modal } from "react-native";
import { Input, Button } from "react-native-elements";
import { Camera } from "expo-camera";
import * as Location from "expo-location";
import { FontAwesome } from "@expo/vector-icons";
import Placeholder from "../assets/placeholder.jpg";
import Styles from "./Styles";
import {
  ADD_FINE,
  ERROR,
  ERROR_MESSAGE,
  SUCCESS,
  WARNING,
} from "../Common/Constants";
import { PICTURE, VIOLATER_PHONE, VIOLATION, FINE_AMOUNT } from "./Constants";
import { withGlobalContext } from "../Context";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import {
  validateAllViolationFields,
  validateViolationFields,
} from "./Validation";
import { getViolaterDetails, saveFineDetails } from "./Services";

class AddFine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      address: "",
      formData: {
        [VIOLATER_PHONE]: "",
        [VIOLATION]: "",
        [FINE_AMOUNT]: "",
        [PICTURE]: "",
      },
      errors: {},
      picture: null,
      showCamera: false,
      showConfirmFine: false,
      showModal: false,
    };
    this[VIOLATER_PHONE] = null;
    this[VIOLATION] = null;
    this[FINE_AMOUNT] = null;
    this[PICTURE] = null;
    this.autoFocus = null;
    this.camera = null;
    this.violaterDetails = {};
  }

  componentDidMount() {
    this.getCurrentLocation();
    this.setNavigationTitle();
  }

  getCurrentLocation = async () => {
    const { permissions, setLoader, startSnack } = this.props;
    setLoader(true);
    if (permissions.location) {
      this.getLocationAddress();
    } else {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        this.getLocationAddress();
      } else {
        setLoader(false);
        startSnack(WARNING, "Location permission denied");
      }
    }
  };

  getLocationAddress = async () => {
    const { setLoader } = this.props;
    const { coords } = await Location.getCurrentPositionAsync();
    if (coords) {
      const { latitude, longitude } = coords;
      const [response = {}] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });
      const { street = "", district = "", city = "" } = response;
      let address = [];
      if (street) {
        address.push(street);
      }
      if (district) {
        address.push(district);
      }
      if (city) {
        address.push(city);
      }
      address = address.join(", ");
      this.setState({ address });
    }
    setLoader(false);
  };

  setNavigationTitle = () => {
    const { navigation, setCurrentScreen } = this.props;
    setCurrentScreen(ADD_FINE);
    navigation.closeDrawer();
  };

  handleTextChange = (name, value) => {
    const { errors, formData } = this.state;
    formData[name] = value;
    delete errors[name];
    this.setState({ formData, errors });
  };

  handleCapturePicture = async () => {
    const { setLoader, startSnack } = this.props;
    const { formData } = this.state;
    setLoader(true);
    try {
      if (this.camera) {
        const { base64 } = await this.camera.takePictureAsync({
          quality: 0.5,
          base64: true,
        });
        if (base64) {
          formData[PICTURE] = base64;
          this.setState({ formData }, this.handleCloseCamera);
        }
      }
    } catch (e) {
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  handleOpenCamera = async () => {
    const { permissions, setPermission, startSnack } = this.props;
    if (permissions.camera) {
      this.setState({ showCamera: true });
    } else {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermission("camera", status === "granted");
      if (status === "granted") {
        this.handleOpenCamera();
      }
      startSnack(WARNING, "Camera permission is required");
    }
  };

  handleCloseCamera = () => {
    this.setState({ showCamera: false });
  };

  handleClear = () => {
    this.setState({
      errors: {},
      formData: {
        [VIOLATER_PHONE]: "",
        [VIOLATION]: "",
        [FINE_AMOUNT]: "",
        [PICTURE]: "",
      },
      showConfirmFine: false,
    });
  };

  handleProceed = async () => {
    const { setLoader, startSnack } = this.props;
    const { formData } = this.state;
    const errors = validateViolationFields(formData);
    const [firstError] = Object.keys(errors);
    if (firstError) {
      this[firstError].focus();
      this.setState({ errors });
    } else {
      setLoader(true);
      const req = {
        phone: formData[VIOLATER_PHONE],
      };
      try {
        const { data } = await getViolaterDetails(req);
        if (data.status === 200) {
          this.violaterDetails = data.payload;
          this.setState({ showConfirmFine: true });
        } else {
          startSnack(ERROR, data.message);
        }
      } catch (e) {
        startSnack(ERROR, ERROR_MESSAGE);
      } finally {
        setLoader(false);
      }
    }
  };

  showDocument = (document) => {
    this.document = document;
    this.openModal();
  };

  closeModal = () => {
    this.setState({ showModal: false });
  };

  openModal = () => {
    this.setState({ showModal: true });
  };

  resetData = () => {
    this.setState({
      formData: {
        [VIOLATER_PHONE]: "",
        [VIOLATION]: "",
        [FINE_AMOUNT]: "",
        [PICTURE]: "",
      },
      showConfirmFine: false,
    });
    this.violaterDetails = {};
  };

  getViolaterDetails = () => {
    const { user } = this.props;
    const {
      first_name,
      last_name,
      birth_date,
      is_registered,
      aadhar,
      pan,
      driving_license,
    } = this.violaterDetails;
    return {
      name: first_name && last_name ? `${first_name} ${last_name}` : null,
      birthDate: birth_date ? moment(birth_date).format("DD-MMM-YYYY") : null,
      isRegistered: !!is_registered,
      aadhar,
      pan,
      driving_license,
      location: "Belagavi",
      officer: `${user.first_name} ${user.last_name}`,
      date: moment().format("DD-MMM-YYYY"),
    };
  };

  handleConfirm = async () => {
    const {
      setLoader,
      startSnack,
      user: { id: officer_id },
    } = this.props;
    const { address: location, formData } = this.state;
    const { id: user_id } = this.violaterDetails;
    const errors = validateAllViolationFields(formData);
    const [firstError] = Object.keys(errors);
    if (firstError) {
      this[firstError].focus();
      this.setState({ errors });
    } else {
      const req = {
        ...formData,
        fine_date: moment().format(),
        due_date: moment().add(1, "month").format(),
        officer_id,
        user_id,
        location,
      };
      this.resetData();
      setLoader(true);
      try {
        const { data } = await saveFineDetails(req);
        if (data.status === 200) {
          this.resetData();
          startSnack(SUCCESS, "Fine added successfully");
        } else {
          startSnack(ERROR, data.message);
        }
      } catch (e) {
        startSnack(ERROR, ERROR_MESSAGE);
      } finally {
        setLoader(false);
      }
    }
  };

  render() {
    const {
      address,
      formData,
      errors,
      showCamera,
      showConfirmFine,
      showModal,
    } = this.state;
    let base64Image = null;
    if (formData[PICTURE]) {
      base64Image = `data:image/png;base64, ${formData[PICTURE]}`;
    }
    let {
      name,
      birthDate,
      isRegistered,
      aadhar,
      pan,
      driving_license,
      officer,
      date,
    } = this.getViolaterDetails();
    return showCamera ? (
      <Camera
        style={Styles.cameraContainer}
        ref={(ref) => {
          this.camera = ref;
        }}
      >
        <View style={Styles.iconsContainer}>
          <FontAwesome
            style={Styles.iconCamera}
            name="camera"
            onPress={this.handleCapturePicture}
          />
          <FontAwesome
            style={Styles.iconClose}
            name="close"
            onPress={this.handleCloseCamera}
          />
        </View>
      </Camera>
    ) : (
      <>
        <CustomScrollView>
          <Card>
            <Text style={Styles.basicTitle}>Violation information</Text>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>Violater's phone *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                value={formData[VIOLATER_PHONE]}
                placeholder="Violater's phone number as per aadhar"
                onChangeText={(text) =>
                  this.handleTextChange(VIOLATER_PHONE, text)
                }
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[VIOLATER_PHONE]}
                ref={(ref) => {
                  this[VIOLATER_PHONE] = ref;
                }}
                disabled={showConfirmFine}
              />
            </View>
          </Card>
          {showConfirmFine ? null : (
            <View style={Styles.saveButtonContainer}>
              <Button
                title="Proceed"
                containerStyle={Styles.buttonSaveButtonContainerFull}
                buttonStyle={Styles.buttonSaveContainer}
                titleStyle={Styles.buttonSaveTitle}
                onPress={this.handleProceed}
              />
            </View>
          )}
          {showConfirmFine ? (
            <>
              <Card>
                <Text style={Styles.basicTitle}>Citizen's Information</Text>
                <View style={Styles.rowContainer}>
                  <Text style={Styles.textLeft}>Name</Text>
                  <Text style={Styles.textRight}>: {name}</Text>
                </View>
                <View style={Styles.rowContainer}>
                  <Text style={Styles.textLeft}>Date of birth</Text>
                  <Text style={Styles.textRight}>: {birthDate}</Text>
                </View>
                <View style={Styles.rowContainer}>
                  <Text style={Styles.textLeft}>Registered</Text>
                  <Text
                    style={Styles.textRight}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    : {isRegistered ? "Yes" : "No"}
                  </Text>
                </View>
              </Card>
              <Card>
                <Text
                  style={Styles.basicTitle}
                  ref={(ref) => {
                    this.autoFocus = ref;
                  }}
                >
                  Documents
                </Text>
                <View style={Styles.fineContainer}>
                  <View
                    style={Styles.fineImage}
                    onTouchEnd={() => this.showDocument(aadhar)}
                  >
                    <Image
                      source={
                        aadhar
                          ? { uri: `data:image/png;base64, ${aadhar}` }
                          : Placeholder
                      }
                      style={Styles.fineImageAsset}
                    />
                  </View>
                  <View style={Styles.fineDetails}>
                    <Text style={Styles.fineTitle}>Aadhar Card</Text>
                    <Text
                      style={[
                        Styles.fineLocation,
                        aadhar
                          ? Styles.documetAvailable
                          : Styles.documetUnavailable,
                      ]}
                    >
                      {aadhar ? "Available" : "Unavailable"}
                    </Text>
                    <Text style={Styles.fineDueDate}>
                      {aadhar ? "Uploaded" : "Not uploaded"}
                    </Text>
                  </View>
                </View>
                <View style={Styles.fineContainer}>
                  <View
                    style={Styles.fineImage}
                    onTouchEnd={() => this.showDocument(pan)}
                  >
                    <Image
                      source={
                        pan
                          ? { uri: `data:image/png;base64, ${pan}` }
                          : Placeholder
                      }
                      style={Styles.fineImageAsset}
                    />
                  </View>
                  <View style={Styles.fineDetails}>
                    <Text style={Styles.fineTitle}>PAN Card</Text>
                    <Text
                      style={[
                        Styles.fineLocation,
                        pan
                          ? Styles.documetAvailable
                          : Styles.documetUnavailable,
                      ]}
                    >
                      {pan ? "Available" : "Unavailable"}
                    </Text>
                    <Text style={Styles.fineDueDate}>
                      {pan ? "Uploaded" : "Not uploaded"}
                    </Text>
                  </View>
                </View>
                <View style={Styles.fineContainer}>
                  <View
                    style={Styles.fineImage}
                    onTouchEnd={() => this.showDocument(driving_license)}
                  >
                    <Image
                      source={
                        driving_license
                          ? { uri: `data:image/png;base64, ${driving_license}` }
                          : Placeholder
                      }
                      style={Styles.fineImageAsset}
                    />
                  </View>
                  <View style={Styles.fineDetails}>
                    <Text style={Styles.fineTitle}>Driving License</Text>
                    <Text
                      style={[
                        Styles.fineLocation,
                        driving_license
                          ? Styles.documetAvailable
                          : Styles.documetUnavailable,
                      ]}
                    >
                      {driving_license ? "Available" : "Unavailable"}
                    </Text>
                    <Text style={Styles.fineDueDate}>
                      {driving_license ? "Uploaded" : "Not uploaded"}
                    </Text>
                  </View>
                </View>
              </Card>
              <Card>
                <Text style={Styles.basicTitle}>Violation/asset picture</Text>
                <Text style={Styles.textHint}>(tap below to add picture)</Text>
                <View
                  style={Styles.viewFineImageContainer}
                  onTouchEnd={this.handleOpenCamera}
                >
                  <Image
                    source={base64Image ? { uri: base64Image } : Placeholder}
                    style={Styles.viewFineImage}
                  />
                </View>
              </Card>
              <Card>
                <View style={Styles.inputContainer}>
                  <Text style={Styles.inputFieldLabel}>Violation *</Text>
                  <Input
                    containerStyle={Styles.inputFieldContainer}
                    inputStyle={Styles.inputFieldValue}
                    value={formData[VIOLATION]}
                    placeholder="Example - disobeying traffic signal"
                    onChangeText={(text) =>
                      this.handleTextChange(VIOLATION, text)
                    }
                    errorStyle={Styles.inputErrorText}
                    errorMessage={errors[VIOLATION]}
                    ref={(ref) => {
                      this[VIOLATION] = ref;
                    }}
                  />
                </View>
                <View style={Styles.inputContainer}>
                  <Text style={Styles.inputFieldLabel}>Fine amount *</Text>
                  <Input
                    containerStyle={Styles.inputFieldContainer}
                    inputStyle={Styles.inputFieldValue}
                    value={formData[FINE_AMOUNT]}
                    placeholder="Fine amount in rupees"
                    onChangeText={(text) =>
                      this.handleTextChange(FINE_AMOUNT, text)
                    }
                    errorStyle={Styles.inputErrorText}
                    errorMessage={errors[FINE_AMOUNT]}
                    ref={(ref) => {
                      this[FINE_AMOUNT] = ref;
                    }}
                  />
                </View>
                <View style={Styles.inputContainer}>
                  <Text style={Styles.inputFieldLabel}>Officer on duty</Text>
                  <Input
                    containerStyle={Styles.inputFieldContainer}
                    inputStyle={Styles.inputFieldValue}
                    placeholder="Officer's name"
                    value={officer}
                    disabled
                  />
                </View>
                <View style={Styles.inputContainer}>
                  <Text style={Styles.inputFieldLabel}>Date</Text>
                  <Input
                    containerStyle={Styles.inputFieldContainer}
                    inputStyle={Styles.inputFieldValue}
                    placeholder="Date of violation"
                    value={date}
                    disabled
                  />
                </View>
                <View style={Styles.inputContainer}>
                  <Text style={Styles.inputFieldLabel}>Location</Text>
                  <Input
                    containerStyle={Styles.inputFieldContainer}
                    inputStyle={Styles.inputFieldValue}
                    placeholder="Date of violation"
                    value={address}
                    disabled
                  />
                </View>
              </Card>
              <View style={Styles.saveButtonContainer}>
                <Button
                  title="Clear"
                  containerStyle={Styles.buttonCancelButtonContainer}
                  buttonStyle={Styles.buttonCancelContainer}
                  titleStyle={Styles.buttonCancelTitle}
                  onPress={this.handleClear}
                />
                <Button
                  title="Confirm"
                  containerStyle={Styles.buttonSaveButtonContainer}
                  buttonStyle={Styles.buttonSaveContainer}
                  titleStyle={Styles.buttonSaveTitle}
                  onPress={this.handleConfirm}
                />
              </View>
            </>
          ) : null}
        </CustomScrollView>
        <Modal transparent animationType="slide" visible={showModal}>
          <View style={Styles.modal}>
            <FontAwesome
              name="close"
              style={Styles.iconCloseModal}
              onPress={this.closeModal}
            />
            <View style={Styles.modalImageContianer}>
              <Image
                style={Styles.modalImage}
                source={
                  this.document
                    ? { uri: `data:image/png;base64, ${this.document}` }
                    : Placeholder
                }
              />
            </View>
          </View>
        </Modal>
      </>
    );
  }
}

export default withGlobalContext(AddFine);
