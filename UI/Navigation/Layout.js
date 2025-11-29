import React, { Component } from "react";
import { View, Text } from "react-native";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import {
  AntDesign,
  Entypo,
  FontAwesome,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from "@expo/vector-icons";
import Styles from "./Styles";
import {
  ADD_FINE,
  DOCUMENTS,
  FINES,
  HOME,
  HOSPITALS_NEAR_ME,
  NOTIFICATIONS,
  PAYMENT_HISTORY,
  PROFILE,
} from "../Common/Constants";
import { withGlobalContext } from "../Context";

class Layout extends Component {
  handleNavigation = async (screen) => {
    const { navigation, setCurrentScreen } = this.props;
    setCurrentScreen(screen, () => {
      navigation.closeDrawer();
      navigation.navigate(screen);
    });
  };

  isActiveScreen = (screen) => {
    const { currentScreen } = this.props;
    return currentScreen === screen ? Styles.optioncontainerActive : {};
  };

  handleLogout = () => {
    const { logout } = this.props;
    logout();
  };

  render() {
    const {
      user: { is_cop, is_admin, first_name, last_name },
    } = this.props;
    const isAdmin = !!is_admin;
    const isCop = !!is_cop;
    return (
      <DrawerContentScrollView style={Styles.container} scrollEnabled={false}>
        <View style={Styles.profileDetailsContainer}>
          <Text style={Styles.profileTitle}>FINE MANAGER</Text>
          <Text
            style={Styles.profileSecondaryText}
          >{`${first_name} ${last_name}`}</Text>
        </View>
        <View style={Styles.options}>
          <View
            style={[Styles.optionContainer, this.isActiveScreen(HOME)]}
            onTouchEnd={() => this.handleNavigation(HOME)}
          >
            <View style={Styles.iconContainer}>
              <FontAwesome name="home" style={Styles.iconHome} />
            </View>
            <Text style={Styles.optionText}>Home</Text>
          </View>
          {isCop ? (
            <View
              style={[Styles.optionContainer, this.isActiveScreen(ADD_FINE)]}
              onTouchEnd={() => this.handleNavigation(ADD_FINE)}
            >
              <View style={Styles.iconContainer}>
                <MaterialIcons name="post-add" style={Styles.iconAddFine} />
              </View>
              <Text style={Styles.optionText}>Add Fines</Text>
            </View>
          ) : null}
          <View
            style={[Styles.optionContainer, this.isActiveScreen(FINES)]}
            onTouchEnd={() => this.handleNavigation(FINES)}
          >
            <View style={Styles.iconContainer}>
              <FontAwesome5 name="money-check-alt" style={Styles.iconFines} />
            </View>
            <Text style={Styles.optionText}>Fines</Text>
          </View>
          {isAdmin || !isCop ? (
            <View
              style={[
                Styles.optionContainer,
                this.isActiveScreen(PAYMENT_HISTORY),
              ]}
              onTouchEnd={() => this.handleNavigation(PAYMENT_HISTORY)}
            >
              <View style={Styles.iconContainer}>
                <FontAwesome name="history" style={Styles.iconHistory} />
              </View>
              <Text style={Styles.optionText}>Payment History</Text>
            </View>
          ) : null}
          {isCop || isAdmin ? null : (
            <>
              <View
                style={[Styles.optionContainer, this.isActiveScreen(DOCUMENTS)]}
                onTouchEnd={() => this.handleNavigation(DOCUMENTS)}
              >
                <View style={Styles.iconContainer}>
                  <Ionicons name="document" style={Styles.iconDocuments} />
                </View>
                <Text style={Styles.optionText}>Documents</Text>
              </View>
            </>
          )}
          {isAdmin ? (
            <View
              style={[
                Styles.optionContainer,
                this.isActiveScreen(NOTIFICATIONS),
              ]}
              onTouchEnd={() => this.handleNavigation(NOTIFICATIONS)}
            >
              <View style={Styles.iconContainer}>
                <Ionicons
                  name="notifications"
                  style={Styles.iconNotifications}
                />
              </View>
              <Text style={Styles.optionText}>Notifications</Text>
            </View>
          ) : null}
          <View
            style={[Styles.optionContainer, this.isActiveScreen(PROFILE)]}
            onTouchEnd={() => this.handleNavigation(PROFILE)}
          >
            <View style={Styles.iconContainer}>
              <Entypo name="lock" style={Styles.iconProfile} />
            </View>
            <Text style={Styles.optionText}>Manage Password</Text>
          </View>
          <View style={Styles.optionContainer} onTouchEnd={this.handleLogout}>
            <View style={Styles.iconContainer}>
              <Ionicons name="exit" style={Styles.iconLogout} />
            </View>
            <Text style={Styles.optionText}>Logout</Text>
          </View>
        </View>
      </DrawerContentScrollView>
    );
  }
}

export default withGlobalContext(Layout);
