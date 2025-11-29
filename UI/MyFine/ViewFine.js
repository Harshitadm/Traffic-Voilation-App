import React, { Component } from "react";
import { Alert, Image, View, Text } from "react-native";
import { Button } from "react-native-elements";
import Placeholder from "../assets/placeholder.jpg";
import { ERROR, ERROR_MESSAGE, SUCCESS } from "../Common/Constants";
import CustomScrollView from "../Common/CustomScrollView";
import { withGlobalContext } from "../Context";
import { makePayment } from "./Services";
import Styles from "./Styles";

class ViewFine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      processing: false,
    };
  }

  confirmPayment = () => {
    const {
      data,
      user: { id },
    } = this.props;
    return Alert.alert(
      "Confirm Payment",
      `The amount ₹${data.fine} will be automatically deducted from your account. Please press on 'Yes' to confirm your payment.`,
      [
        { text: "Yes", onPress: this.processPayment },
        {
          text: "No",
          style: "cancel",
        },
      ]
    );
  };

  processPayment = async () => {
    const { data, startSnack, onClose, refresh } = this.props;
    const { id: fine_id } = data;
    const req = { fine_id };
    this.setState({ processing: true });
    try {
      const { data } = await makePayment(req);
      if (data.status === 200) {
        startSnack(SUCCESS, "Transaction successful");
        onClose(refresh);
      } else {
        startSnack(ERROR, data.message);
        onClose();
      }
    } catch (e) {
      startSnack(ERROR, ERROR_MESSAGE);
      this.setState({ processing: false });
    }
  };

  render() {
    const { data, onClose, showPayButton } = this.props;
    const { processing } = this.state;
    return (
      <CustomScrollView>
        <View style={Styles.viewFineImageContainer}>
          <Image
            source={
              data.picture
                ? { uri: `data:image/png;base64, ${data.picture}` }
                : Placeholder
            }
            style={Styles.viewFineImage}
          />
        </View>
        <View style={Styles.viewFineDetails}>
          <Text style={Styles.viewFineTitle}>{data.user}</Text>
          <View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Reason</Text>
              <Text style={Styles.textRight}>{data.violation}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Officer</Text>
              <Text style={Styles.textRight}>{data.officer}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Location</Text>
              <Text style={Styles.textRight}>{data.location}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Caught on</Text>
              <Text style={Styles.textRight}>{data.date}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Due on</Text>
              <Text style={Styles.textRight}>{data.dueOn}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Amount</Text>
              <Text style={Styles.textRight}>{`₹${data.fine}`}</Text>
            </View>
            <View style={Styles.rowContainer}>
              <Text style={Styles.textLeft}>Payment status</Text>
              <Text style={Styles.textRight}>
                {data.paid ? "Paid" : "Not paid"}
              </Text>
            </View>
          </View>
        </View>
        <View style={Styles.viewFineButtonsContainer}>
          <Button
            containerStyle={[
              Styles.viewFineButtonBackContainer,
              showPayButton && !data.paid
                ? {}
                : Styles.viewFineButtonBackContainerFull,
            ]}
            buttonStyle={Styles.viewFineButtonBack}
            titleStyle={Styles.viewFineButtonBackTitle}
            title="Back"
            onPress={onClose}
            disabled={processing}
          />
          {showPayButton && !data.paid ? (
            <Button
              containerStyle={Styles.viewFineButtonPayContainer}
              buttonStyle={Styles.viewFineButtonPay}
              titleStyle={Styles.viewFineButtonPayTitle}
              title={processing ? "Processing" : "Pay"}
              onPress={this.confirmPayment}
              disabled={processing}
            />
          ) : null}
        </View>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(ViewFine);
