import { useSelector } from "react-redux";
import store from "../../store";
import { useEffect } from "react";

function Customer() {
  const customer = useSelector((store) => store.customer);
  // useEffect(() => {
  //   console.log(customer);
  // }, [customer]);
  return <h2>👋 Welcome, {customer.fullName}</h2>;
}

export default Customer;
