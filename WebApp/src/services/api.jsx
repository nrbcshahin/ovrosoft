import axios, { HttpStatusCode } from "axios";
import { baseUrl } from "../helpers/constants";

const postApi = async (url, data = {}) => {

  return await axios
    .post(baseUrl + url, data, {
      headers: {
        Authorization: "Bearer ",
        "Content-Type": "application/json",
      },
    })
    .then((r) => {
      return r.data;
    })
    .catch((error) => {
      const status = error?.response?.status;

      if (status === HttpStatusCode.Unauthorized) {
        window.location = '/login';
      }

      if (status === undefined) {
        return {
          success: false,
          message: "Ex : " + error.message,
        };
      }

      return {
        success: false,
        message: "Ex : " + error.message,
      };
    });
};

export { postApi };
