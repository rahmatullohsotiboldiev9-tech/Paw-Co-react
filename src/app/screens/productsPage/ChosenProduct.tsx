import React, { useEffect, useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper/types";
import CheckIcon from "@mui/icons-material/Check";
import SortIcon from "@mui/icons-material/Sort";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setRestaurant, setChosenProduct } from "./slice";
import { createSelector } from "reselect";
import { retrieveChosenProduct, retrieveRestaurant } from "./selector";
import { Product } from "../../../lib/types/product";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService ";
import { Member } from "../../../lib/types/member";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setRestaurant: (data: Member) => dispatch(setRestaurant(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});
const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);
const restaurantRetriever = createSelector(
  retrieveRestaurant,
  (restaurant) => ({ restaurant })
);

interface ChosenProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct(props: ChosenProductsProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { restaurant } = useSelector(restaurantRetriever);

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [showFullDesc, setShowFullDesc] = useState<boolean>(false);

  useEffect(() => {
    if (!productId) return;

    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getRestaurant()
      .then((data) => setRestaurant(data))
      .catch((err) => console.log(err));
  }, [productId]);

  if (!chosenProduct) return null;

  const addToBasketHandler = (e: React.MouseEvent) => {
    onAdd({
      _id: chosenProduct._id,
      quantity: 1,
      name: chosenProduct.productName,
      price: chosenProduct.productPrice,
      image: chosenProduct.productImages[0],
    });
    e.stopPropagation();
  };

  const description = chosenProduct.productDesc || "No description";
  const isLong = description.length > 140;

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>Product Detail</Box>

      <Container className={"product-container"}>
        {/* LEFT: big image + thumbnails */}
        <Stack className={"chosen-product-slider"}>
          <Swiper
            loop={false}
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct.productImages.map((ele: string, index: number) => (
              <SwiperSlide key={index}>
                <img
                  className="slider-image"
                  src={`${serverApi}/${ele}`}
                  alt={chosenProduct.productName}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={12}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="thumbs-area"
          >
            {chosenProduct.productImages.map((ele: string, index: number) => (
              <SwiperSlide key={index}>
                <img
                  className="thumb-image"
                  src={`${serverApi}/${ele}`}
                  alt={`${chosenProduct.productName} ${index + 1}`}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>

        {/* RIGHT: info */}
        <Stack className={"chosen-product-info"}>
          <h1 className={"product-name"}>{chosenProduct.productName}</h1>
          <div className={"product-price-big"}>${chosenProduct.productPrice}</div>

          <div className={"stock-row"}>
            <span className={"stock-check"}>
              <CheckIcon />
            </span>
            <span className={"stock-text"}>
              {chosenProduct.productLeftCount
                ? `${chosenProduct.productLeftCount} pcs available`
                : "In stock"}
            </span>
          </div>

          <div className={"category-row"}>
            <SortIcon />
            <span>{chosenProduct.productCollection}</span>
            <span className={"views"}>
              <RemoveRedEyeIcon sx={{ fontSize: 18 }} />
              {chosenProduct.productViews}
            </span>
          </div>

          <p className={`product-desc ${showFullDesc ? "open" : ""}`}>{description}</p>
          {isLong && (
            <button
              type="button"
              className={"read-more"}
              onClick={() => setShowFullDesc(!showFullDesc)}
            >
              {showFullDesc ? "Show less" : "Read more"}
            </button>
          )}

          {restaurant?.memberNick && (
            <div className={"seller-line"}>
              <strong>{restaurant.memberNick}</strong>
              {restaurant.memberPhone ? ` · ${restaurant.memberPhone}` : ""}
            </div>
          )}
        </Stack>
      </Container>

      {/* BOTTOM BAR */}
      <div className={"bottom-bar"}>
        <Container className={"bottom-bar-inner"}>
          <span className={"bottom-price"}>${chosenProduct.productPrice}</span>
          <button type="button" className={"add-basket-btn"} onClick={addToBasketHandler}>
            Add to basket
            <ShoppingCartOutlinedIcon />
          </button>
        </Container>
      </div>
    </div>
  );
}