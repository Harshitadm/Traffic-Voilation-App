import React, { Component } from "react";
import { Image, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { withGlobalContext } from "../Context";
import Placeholder from "../assets/placeholder.jpg";
import Styles from "./Styles";
import CustomScrollView from "../Common/CustomScrollView";
import Card from "../Common/Card";
import { AADHAR_CARD, DRIVING_LICENSE, PAN_CARD } from "./Constants";
import { ERROR, ERROR_MESSAGE, SUCCESS } from "../Common/Constants";
import { updateDocument } from "./Services";

class Documents extends Component {
  constructor(props) {
    super(props);
    this.state = {
      documents: {
        [AADHAR_CARD]: null,
        [PAN_CARD]: null,
        [DRIVING_LICENSE]: null,
      },
    };
  }

  componentDidMount() {
    this.initializeDocuments();
    this.setNavigationTitle();
  }

  setNavigationTitle = () => {
    const { navigation } = this.props;
    navigation.closeDrawer();
  };

  initializeDocuments = () => {
    const { user: { aadhar, pan, driving_license } } = this.props;
    const documents = { aadhar, pan, driving_license };
    this.setState({ documents });
  }

  handleImageSelection = async (name) => {
    const { documents } = this.state;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });
    if (!result.cancelled) {
      documents[name] = result.base64;
    }
    this.setState({ documents }, () => this.handleDocumentChange(name));
  };

  handleDocumentChange = async (name) => {
    const { setLoader, startSnack, login, user } = this.props;
    const { documents } = this.state;
    const req = {
      id: user.id,
      name,
      document: documents[name],
    };
    setLoader(true);
    try {
      const { data } = await updateDocument(req);
      console.log(data);
      if (data.status === 200) {
        startSnack(SUCCESS, "Document uploaded");
        login({
          ...user,
          [name]: documents[name],
        });
        console.log("YES");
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
    const { documents } = this.state;

    return (
      <CustomScrollView>
        <Card>
          <Text style={Styles.cardTitle}>Aadhar Card</Text>
          <View
            style={Styles.imageContainer}
            onTouchEnd={() => this.handleImageSelection(AADHAR_CARD)}
          >
            {documents[AADHAR_CARD] ? (
              <Image
                source={{
                  uri: `data:image/png;base64, ${documents[AADHAR_CARD]}`,
                }}
                style={Styles.image}
              />
            ) : (
              <Image source={Placeholder} style={Styles.image} />
            )}
          </View>
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>PAN Card</Text>
          <View
            style={Styles.imageContainer}
            onTouchEnd={() => this.handleImageSelection(PAN_CARD)}
          >
            {documents[PAN_CARD] ? (
              <Image
                source={{ uri: `data:image/png;base64, ${documents[PAN_CARD]}` }}
                style={Styles.image}
              />
            ) : (
              <Image source={Placeholder} style={Styles.image} />
            )}
          </View>
        </Card>
        <Card>
          <Text style={Styles.cardTitle}>Driving License</Text>
          <View
            style={Styles.imageContainer}
            onTouchEnd={() => this.handleImageSelection(DRIVING_LICENSE)}
          >
            {documents[DRIVING_LICENSE] ? (
              <Image
                source={{
                  uri: `data:image/png;base64, ${documents[DRIVING_LICENSE]}`,
                }}
                style={Styles.image}
              />
            ) : (
              <Image source={Placeholder} style={Styles.image} />
            )}
          </View>
        </Card>
      </CustomScrollView>
    );
  }
}

export default withGlobalContext(Documents);
