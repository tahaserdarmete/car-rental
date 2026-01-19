import type {Car} from "../types";

const formatData = (car: Car) => {
  // nesne içerisindeki istenilen değerler
  const accepted = [
    "make",
    "model",
    "year",
    "fuelType",
    "cylinders",
    "drive",
    "trany",
    "vclass",
    "tcharger",
    "startstop",
    "co2",
    "displ",
    "atvtype",
  ];

  // nesneyi diziye çevir
  const arr = Object.entries(car).filter(([key]) => accepted.includes(key));

  return arr;
};

export default formatData;
