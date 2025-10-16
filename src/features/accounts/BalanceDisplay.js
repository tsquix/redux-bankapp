import { useEffect } from "react";
import { useSelector } from "react-redux";

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay() {
  const { balance } = useSelector((store) => store.account);
  // console.log(balance);
  // useEffect(() => {
  //   console.log(balance);
  // }, [balance]);
  return <div className="balance">{formatCurrency(balance)}</div>;
}

export default BalanceDisplay;
