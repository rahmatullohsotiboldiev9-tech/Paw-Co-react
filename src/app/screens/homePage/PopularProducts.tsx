import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/joy/Box";
import Stack from "@mui/joy/Stack";
import Card from "@mui/joy/Card";
import CardCover from "@mui/joy/CardCover";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { CssVarsProvider } from "@mui/joy/styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useNavigate } from "react-router-dom";
import { retrievePopularProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR */
const popularProductsRetriever = createSelector(
    retrievePopularProducts,
    (popularProducts) => ({ popularProducts: popularProducts })
);

export default function PopularProducts() {
    const { popularProducts } = useSelector(popularProductsRetriever);
    const navigate = useNavigate();

    /** HANDLERS */
    const chooseProductHandler = (id: string) => {
        navigate(`/products/${id}`);
    };

    return (
        <div className="popular-dishes-frame">
            <Container>
                <Stack className="popular-section">
                    <Box className="category-title">Popular Products</Box>
                    <Stack className="cards-frame">
                        {popularProducts.length !== 0 ? (
                            popularProducts.map((product: Product) => {
                                const imagePath = `${serverApi}/${product.productImages[0]}`;
                                return (
                                    <CssVarsProvider key={product._id}>
                                        <Card
                                            className="card"
                                            onClick={() => chooseProductHandler(product._id)}
                                            sx={{ cursor: "pointer" }}
                                        >
                                            <CardCover>
                                                <img src={imagePath} alt={product.productName} />
                                            </CardCover>
                                            <CardCover className="card-cover" />

                                            <CardContent sx={{ justifyContent: "flex-end" }}>
                                                <Stack
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "row",
                                                        justifyContent: "space-between",
                                                    }}
                                                >
                                                    <Typography
                                                        level="h2"
                                                        fontSize="lg"
                                                        textColor="#fff"
                                                        mb={1}
                                                    >
                                                        {product.productName}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontWeight: "md",
                                                            color: "neutral.300",
                                                            alignItems: "center",
                                                            display: "flex",
                                                        }}
                                                    >
                                                        {product.productViews}
                                                        <VisibilityIcon
                                                            style={{ fontSize: 25, marginLeft: 5 }}
                                                        />
                                                    </Typography>
                                                </Stack>
                                            </CardContent>

                                            <CardOverflow
                                                sx={{
                                                    display: "flex",
                                                    gap: 1.5,
                                                    py: 1.5,
                                                    px: "var(--Card-padding)",
                                                    borderTop: "1px solid",
                                                    height: "60px",
                                                }}
                                            >
                                                <Typography
                                                    startDecorator={<DescriptionOutlinedIcon />}
                                                    textColor="neutral.300"
                                                >
                                                    {product.productDesc}
                                                </Typography>
                                            </CardOverflow>
                                        </Card>
                                    </CssVarsProvider>
                                );
                            })
                        ) : (
                            <Box className="no-data">Popular products are not available!</Box>
                        )}
                    </Stack>
                </Stack>
            </Container>
        </div>
    );
}