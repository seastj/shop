import axios from "axios";

const shopUrl = "https://dummyjson.com/products";

const getShops = async () => {
  try {
    const res = await axios.get(shopUrl);
    return res.data.products;
  } catch (error) {
    console.log(error);
  }
};

export { getShops };
