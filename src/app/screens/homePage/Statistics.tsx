import React from "react";
import { Box, Container, Divider, Stack } from "@mui/material";

const stats = [
    { num: "12", text: "Pet Brands" },
    { num: "8", text: "Years of Experience" },
    { num: "50+", text: "Products" },
    { num: "600+", text: "Happy Pets" },
];

export default function Statistics() {
    return (
        <div className="static-frame">
            <Container>
                <Stack className="info">
                    {stats.map((stat, index) => (
                        <React.Fragment key={stat.text}>
                            {index > 0 && (
                                <Divider
                                    orientation="vertical"
                                    flexItem
                                    sx={{
                                        height: 64,
                                        width: "2px",
                                        border: 0,
                                        bgcolor: "#E3C08D",
                                        alignSelf: "center",
                                    }}
                                />
                            )}
                            <Stack className="static-box">
                                <Box className="static-num">{stat.num}</Box>
                                <Box className="static-text">{stat.text}</Box>
                            </Stack>
                        </React.Fragment>
                    ))}
                </Stack>
            </Container>
        </div>
    );
}