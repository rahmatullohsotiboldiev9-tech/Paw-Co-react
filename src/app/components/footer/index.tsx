import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGlobals } from "../../hooks/useGlobals";

const Footers = styled.div`
  width: 100%;
  min-height: 420px;
  display: flex;
  background: linear-gradient(180deg, #8ed2f4 0%, #8ed2f4 0% 100%);
  border-top: 3px solid #a7daeb;

  & > .MuiContainer-root {
    flex: 1;
  }
`;

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <Footers>
      <Container>
        <Stack
          direction="row"
          sx={{
            mt: "45px",
            flexWrap: "wrap",
            gap: "60px",
            justifyContent: "space-between",
          }}

        >
          {/* Brand column */}
          <Stack direction="column" sx={{ width: "340px", maxWidth: "100%" }}>
            <Box>
              <img width={"100px"} src={"/icons/pet-care.png"} alt="Paw & Co logo" />
            </Box>
            <Box className={"foot-desc-txt"}>
              Paw & Co is your one-stop shop for happy, healthy pets. We offer
              quality food, treats, toys, grooming and accessories for dogs,
              cats and small animals, all chosen with love and care.
            </Box>
            <Box className="sns-context">
              <img src={"/icons/facebook.svg"} alt="Facebook" />
              <img src={"/icons/twitter.svg"} alt="Twitter" />
              <img src={"/icons/instagram.svg"} alt="Instagram" />
              <img src={"/icons/youtube.svg"} alt="YouTube" />
            </Box>
          </Stack>

          {/* Links + contact columns */}
          <Stack direction="row" sx={{ gap: "100px", flexWrap: "wrap" }}>
            <Stack>
              <Box className={"foot-category-title"}>Sections</Box>
              <Box className={"foot-category-link"}>
                <Link to="/">Home</Link>
                <Link to="/products">Shop</Link>
                {authMember && <Link to="/orders">My Orders</Link>}
                <Link to="/help">Help & FAQ</Link>
              </Box>
            </Stack>
            <Stack>
              <Box className={"foot-category-title"}>Shop by pet</Box>
              <Box className={"foot-category-link"}>
                <Link to="/products?category=dog">Dogs</Link>
                <Link to="/products?category=cat">Cats</Link>
                <Link to="/products?category=small">Small pets</Link>
                <Link to="/products?category=toys">Toys</Link>
              </Box>
            </Stack>


            <Stack>
              <Box className={"foot-category-title"}>Contact us</Box>
              <Box
                className={"foot-category-link"}
                sx={{ mt: "20px", display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <Box className={"find-us"}>
                  <span>Customer support</span>
                  <div>+00 000 000 0000</div>
                </Box>
                <Box className={"find-us"}>
                  <span>Email</span>
                  <div>hello@pawandco.com</div>
                </Box>
                <Box className={"find-us"}>
                  <span>Support hours</span>
                  <div>Open 24 hours</div>
                </Box>
                <Box className={"find-us"}>
                  <span>Delivery</span>
                  <div>Free shipping over $100</div>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>

        <Stack
          style={{ border: "1px solid #f7f9f9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "60px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} Paw & Co. All rights reserved. Made with
          love for pets 🐾
        </Stack>
      </Container>
    </Footers>
  );
}