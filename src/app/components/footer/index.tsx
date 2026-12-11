import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGlobals } from "../../hooks/useGlobals";

const Footers = styled.div`
  width: 100%;
  min-height: 520px;
  display: flex;
  background: #343434;
  background-size: cover;
`;

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <Footers>
      <Container>
        <Stack direction="row" sx={{ mt: "45px" }}>
          <Stack direction="column" style={{ width: "340px" }}>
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

          <Stack sx={{ ml: "290px" }} direction="row">
            <Stack>
              <Box>
                <Box className={"foot-category-title"}>Sections</Box>
                <Box className={"foot-category-link"}>
                  <Link to="/">Home</Link>
                  <Link to="/products">Shop</Link>
                  {authMember && <Link to="/orders">My Orders</Link>}
                  <Link to="/help">Help & FAQ</Link>
                </Box>
              </Box>
            </Stack>

            <Stack sx={{ ml: "290px" }}>
              <Box>
                <Box className={"foot-category-title"}>Find us</Box>
                <Box
                  className={"foot-category-link"}
                  sx={{
                    mt: "20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box className={"find-us"} sx={{ display: "flex", flexDirection: "row" }}>
                    <span>Store :</span>
                    <div>Busan,South Korea</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>Phone :</span>
                    <div>+00 000 000 0000</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>Email :</span>
                    <div>hello@pawandco.com</div>
                  </Box>
                  <Box className={"find-us"}>
                    <span>Open: 24 hours</span>

                  </Box>
                  <Box className={"find-us"}>
                    <span>Delivery :</span>
                    <div>Fast delivery to your door</div>
                  </Box>
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Stack>

        <Stack
          style={{ border: "1px solid #f7f9f9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "80px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} Paw & Co. All rights reserved. Made with
          love for pets 🐾
        </Stack>
      </Container>
    </Footers>
  );
}