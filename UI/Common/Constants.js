import { Dimensions } from "react-native";
import Constants from "expo-constants";

export const API_URL = "https://3684-2401-4900-4bb5-deb8-7c6a-40d0-5ab4-a6be.in.ngrok.io";
export const PLACES_API = "https://api.valueserp.com/search";

export const SMS_API = `https://www.fast2sms.com/dev/bulkV2?authorization=FtY1rNavVwc3hoD6d5sPeRUQ2njSqMzyLJOkXlTHiGZuC8gxb4EuWacg1lB7JYHpx4AMd5FRnC6ZXUiS&route=q&language=unicode&flash=0`;

// Background tasks
export const BACKGROUND_TASK_LOCATION_MANAGER = "SafetyApp_LocationManager";
export const BACKGROUND_TASK_MOTION_MONITOR = "SafetyApp_MotionMonitor";

// Device dimensions
export const STATUS_BAR_HEIGHT = Constants.statusBarHeight;
export const HEIGHT = Dimensions.get("screen").height;
export const WIDTH = Dimensions.get("screen").width;

// Snack constants
export const ERROR = "error";
export const WARNING = "warning";
export const SUCCESS = "success";

// Screen Names
export const HOME = "Home";
export const FINES = "Fines";
export const LANDING = "Landing";
export const REGISTER = "Register";
export const LOGIN = "Login";
export const PROFILE = "Password";
export const MENTAL_HEALTH = "Pay";
export const CHAT_BOT = "Documents";
export const HOSPITALS_NEAR_ME = "Help";
export const VIEW_FINE = "View Fine";
export const PAYMENT_HISTORY = "Payment History";
export const DOCUMENTS = "Documents";
export const ADD_FINE = "Add Fine";
export const CONFIRM_FINE = "Confirm Fine";
export const NOTIFICATIONS = "Notifications";

// Store keys
export const USER_CONTACTS = "contacts";
export const USER_LOCATION = "location";
export const USER_PERMISSIONS = "permissions";
export const USER_SETTINGS = "settings";
export const USER_DETAILS = "userDetails";
export const STORE_API_URL = "apiURL";

// Messages
export const ERROR_MESSAGE = "Someting went wrong";
export const EMERGENCY_MESSAGE =
  "EMERGENCY: The sender of this message is caught in a bad situation and needs your immediate help!";
