import React, { Component } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { GiftedChat } from "react-native-gifted-chat";
import { Dialogflow_V2 } from "react-native-dialogflow";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import BotAvatar from "../assets/bot.png";
import Config from "../assets/dialflow.json";
import { HEIGHT } from "../Common/Constants";
import moment from "moment";

const BOT_PROFILE = {
  _id: 2,
  name: "Doc",
  avatar: BotAvatar,
};

class MentalHealth extends Component {
  constructor(props) {
    super(props);
    this.state = {
      messages: [
        {
          _id: 1,
          text: "Hi, what mental health issues are you facing?",
          user: BOT_PROFILE,
          createdAt: new Date(),
        },
      ],
    };
  }

  componentDidMount() {
    this.configDialogFlow();
    this.setNavigationTitle();
  }

  configDialogFlow = () => {
    Dialogflow_V2.setConfiguration(
      Config.client_email,
      Config.private_key,
      Dialogflow_V2.LANG_ENGLISH_US,
      Config.project_id
    );
  };

  onSend = async (newMessages = []) => {
    const { messages } = this.state;
    this.setState({
      messages: GiftedChat.append(messages, newMessages),
    });
    const message = newMessages[0].text;
    Dialogflow_V2.requestQuery(
      message,
      (res) => this.handleBotResponse(res),
      (err) => console.log(err)
    );
  };

  onQuickReply = async (reply) => {
    const { messages } = this.state;
    this.setState({
      messages: GiftedChat.append(messages, reply),
    });
    const message = reply[0].value;
    Dialogflow_V2.requestQuery(
      message,
      (res) => this.handleBotResponse(res),
      (err) => console.log(err)
    );
  };

  handleBotResponse = (response) => {
    const { messages } = this.state;
    const text = response.queryResult.fulfillmentMessages[0].text.text[0];
    const newMessage = {
      _id: messages.length + 1,
      text,
      user: BOT_PROFILE,
    };
    this.setState({
      messages: GiftedChat.append(messages, [newMessage]),
    });
  };

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  handleNavigation = (screen) => {
    const { navigation } = this.props;
    // setCurrentScreen(EMERGENCY, () => {
    //   navigation.navigate(screen);
    // });
  };

  render() {
    const { messages } = this.state;
    return (
      <GiftedChat
        messages={messages}
        onSend={this.onSend}
        onQuickReply={this.onQuickReply}
        user={{ _id: 1 }}
        renderDay={() => null}
        renderTime={() => null}
      />
    );
  }
}

export default withGlobalContext(MentalHealth);
