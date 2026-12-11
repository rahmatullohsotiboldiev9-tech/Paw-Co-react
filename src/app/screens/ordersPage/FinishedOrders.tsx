import { Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";
import { Order } from "../../../lib/types/order";
import OrderCard, { EmptyOrders } from "./OrderCard";

/** REDUX SLICE & SELECTOR */
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedOrders?.map((order: Order) => (
          <OrderCard key={order._id} order={order} stage={"finished"} />
        ))}

        {(!finishedOrders || finishedOrders.length === 0) && (
          <EmptyOrders message={"No finished orders yet."} />
        )}
      </Stack>
    </TabPanel>
  );
}