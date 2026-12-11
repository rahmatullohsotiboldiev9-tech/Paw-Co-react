import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePausedOrders } from "./selector";
import { Messages } from "../../../lib/config";
import { Order, OrderUpdateInput } from "../../../lib/types/order";
import { useGlobals } from "../../hooks/useGlobals";
import { T } from "../../../lib/types/common";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import OrderCard, { EmptyOrders } from "./OrderCard";
import { getMissingFields } from "../../../lib/utils/validation";

/** REDUX SLICE & SELECTOR */
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders })
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /** HANDLERS **/
  const deleteOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const orderId = e.currentTarget.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.DELETE,
      };

      const confirmation = window.confirm("Do you want to delete the order?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const processOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const missing = getMissingFields(authMember);
      if (missing.length > 0) {
        throw new Error(
          `Please fill in your ${missing.join(", ")} in your profile before paying.`
        );
      }

      const orderId = e.currentTarget.value;   // <- only ONE of these
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.PROCESS,
      };

      const confirmation = window.confirm(
        "Do you want to proceed with payment?"
      );
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const sortedOrders = Array.isArray(pausedOrders)
    ? [...pausedOrders].sort(
      (a: Order, b: Order) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    : [];

  return (
    <TabPanel value={"1"}>
      <Stack>
        {sortedOrders.map((order: Order) => (
          <OrderCard key={order._id} order={order} stage={"paused"}>
            <Button
              value={order._id}
              onClick={deleteOrderHandler}
              variant="outlined"
              disableElevation
              className={"order-btn order-btn-danger"}
            >
              Cancel order
            </Button>
            <Button
              value={order._id}
              onClick={processOrderHandler}
              variant="contained"
              disableElevation
              className={"order-btn order-btn-primary"}
            >
              Pay now
            </Button>
          </OrderCard>
        ))}

        {sortedOrders.length === 0 && (
          <EmptyOrders message={"No orders waiting for payment."} />
        )}
      </Stack>
    </TabPanel>
  );
}