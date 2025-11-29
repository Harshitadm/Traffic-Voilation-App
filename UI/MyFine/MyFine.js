import React, { Component } from "react";
import { Image, Modal, Text, View } from "react-native";
import { Input } from "react-native-elements";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import Placeholder from "../assets/placeholder.jpg";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import { ERROR, ERROR_MESSAGE, FINES } from "../Common/Constants";
import { getAllFines } from "./Services";
import moment from "moment";
import ViewFine from "./ViewFine";

class MyFine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fines: [],
      filter: "",
      showModal: false,
    };
    this.originalData = [];
    this.showClearText = false;
    this.modalDataOriginal = [];
    this.modalData = {};
  }

  componentDidMount() {
    this.setNavigationTitle();
    this.getFinesData();
  }

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  getFinesData = async () => {
    const {
      setLoader,
      startSnack,
      user: { id, is_admin, is_cop },
    } = this.props;
    this.showClearText = !(is_admin || is_cop);
    setLoader(true);
    try {
      const { data } = await getAllFines({ id });
      if (data.status === 200) {
        const clone1 = [...data.payload];
        const clone2 = [...data.payload];
        const newFines = clone1.map((d) => {
          const {
            user_first_name,
            user_last_name,
            officer_first_name,
            officer_last_name,
          } = d;
          return {
            id: d.id,
            violation: `Reason - ${d.violation}`,
            dueOn: `Due on - ${moment(d.due_date).format("DD-MMM-YYYY")}`,
            date: moment(d.date).format("DD-MMM-YYYY"),
            picture: d.picture,
            fine: `Fine - ₹${d.fine_amount}`,
            location: d.location,
            paid: !!d.is_paid,
            user: `${user_first_name} ${user_last_name}`,
            officer: `Officer - ${officer_first_name} ${officer_last_name}`,
            status: `Status - ${d.is_paid ? "Paid" : "Not paid"}`,
          };
        });
        this.modalDataOriginal = clone2.map((d) => {
          const {
            user_first_name,
            user_last_name,
            officer_first_name,
            officer_last_name,
          } = d;
          return {
            id: d.id,
            violation: d.violation,
            dueOn: moment(d.due_date).format("DD-MMM-YYYY"),
            date: moment(d.date).format("DD-MMM-YYYY"),
            picture: d.picture,
            fine: d.fine_amount,
            location: d.location,
            paid: !!d.is_paid,
            user: `${user_first_name} ${user_last_name}`,
            officer: `${officer_first_name} ${officer_last_name}`,
          };
        });
        if (clone1.length === 0) {
          startSnack(null, "You do not have any fines");
        }
        this.originalData = [...newFines];
        this.setState({ fines: [...newFines] });
      } else {
        startSnack(ERROR, data.message);
      }
    } catch (e) {
      startSnack(ERROR, ERROR_MESSAGE);
    } finally {
      setLoader(false);
    }
  };

  handleNavigation = (screen) => {
    const { navigation, setCurrentScreen } = this.props;
    setCurrentScreen(FINES, () => {
      navigation.navigate(screen);
    });
  };

  handleFilterChange = (filter) => {
    const newFilter = filter.toLowerCase();
    const fines = this.originalData.filter((f) => {
      return (
        f.violation.toLowerCase().includes(newFilter) ||
        f.location.toLowerCase().includes(newFilter) ||
        f.dueOn.toLowerCase().includes(newFilter) ||
        f.user.toLowerCase().includes(newFilter) ||
        f.status.toLowerCase().includes(newFilter) ||
        f.fine.toLowerCase().includes(newFilter)
      );
    });
    this.setState({ filter, fines });
  };

  closeModal = (refresh) => {
    this.modalData = {};
    this.setState({ showModal: false });
    if (typeof refresh === "function") {
      refresh();
    }
  };

  openModal = (data = {}) => {
    this.modalData = data;
    this.setState({ showModal: true });
  };

  render() {
    const { fines, filter, showModal } = this.state;
    return (
      <>
        <CustomScrollView onRefresh={this.getFinesData}>
          <View style={Styles.filterContainer}>
            <Input
              inputStyle={Styles.filterInputStyle}
              containerStyle={Styles.filterInputContainer}
              inputContainerStyle={Styles.filterInputContainerStyle}
              placeholder="Search for a violation..."
              onChangeText={(text) => this.handleFilterChange(text)}
              value={filter}
            />
          </View>
          {fines.map((f, i) => (
            <Card key={f.id}>
              <View
                style={Styles.fineContainer}
                // onTouchEnd={
                //   this.showClearText ? () => this.openModal() : () => {}
                // }
                onTouchEnd={() => this.openModal(this.modalDataOriginal[i])}
              >
                <View style={Styles.fineImage}>
                  <Image
                    source={
                      f.picture
                        ? { uri: `data:image/png;base64, ${f.picture}` }
                        : Placeholder
                    }
                    style={Styles.fineImageAsset}
                  />
                </View>
                <View style={Styles.fineDetails}>
                  <Text style={Styles.fineTitle}>{f.user}</Text>
                  <Text style={Styles.fineAmount}>{f.violation}</Text>
                  {/* <Text
                  style={Styles.fineLocation}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  >
                  {f.location}
                </Text> */}
                  <Text style={Styles.fineAmount}>{f.fine}</Text>
                  <Text style={Styles.fineDueDate}>{f.dueOn}</Text>
                  <Text style={Styles.fineAmount}>{f.status}</Text>
                  {f.paid ? (
                    <AntDesign name="checkcircle" style={Styles.iconPaid} />
                  ) : (
                    <MaterialIcons name="error" style={Styles.iconPending} />
                  )}
                </View>
              </View>
            </Card>
          ))}
        </CustomScrollView>
        <Modal transparent animationType="slide" visible={showModal}>
          <CustomScrollView>
            <ViewFine
              showPayButton={this.showClearText}
              data={this.modalData}
              onClose={this.closeModal}
              refresh={this.getFinesData}
            />
          </CustomScrollView>
        </Modal>
      </>
    );
  }
}

export default withGlobalContext(MyFine);
