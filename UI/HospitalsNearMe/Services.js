import axios from "axios";
import { PLACES_API } from "../Common/Constants";

export const getPlaces = (params) => axios.get(PLACES_API, { params });
