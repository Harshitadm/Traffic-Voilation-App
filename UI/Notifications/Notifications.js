import React, { Component } from "react";
import { Text, View } from "react-native";
import { Button, Input } from "react-native-elements";
import * as Notifications from "expo-notifications";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import { ERROR, ERROR_MESSAGE, SUCCESS, WARNING } from "../Common/Constants";
import {
  getDueDays,
  sendCommonNotifications,
  sendOverdueNotifications,
  setDueDays,
} from "./Services";

class NotificationsComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      due: 0,
      message: "",
    };
  }

  componentDidMount() {
    this.getCurrentDueDays();
    this.setNavigationTitle();
  }

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  getCurrentDueDays = async () => {
    const { setLoader, startSnack } = this.props;
    setLoader(true);
    try {
      const { data } = await getDueDays();
      if (data.status === 200) {
        this.setState({ due: data.payload });
      } else {
        startSnack(ERROR, ERROR_MESSAGE);
      }
    } catch (e) {
      console.log(e);
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  handlePushNotifications = async () => {
    const { permissions, setPermission, startSnack } = this.props;
    if (permissions.notifications) {
    } else {
      const { status } = Notifications.requestPermissionsAsync();
      setPermission("notifications", status === "granted");
      startSnack(WARNING, "Notifications permission is required");
    }
  };

  handleMessageChange = (message) => {
    this.setState({ message });
  };

  handleNavigation = (screen) => {
    const { navigation } = this.props;
    // setCurrentScreen(EMERGENCY, () => {
    //   navigation.navigate(screen);
    // });
  };

  handleDueDateChange = (due) => {
    this.setState({ due });
  };

  handleReminder = async () => {
    const { setLoader, startSnack } = this.props;
    setLoader(true);
    try {
      const { data } = await sendOverdueNotifications();
      if (data.status === 200) {
        startSnack(SUCCESS, "Notifications have been sent");
      } else {
        startSnack(ERROR, ERROR_MESSAGE);
      }
    } catch (e) {
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  handleNotify = async () => {
    const { setLoader, startSnack } = this.props;
    const { message } = this.state;
    if (!message) {
      startSnack(WARNING, "Message cannot be empty");
      return;
    }
    setLoader(true);
    try {
      const { data } = await sendCommonNotifications({ message });
      if (data.status === 200) {
        this.setState({ message: "" });
        startSnack(SUCCESS, "Notifications sent to all users");
      } else {
        startSnack(ERROR, ERROR_MESSAGE);
      }
    } catch (e) {
      console.log(e);
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  handleUpdateDueDate = async () => {
    const { setLoader, startSnack } = this.props;
    const { due } = this.state;
    if (!due) {
      startSnack(WARNING, "Invalid number of days");
    } else {
      setLoader(true);
      try {
        const { data } = await setDueDays({ date: due });
        if (data.status === 200) {
          startSnack(SUCCESS, "Updated successfully");
          this.getCurrentDueDays();
        } else {
          startSnack(ERROR, ERROR_MESSAGE);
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
    const { due, message } = this.state;
    console.log(due)
    return (
      <CustomScrollView onRefresh={this.getCurrentDueDays}>
        <Card>
          <Text style={Styles.cardTitle}>Send notifications to users</Text>
          <Text style={Styles.cardText}>
            You can send email notifications to all the users who haven't paid
            their fine(s) yet. Also, you can send a customized notification to
            all the users in case any announcement is to be made.
          </Text>
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>Configure due date</Text>
          <Text style={Styles.cardText}>
            This determines the number of days a person has to pay their
            fine(s).
          </Text>
          <View style={Styles.inputContainer}>
            <Text style={Styles.inputFieldLabel}>Number of days *</Text>
            <Input
              placeholder="Enter the maximum days"
              containerStyle={Styles.inputFieldContainer}
              inputStyle={Styles.inputFieldValue}
              errorStyle={Styles.inputError}
              onChangeText={(text) => this.handleDueDateChange(text)}
              value={due}
              ref={(ref) => {
                this.due = ref;
              }}
            />
          </View>
          <Button
            buttonStyle={[Styles.buttonSendStyle, { marginTop: 0 }]}
            titleStyle={Styles.buttonSendTitleStyle}
            title="Update"
            onPress={this.handleUpdateDueDate}
          />
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>Overdue notifications</Text>
          <Text style={Styles.cardText}>
            Click the button below to send notifications to the users with
            overdue fine(s).
          </Text>
          <Button
            buttonStyle={Styles.buttonSendStyle}
            titleStyle={Styles.buttonSendTitleStyle}
            title="Send"
            onPress={this.handleReminder}
          />
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>Custom notifications</Text>
          <Text style={Styles.cardText}>
            Have an announcement to make? Type in your message below and click
            on send!
          </Text>
          <View>
            <Input
              placeholder="Type your message here"
              inputStyle={Styles.inputStyle}
              labelStyle={Styles.inputLabel}
              inputContainerStyle={Styles.inputContainer}
              errorStyle={Styles.inputError}
              numberOfLines={6}
              multiline
              onChangeText={(text) => this.handleMessageChange(text)}
              value={message}
            />
          </View>
          <Button
            buttonStyle={Styles.buttonSendStyle}
            titleStyle={Styles.buttonSendTitleStyle}
            title="Send"
            onPress={this.handleNotify}
          />
        </Card>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(NotificationsComponent);
