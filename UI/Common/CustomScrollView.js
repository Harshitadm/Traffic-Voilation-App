import React from "react";
import {
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  RefreshControl,
} from "react-native";
import { withGlobalContext } from "../Context";
import Styles from "./Styles";

function CustomScrollView({ loader, onRefresh, children }) {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView
        style={Styles.customScrollView}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={loader} onRefresh={onRefresh} />
        }
      >
        {children}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

export default withGlobalContext(CustomScrollView);

CustomScrollView.defaultProps = {
  refresh: false,
  onRefresh: () => {},
  children: null,
};
