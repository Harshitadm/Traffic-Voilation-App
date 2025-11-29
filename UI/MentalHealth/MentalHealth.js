import React, { Component } from "react";
import { View, Text, Image } from "react-native";
import { Video, AVPlaybackStatus } from "expo-av";
import VideoSource from "../assets/mental_health.mp4";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import ImageSource from "../assets/home_1.jpg";

class MentalHealth extends Component {
  componentDidMount() {
    this.setNavigationTitle();
  }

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
    return (
      <CustomScrollView>
        <Video
          shouldPlay
          style={Styles.video}
          source={VideoSource}
          useNativeControls
          resizeMode="contain"
          isLooping
        />
        <Card>
          <Text style={Styles.cardTitle}>Motivation</Text>
          <Text style={Styles.cardText}>
            The advice we'd give to somebody that's silently struggling is:
            You don't have to live that way. You don't have to struggle in
            silence. You can be un-silent. You can live well with a mental
            health condition, as long as you open up to somebody about it,
            because it's really important you share your experience with
            people so that you can get the help that you need.
          </Text>
        </Card>
        <Text style={Styles.motivation}>
          There is a crack in everything, that’s how the light gets in
        </Text>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(MentalHealth);
