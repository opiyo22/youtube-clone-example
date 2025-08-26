export const API_KEY = "AIzaSyBKbFp1Vf0sUln7At3z9bN_QUj9KT0z914";

export const value_converter = (value) => {
  if (value >= 1000000) {
    return Math.floor(value / 1000000) + "M";
  } else if (value >= 1000) {
    return Math.floor(value / 1000) + "K";
  } else {
    return value;
  }
};
