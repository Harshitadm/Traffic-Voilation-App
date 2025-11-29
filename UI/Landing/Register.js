import React, { Component } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { Input, Button } from "react-native-elements";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import ImageSource from "../assets/landing_register.jpg";
import Styles from "./Styles";
import { withGlobalContext } from "../Context";
import { ERROR, ERROR_MESSAGE, LANDING, LOGIN, SUCCESS } from "../Common/Constants";
import CustomScrollView from "../Common/CustomScrollView";
import {
  BIRTH_DATE,
  EMAIL,
  FIRST_NAME,
  LAST_NAME,
  PASSWORD,
  PHONE,
} from "./Constants";
import moment from "moment";
import { validateRegisterFields } from "./Validation";
import { registerUser } from "./Services";

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      errors: {},
      formData: {
        [BIRTH_DATE]: new Date(),
        [FIRST_NAME]: "",
        [LAST_NAME]: "",
        [PHONE]: "",
        [PASSWORD]: "",
        [EMAIL]: "",
      },
      showCalendar: false,
      showPassword: false,
    };
    this[FIRST_NAME] = null;
    this[LAST_NAME] = null;
    this[BIRTH_DATE] = null;
    this[PHONE] = null;
    this[EMAIL] = null;
    this[PASSWORD] = null;
  }

  handleDateChange = (name, value) => {
    const { formData } = this.state;
    formData[name] = new Date(value);
    this.setState({ formData, showCalendar: false });
  };

  handleTextChange = (name, value) => {
    const { errors, formData } = this.state;
    formData[name] = value;
    delete errors[name];
    this.setState({ errors, formData });
  };

  showCalendar = () => {
    this.setState({ showCalendar: true });
  };

  togglePasswordVisibility = () => {
    const { showPassword } = this.state;
    this.setState({ showPassword: !showPassword });
  };

  handleRegister = async () => {
    const { navigation, setLoader, startSnack } = this.props;
    const { formData } = this.state;
    const errors = validateRegisterFields(formData);
    const [firstError = null] = Object.keys(errors);
    if (firstError) {
      this.setState({ errors });
      this[firstError].focus();
      return;
    } else {
      setLoader(true);
      try {
        const { data } = await registerUser({
          ...formData,
          [BIRTH_DATE]: moment(formData[BIRTH_DATE]).format(),
        });
        if (data.status === 200) {
          startSnack(SUCCESS, "Successfully registered");
          navigation.navigate(LOGIN);
        } else {
          startSnack(ERROR, data.message);
        }
      } catch (e) {
        console.log(e);
        startSnack(ERROR, ERROR_MESSAGE);
      } finally {
        setLoader(false);
      }
    }
  };

  render() {
    const { navigation } = this.props;
    const { errors, formData, showCalendar, showPassword } = this.state;
    return (
      <>
        <CustomScrollView>
          <View>
            <Ionicons
              onPress={() => navigation.navigate(LANDING)}
              style={Styles.icon}
              name="arrow-back"
            />
          </View>
          <View style={Styles.imageContainer}>
            <Image style={Styles.image} source={ImageSource} />
          </View>
          <View style={Styles.header}>
            <Text style={Styles.title}>Create new account</Text>
            <View style={Styles.titleBottomBorder}></View>
          </View>
          <View style={Styles.formContainer}>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>First name *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="First name"
                ref={(ref) => {
                  this[FIRST_NAME] = ref;
                }}
                onChangeText={(text) => this.handleTextChange(FIRST_NAME, text)}
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[FIRST_NAME]}
                value={formData[FIRST_NAME]}
              />
            </View>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>Last name *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="Last name"
                ref={(ref) => {
                  this[LAST_NAME] = ref;
                }}
                onChangeText={(text) => this.handleTextChange(LAST_NAME, text)}
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[LAST_NAME]}
                value={formData[LAST_NAME]}
              />
            </View>
            <View style={Styles.inputContainer} onTouchEnd={this.showCalendar}>
              <Text style={Styles.inputFieldLabel}>Date of birth *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="DD-MM-YYYY"
                value={moment(formData[BIRTH_DATE]).format("DD-MM-YYYY")}
                onTouchEnd={this.showCalendar}
                ref={(ref) => {
                  this[BIRTH_DATE] = ref;
                }}
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[BIRTH_DATE]}
                disabled
              />
            </View>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>Email address *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="Email as per your aadhar"
                ref={(ref) => {
                  this[EMAIL] = ref;
                }}
                onChangeText={(text) => this.handleTextChange(EMAIL, text)}
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[EMAIL]}
                value={formData[EMAIL]}
              />
            </View>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>Phone *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="Phone as per your aadhar"
                ref={(ref) => {
                  this[PHONE] = ref;
                }}
                onChangeText={(text) => this.handleTextChange(PHONE, text)}
                errorStyle={Styles.inputErrorText}
                errorMessage={errors[PHONE]}
                value={formData[PHONE]}
              />
            </View>
            <View style={Styles.inputContainer}>
              <Text style={Styles.inputFieldLabel}>Password *</Text>
              <Input
                containerStyle={Styles.inputFieldContainer}
                inputStyle={Styles.inputFieldValue}
                placeholder="Type your password"
                ref={(ref) => {
                  this[PASSWORD] = ref;
                }}
                onChangeText={(text) => this.handleTextChange(PASSWORD, text)}
                errorStyle={Styles.inputErrorText}
                secureTextEntry={!showPassword}
                errorMessage={errors[PASSWORD]}
                value={formData[PASSWORD]}
              />
              {formData[PASSWORD] ? (
                <Text
                  style={Styles.textPasswordVisibility}
                  onPress={this.togglePasswordVisibility}
                >
                  {showPassword ? "hide" : "show"} password
                </Text>
              ) : null}
            </View>
            <Button
              title="REGISTER"
              containerStyle={Styles.buttonLoginContainer}
              buttonStyle={Styles.buttonLogin}
              titleStyle={Styles.buttonLoginTitle}
              onPress={this.handleRegister}
            />
          </View>
        </CustomScrollView>
        {showCalendar ? (
          <DateTimePicker
            testID="dateTimePicker"
            value={formData[BIRTH_DATE]}
            mode="date"
            display="default"
            onChange={(x, value) => this.handleDateChange(BIRTH_DATE, value)}
            maximumDate={new Date()}
          />
        ) : null}
      </>
    );
  }
}

export default withGlobalContext(Login);
