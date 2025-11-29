import React, { Component } from "react";
import { Image, Modal, Text, View } from "react-native";
import { Button } from "react-native-elements";
import { FontAwesome } from "@expo/vector-icons";
import Card from "../Common/Card";
import { CONFIRM_FINE } from "../Common/Constants";
import CustomScrollView from "../Common/CustomScrollView";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import Placeholder from "../assets/placeholder.jpg";

class ConfirmFine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showModal: false,
    };
  }

  componentDidMount() {
    this.setNavigationTitle();
  }

  setNavigationTitle = () => {
    const { navigation, setCurrentScreen } = this.props;
    setCurrentScreen(CONFIRM_FINE);
    navigation.closeDrawer();
  };

  showDocument = (name) => {
    this.openModal();
  };

  closeModal = () => {
    this.setState({ showModal: false });
  };

  openModal = () => {
    this.setState({ showModal: true });
  };

  render() {
    const { showModal } = this.state;
    return (
      <>
        <CustomScrollView>
          <Card>
            <Text style={Styles.basicTitle}>Citizen's Information</Text>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Name</Text>
              <Text style={Styles.textRight}>: John Doe</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Date of birth</Text>
              <Text style={Styles.textRight}>: 10-Jan-2000</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Registered</Text>
              <Text
                style={Styles.textRight}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                : Yes
              </Text>
            </View>
          </Card>
          <Card>
            <Text style={Styles.basicTitle}>Documents</Text>
            <View style={Styles.fineContainer}>
              <View style={Styles.fineImage} onTouchEnd={this.showDocument}>
                <Image source={Placeholder} style={Styles.fineImageAsset} />
              </View>
              <View style={Styles.fineDetails}>
                <Text style={Styles.fineTitle}>Aadhar Card</Text>
                <Text style={[Styles.fineLocation, Styles.documetAvailable]}>
                  Available
                </Text>
                <Text style={Styles.fineDueDate}>Uploaded on 10-Jul-2022</Text>
              </View>
            </View>
            <View style={Styles.fineContainer}>
              <View style={Styles.fineImage} onTouchEnd={this.showDocument}>
                <Image source={Placeholder} style={Styles.fineImageAsset} />
              </View>
              <View style={Styles.fineDetails}>
                <Text style={Styles.fineTitle}>PAN Card</Text>
                <Text style={[Styles.fineLocation, Styles.documetAvailable]}>
                  Available
                </Text>
                <Text style={Styles.fineDueDate}>Uploaded on 10-Jul-2022</Text>
              </View>
            </View>
            <View style={Styles.fineContainer}>
              <View style={Styles.fineImage} onTouchEnd={this.showDocument}>
                <Image source={Placeholder} style={Styles.fineImageAsset} />
              </View>
              <View style={Styles.fineDetails}>
                <Text style={Styles.fineTitle}>Driving License</Text>
                <Text style={[Styles.fineLocation, Styles.documetUnavailable]}>
                  Unavailable
                </Text>
                <Text style={Styles.fineDueDate}>Uploaded on 10-Jul-2022</Text>
              </View>
            </View>
          </Card>
          <Card>
            <Text style={Styles.basicTitle}>Violation Information</Text>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Officer on duty</Text>
              <Text style={Styles.textRight}>: John Doe</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Violation</Text>
              <Text style={Styles.textRight}>: Traffic signal</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Fine Amount</Text>
              <Text style={Styles.textRight}>: Rs.500</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Location</Text>
              <Text style={Styles.textRight}>: RPD Cross</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Date</Text>
              <Text style={Styles.textRight}>: 25-Jun-2022</Text>
            </View>
          </Card>
          <View style={Styles.saveButtonContainer}>
            <Button
              title="Confirm"
              buttonStyle={Styles.buttonSaveContainer}
              titleStyle={Styles.buttonSaveTitle}
              onPress={this.handleProceed}
            />
          </View>
        </CustomScrollView>
        <Modal transparent animationType="slide" visible={showModal}>
          <View style={Styles.modal}>
            <FontAwesome
              name="close"
              style={Styles.iconCloseModal}
              onPress={this.closeModal}
            />
            <View style={Styles.modalImageContianer}>
              <Image style={Styles.modalImage} source={Placeholder} />
            </View>
          </View>
        </Modal>
      </>
    );
  }
}

export default withGlobalContext(ConfirmFine);
