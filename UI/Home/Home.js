import React, { Component } from "react";
import { Image, Text, View } from "react-native";
import HomeImage from "../assets/home_1.png";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";

class Home extends Component {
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
        <Card>
          <Text style={Styles.cardTitle}>What is this application about?</Text>
          <Text style={Styles.cardText}>
            Fine Management application helps you get information about your
            past violations and the pending fine you owe to the authorities. You
            also get a notification for your fines and can pay the amount
            online.
          </Text>
        </Card>
        <View style={Styles.imageContainer}>
          <Image source={HomeImage} style={Styles.image} />
        </View>
        <Card>
          <Text style={Styles.cardTitle}>How does this work?</Text>
          <Text style={Styles.cardText}>
            Government officials such as a cop who has caught you evading rules
            will enter the violation information based on your identity. All
            such records will be stored with us and can be accessible by
            authorized people including you.
          </Text>
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>Some common safety rules</Text>
          <Text style={Styles.cardText}>
            - Avoid distractions while driving
          </Text>
          <Text style={Styles.cardText}>- Do not cross the speed limits</Text>
          <Text style={Styles.cardText}>
            - Follow traffic signals and maintain lane discipline
          </Text>
          <Text style={Styles.cardText}>- Give way for emergency vehicles</Text>
          <Text style={Styles.cardText}>- Maintain a safe distance</Text>
          <Text style={Styles.cardText}>
            - Be careful while overtaking, do so from right
          </Text>
        </Card>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Home);
