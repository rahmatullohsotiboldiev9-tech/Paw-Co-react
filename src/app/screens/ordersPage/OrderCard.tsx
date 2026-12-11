import { ReactNode, useState } from "react";
import moment from "moment";
import { serverApi } from "../../../lib/config";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";

export type OrderStage = "paused" | "process" | "finished";

const STATUS_LABEL: Record<OrderStage, string> = {
    paused: "Awaiting payment",
    process: "In process",
    finished: "Finished",
};

const STEPS = ["Order placed", "In process", "Received"];
const CURRENT_STEP: Record<OrderStage, number> = {
    paused: 0,
    process: 1,
    finished: 2,
};

interface OrderCardProps {
    order: Order;
    stage: OrderStage;
    /** Buttons shown at the bottom right of the card */
    children?: ReactNode;
}

export default function OrderCard(props: OrderCardProps) {
    const { order, stage, children } = props;
    const [copied, setCopied] = useState(false);
    const orderNumber = `#${order._id.slice(-6).toUpperCase()}`;
    const current = CURRENT_STEP[stage];

    const copyHandler = async () => {
        try {
            await navigator.clipboard.writeText(order._id);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className={"order-card"}>
            <div className={"order-card-head"}>
                <div className={"order-head-left"}>
                    <span className={`order-status order-status-${stage}`}>
                        <span className={"order-status-dot"} />
                        {STATUS_LABEL[stage]}
                    </span>
                    <span className={"order-date"}>
                        {moment(order.createdAt).format("DD.MM.YYYY HH:mm")}
                    </span>
                </div>
                <button
                    type={"button"}
                    className={"order-id-chip"}
                    onClick={copyHandler}
                    aria-label={`Copy order number ${orderNumber}`}
                >
                    <span>{copied ? "Copied" : orderNumber}</span>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <rect x="9" y="9" width="12" height="12" rx="3" />
                        <path d="M5 15V6a2 2 0 0 1 2-2h8" />
                    </svg>
                </button>
            </div>

            <ul className={"order-items"}>
                {order?.orderItems?.map((item: OrderItem) => {
                    const product = order.productData?.find(
                        (ele: Product) => item.productId === ele._id
                    );
                    if (!product) return null;
                    return (
                        <li key={item._id} className={"order-item"}>
                            <img
                                src={`${serverApi}/${product.productImages[0]}`}
                                className={"order-item-img"}
                                alt={product.productName}
                            />
                            <span className={"order-item-name"}>{product.productName}</span>
                            <span className={"order-item-meta"}>
                                ${item.itemPrice} × {item.itemQuantity}
                            </span>
                            <span className={"order-item-total"}>
                                ${item.itemQuantity * item.itemPrice}
                            </span>
                        </li>
                    );
                })}
            </ul>

            <ol className={"order-tracker"} aria-label={"Order progress"}>
                {STEPS.map((label, i) => {
                    const state =
                        stage === "finished" || i < current
                            ? "done"
                            : i === current
                                ? "current"
                                : "todo";
                    return (
                        <li
                            key={label}
                            className={`order-step is-${state}`}
                            aria-current={state === "current" ? "step" : undefined}
                        >
                            <span className={"order-step-dot"}>
                                {state === "done" && (
                                    <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeWidth="3.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M5 12l5 5 9-10" />
                                    </svg>
                                )}
                            </span>
                            <span className={"order-step-label"}>{label}</span>
                        </li>
                    );
                })}
            </ol>

            <div className={"order-card-foot"}>
                <dl className={"order-sums"}>
                    <div>
                        <dt>Products</dt>
                        <dd>${order.orderTotal - order.orderDelivery}</dd>
                    </div>
                    <div>
                        <dt>Delivery</dt>
                        <dd>${order.orderDelivery}</dd>
                    </div>
                    <div className={"order-sum-total"}>
                        <dt>Total</dt>
                        <dd>${order.orderTotal}</dd>
                    </div>
                </dl>
                <div className={"order-actions"}>{children}</div>
            </div>
        </div>
    );
}

export function EmptyOrders(props: { message: string }) {
    return (
        <div className={"order-empty"}>
            <img
                src={"/icons/noimage-list.svg"}
                style={{ width: 240, height: 240 }}
                alt=""
            />
            <p>{props.message}</p>
        </div>
    );
}