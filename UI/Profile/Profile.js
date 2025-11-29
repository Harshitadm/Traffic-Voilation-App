import React, { Component } from "react";
import { View, Text } from "react-native";
import { Input, Button } from "react-native-elements";
import { Ionicons } from "@expo/vector-icons";
import Styles from "./Styles";
import {
  ERROR,
  ERROR_MESSAGE,
  PROFILE,
  SUCCESS,
  WARNING,
} from "../Common/Constants";
import {
  ID,
  NAME,
  EMAIL,
  ADDRESS,
  CURRENT_PASSWORD,
  NEW_PASSWORD,
  CONFIRM_NEW_PASSWORD,
  PICTURE,
  BIRTH_DATE,
} from "./Constants";
import { validatePasswordFields } from "./Validation";
import { withGlobalContext } from "../Context";
import { resetUserPassword } from "./Services";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";

class Profile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      [ID]: 0,
      [CURRENT_PASSWORD]: "",
      [NEW_PASSWORD]: "",
      [CONFIRM_NEW_PASSWORD]: "",
      showCalendar: false,
      errors: {},
      passwordVisibility: {
        [CURRENT_PASSWORD]: true,
        [NEW_PASSWORD]: true,
        [CONFIRM_NEW_PASSWORD]: true,
      },
    };
    this[CURRENT_PASSWORD] = null;
    this[NEW_PASSWORD] = null;
    this[CONFIRM_NEW_PASSWORD] = null;
  }

  componentDidMount() {
    this.setNavigationTitle();
  }

  setNavigationTitle = () => {
    const { navigation, setCurrentScreen } = this.props;
    setCurrentScreen(PROFILE);
    navigation.closeDrawer();
  };

  handleTextChange = (name, value) => {
    const { errors } = this.state;
    delete errors[name];
    if (name === CONFIRM_NEW_PASSWORD || name === NEW_PASSWORD) {
      delete errors[CONFIRM_NEW_PASSWORD];
      delete errors[NEW_PASSWORD];
    }
    this.setState({ [name]: value, errors });
  };

  togglePasswordVisibility = (name) => {
    const { passwordVisibility } = this.state;
    passwordVisibility[name] = !passwordVisibility[name];
    this.setState({ passwordVisibility });
  };

  savePassword = async () => {
    const { currentPassword, newPassword, newPasswordConfirm } = this.state;
    const {
      setLoader,
      startSnack,
      user: { id },
    } = this.props;
    const reqData = { currentPassword, newPassword, newPasswordConfirm, id };
    const errors = validatePasswordFields(reqData);
    const errorKeys = Object.keys(errors);
    if (errorKeys.length) {
      if (this[errorKeys[0]]) {
        this[errorKeys[0]].focus();
      }
      this.setState({ errors });
      return;
    }
    setLoader(true);
    try {
      const { data } = await resetUserPassword(reqData);
      if (data.status === 200) {
        startSnack(SUCCESS, "Updated password");
        this.setState({
          currentPassword: "",
          newPassword: "",
          newPasswordConfirm: "",
        });
      } else {
        startSnack(WARNING, data.message);
      }
    } catch (e) {
      console.log(e);
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  render() {
    const {
      currentPassword,
      newPassword,
      newPasswordConfirm,
      passwordVisibility,
      errors,
    } = this.state;
    return (
      <CustomScrollView>
        <Card>
          <Text style={Styles.basicTitle}>Change password</Text>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>Current password *</Text>
            <Input
              placeholder="Your current password"
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              value={currentPassword}
              onChangeText={(text) =>
                this.handleTextChange(CURRENT_PASSWORD, text)
              }
              secureTextEntry={passwordVisibility[CURRENT_PASSWORD]}
              rightIcon={
                currentPassword ? (
                  <Ionicons
                    name={
                      passwordVisibility[CURRENT_PASSWORD] ? "eye" : "eye-off"
                    }
                    style={Styles.passwordVisibilityIcon}
                    onPress={() =>
                      this.togglePasswordVisibility(CURRENT_PASSWORD)
                    }
                  />
                ) : null
              }
              errorStyle={Styles.inputErrorText}
              errorMessage={errors[CURRENT_PASSWORD]}
              ref={(ref) => {
                this[CURRENT_PASSWORD] = ref;
              }}
            />
          </View>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>New password *</Text>
            <Input
              placeholder="Choose a new password"
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              value={newPassword}
              onChangeText={(text) => this.handleTextChange(NEW_PASSWORD, text)}
              secureTextEntry={passwordVisibility[NEW_PASSWORD]}
              rightIcon={
                newPassword ? (
                  <Ionicons
                    name={passwordVisibility[NEW_PASSWORD] ? "eye" : "eye-off"}
                    style={Styles.passwordVisibilityIcon}
                    onPress={() => this.togglePasswordVisibility(NEW_PASSWORD)}
                  />
                ) : null
              }
              errorStyle={Styles.inputErrorText}
              errorMessage={errors[NEW_PASSWORD]}
              ref={(ref) => {
                this[NEW_PASSWORD] = ref;
              }}
            />
          </View>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>Confirm new password *</Text>
            <Input
              placeholder="Re-enter your new password"
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              value={newPasswordConfirm}
              onChangeText={(text) =>
                this.handleTextChange(CONFIRM_NEW_PASSWORD, text)
              }
              secureTextEntry={passwordVisibility[CONFIRM_NEW_PASSWORD]}
              rightIcon={
                newPasswordConfirm ? (
                  <Ionicons
                    name={
                      passwordVisibility[CONFIRM_NEW_PASSWORD]
                        ? "eye"
                        : "eye-off"
                    }
                    style={Styles.passwordVisibilityIcon}
                    onPress={() =>
                      this.togglePasswordVisibility(CONFIRM_NEW_PASSWORD)
                    }
                  />
                ) : null
              }
              errorStyle={Styles.inputErrorText}
              errorMessage={errors[CONFIRM_NEW_PASSWORD]}
              ref={(ref) => {
                this[CONFIRM_NEW_PASSWORD] = ref;
              }}
            />
          </View>
          <View style={Styles.saveButtonContainer}>
            <Button
              title="Change"
              buttonStyle={Styles.buttonSaveContainer}
              titleStyle={Styles.buttonSaveTitle}
              onPress={this.savePassword}
            />
          </View>
        </Card>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Profile);
