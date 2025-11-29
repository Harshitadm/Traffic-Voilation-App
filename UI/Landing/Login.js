import React, { Component } from "react";
import { View, Text, Image } from "react-native";
import { Input, Button } from "react-native-elements";
import { Ionicons } from "@expo/vector-icons";
import ImageSource from "../assets/landing_login.jpg";
import Styles from "./Styles";
import { withGlobalContext } from "../Context";
import { ERROR, ERROR_MESSAGE, LANDING } from "../Common/Constants";
import CustomScrollView from "../Common/CustomScrollView";
import { PASSWORD, PHONE } from "./Constants";
import { validateLoginFields } from "./Validation";
import { loginUser } from "./Services";

class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      errors: {},
      formData: {
        [PHONE]: "",
        [PASSWORD]: "",
      },
    };
    this[PHONE] = null;
    this[PASSWORD] = null;
  }

  handleTextChange = (name, text) => {
    const { errors, formData } = this.state;
    formData[name] = text;
    delete errors[name];
    this.setState({ errors, formData });
  };

  handleLogin = async () => {
    const { login, setLoader, startSnack } = this.props;
    const { formData } = this.state;
    const errors = validateLoginFields(formData);
    const [firstError = null] = Object.keys(errors);
    if (firstError) {
      this.setState({ errors });
      this[firstError].focus();
    }
    setLoader(true);
    try {
      const { data } = await loginUser(formData);
      if (data.status === 200) {
        login(data.payload);
      } else {
        startSnack(ERROR, data.message);
      }
    } catch (e) {
      console.log(e);
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  render() {
    const { navigation } = this.props;
    const { errors, formData } = this.state;
    return (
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
          <Text style={Styles.title}>Welcome back!</Text>
          <View style={Styles.titleBottomBorder}></View>
        </View>
        <View style={Styles.formContainer}>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>Phone *</Text>
            <Input
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              placeholder="Phone number"
              ref={(ref) => {
                this[PHONE] = ref;
              }}
              onChangeText={(text) => this.handleTextChange(PHONE, text)}
              value={formData[PHONE]}
              errorStyle={Styles.inputErrorText}
              errorMessage={errors[PHONE]}
            />
          </View>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>Password *</Text>
            <Input
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              placeholder="Password"
              ref={(ref) => {
                this[PASSWORD] = ref;
              }}
              onChangeText={(text) => this.handleTextChange(PASSWORD, text)}
              value={formData[PASSWORD]}
              errorStyle={Styles.inputErrorText}
              errorMessage={errors[PASSWORD]}
              secureTextEntry
            />
          </View>
          <Button
            title="LOGIN"
            containerStyle={Styles.buttonLoginContainer}
            buttonStyle={Styles.buttonLogin}
            titleStyle={Styles.buttonLoginTitle}
            onPress={this.handleLogin}
          />
        </View>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Login);
