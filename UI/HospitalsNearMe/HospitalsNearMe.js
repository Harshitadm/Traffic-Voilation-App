import React, { Component } from "react";
import { View, Text, Image } from "react-native";
import MapView from "react-native-maps";
import * as Location from "expo-location";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import ImageSource from "../assets/home_1.jpg";
import { getPlaces } from "./Services";

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [
        {
          address:
            'N0. 3, 1st Floor, "Shri Datta Complex, Kadolkar Galli, Belagavi, Karnataka 590003',
          category: undefined,
          phone: undefined,
          title: "Positive Vibes",
        },
        {
          address:
            "Shivdurga Apartments, Shop No. 5, Ground Floor, Second Cross Rd, Near Bhandurge Hospital, Bhagya Nagar, Belagavi, Karnataka 590006",
          category: "Family counselor",
          phone: "091085 22899",
          title: "Naturecare Counseling & Healing Centre",
        },
      ],
      loader: false,
      location: null,
    };
  }

  componentDidMount() {
    this.getUserLocation();
    this.setNavigationTitle();
  }

  getNearbyHospitals = async () => {
    const { location } = this.state;
    try {
      const { data } = await getPlaces({
        api_key: "C6D41924278B44E3A66DCB87027AD1E7",
        q: "psychiatrist",
        gl: "in",
        hl: "en",
        location: location,
        google_domain: "google.co.in",
        device: "desktop",
        search_type: "places",
      });
      if (data.places_results) {
        let newDataArray = data.places_results;
        if (data.places_results.length > 10) {
          newDataArray.splice(0, 10);
        }
        newDataArray = newDataArray.map((d) => ({
          address: d.address,
          category: d.category,
          phone: d.phone,
          title: d.title,
        }));
        this.setState({ data: newDataArray });
      }
    } catch (e) {
      console.log(e);
    } finally {
      this.setState({ loader: false });
    }
  };

  getUserLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status === "granted") {
      const {
        coords: { latitude, longitude },
      } = await Location.getCurrentPositionAsync({});
      const [locationName = {}] = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });
      const { city } = locationName;
      // this.setState({ location: city }, this.getNearbyHospitals);
    }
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
    const { data, loader } = this.state;
    console.log(data);
    return (
      <CustomScrollView>
        {loader ? (
          <Text>Loading...</Text>
        ) : (
          data.map((d) => (
            <Card key={d.title}>
              <Text style={Styles.cardTitle}>
                {d.title} {d.category ? `(${d.category})` : ""}
              </Text>
              {d.address ? (
                <Text style={Styles.cardText}>
                  <Text style={Styles.cardTitleName}>Address: </Text>
                  {d.address}
                </Text>
              ) : null}
              {d.phone ? (
                <Text style={Styles.cardText}>
                  <Text style={Styles.cardTitleName}>Contact: </Text>
                  {d.phone}
                </Text>
              ) : null}
            </Card>
          ))
        )}
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Home);
