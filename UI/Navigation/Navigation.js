import React, { Component } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Header from "./Header";
import Home from "../Home/Home";
import Layout from "./Layout";
import {
  ADD_FINE,
  CONFIRM_FINE,
  DOCUMENTS,
  FINES,
  HOME,
  PAYMENT_HISTORY,
  PROFILE,
  VIEW_FINE,
  NOTIFICATIONS,
} from "../Common/Constants";
import Profile from "../Profile/Profile";
import MyFine from "../MyFine/MyFine";
import ViewFine from "../MyFine/ViewFine";
import PaymentHistory from "../PaymentHistory/PaymentHistory";
import Documents from "../Documents/Documents";
import AddFine from "../AddFine/AddFine";
import ConfirmFine from "../AddFine/ConfirmFine";
import Notifications from "../Notifications/Notifications";

const Drawer = createDrawerNavigator();

export default class Navigation extends Component {
  render() {
    return (
      <Drawer.Navigator
        drawerContent={(props) => <Layout {...props} />}
        initialRouteName={HOME}
      >
        <Drawer.Screen
          name={HOME}
          component={Home}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={FINES}
          component={MyFine}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={VIEW_FINE}
          component={ViewFine}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={PAYMENT_HISTORY}
          component={PaymentHistory}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={DOCUMENTS}
          component={Documents}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={ADD_FINE}
          component={AddFine}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={PROFILE}
          component={Profile}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={CONFIRM_FINE}
          component={ConfirmFine}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
        <Drawer.Screen
          name={NOTIFICATIONS}
          component={Notifications}
          options={{
            header: (props) => <Header {...props} />,
            headerShown: true,
          }}
        />
      </Drawer.Navigator>
    );
  }
}
