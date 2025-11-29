import React, { Component } from "react";
import { Text, View } from "react-native";
import { Input } from "react-native-elements";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import { ERROR, ERROR_MESSAGE } from "../Common/Constants";
import { getAllPayments } from "./Services";
import moment from "moment";

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      filter: "",
      payments: [],
    };
    this.originalPayments = [];
  }

  componentDidMount() {
    this.setNavigationTitle();
    this.getPaymentsData();
  }

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  getPaymentsData = async () => {
    const {
      setLoader,
      startSnack,
      user: { id, is_admin, is_cop },
    } = this.props;
    const showName = is_admin || is_cop;
    setLoader(true);
    try {
      const { data } = await getAllPayments({ id });
      if (data.status === 200) {
        const payments = data.payload.map((p) => {
          const { first_name, last_name } = p;
          return {
            id: p.id,
            amount: `Amount - ₹${p.fine_amount}`,
            violation: `${showName ? "Reason - " : ""}${p.violation}`,
            date: `Date - ${moment(p.payment_date).format("DD-MMM-YYYY")}`,
            status: !!p.status,
            statusText: `Transaction ${p.statusText ? "failed" : "successful"}`,
            name: `${first_name} ${last_name}`,
          };
        });
        if (payments.length === 0) {
          startSnack(null, "No payments made yet");
        }
        this.originalPayments = [...payments];
        this.setState({ payments });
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
    const {
      user: { is_admin, is_cop },
    } = this.props;
    let { payments } = this.state;
    payments = payments.sort((a, b) => b.id > a.id);
    const showName = is_admin || is_cop;
    return (
      <CustomScrollView onRefresh={this.getPaymentsData}>
        <View style={Styles.filterContainer}>
          <Input
            inputStyle={Styles.filterInputStyle}
            containerStyle={Styles.filterInputContainer}
            inputContainerStyle={Styles.filterInputContainerStyle}
            placeholder="Filter from payments..."
          />
        </View>
        <Text style={Styles.paymentHint}>
          Use the transaction ID if you contact us
        </Text>
        {payments.map((p) => (
          <Card key={p.id}>
            <Text style={Styles.paymentUserName}>
              {showName ? p.name : p.violation}
            </Text>
            {showName ? (
              <Text style={Styles.paymentViolation}>{p.violation}</Text>
            ) : null}
            <Text style={Styles.paymentDate}>{p.date}</Text>
            <Text style={Styles.paymentAmount}>{p.amount}</Text>
            {p.status ? (
              <AntDesign
                name="checkcircle"
                size={21}
                style={[Styles.paymentStatus, Styles.textSuccess]}
              />
            ) : (
              <Entypo
                name="circle-with-cross"
                size={23}
                style={[Styles.paymentStatus, Styles.textFail]}
              />
            )}
            <Text style={Styles.paymentRef}>{p.id}</Text>
          </Card>
        ))}
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Home);
