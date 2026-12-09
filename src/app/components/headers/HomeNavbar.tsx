import { MouseEvent } from 'react';
import {
    Avatar,
    Box,
    Button,
    Container,
    IconButton,
    ListItemIcon,
    Menu,
    MenuItem,
    Stack,
} from '@mui/material';
import { Logout } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import Basket from './Basket';
import BannerSlides from '../../screens/homePage/BannerSlides';
import { CartItem } from '../../../lib/types/search';
import { useGlobals } from '../../hooks/useGlobals';
import { serverApi } from '../../../lib/config';

interface HomeNavbarProps {
    cartItems: CartItem[];
    onAdd: (item: CartItem) => void;
    onRemove: (item: CartItem) => void;
    onDelete: (item: CartItem) => void;
    onDeleteAll: () => void;
    setSignupOpen: (isOpen: boolean) => void;
    setLoginOpen: (isOpen: boolean) => void;
    handleLogoutClick: (e: MouseEvent<HTMLElement>) => void;
    anchorEl: HTMLElement | null;
    handleCloseLogout: () => void;
    handleLogoutRequest: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
    const {
        cartItems,
        onAdd,
        onRemove,
        onDelete,
        onDeleteAll,
        setSignupOpen,
        setLoginOpen,
        handleLogoutClick,
        anchorEl,
        handleCloseLogout,
        handleLogoutRequest,
    } = props;
    const { authMember } = useGlobals();

    const avatarSrc = authMember?.memberImage
        ? `${serverApi}/${authMember.memberImage}`
        : '/icons/default-user.svg';

    return (
        <div className="home-navbar">
            <BannerSlides />
            <Container className="navbar-container">
                <Stack className="menu" direction="row">
                    <Stack className="links" direction="row">
                        <Box className="hover-line">
                            <NavLink end to="/">Home</NavLink>
                        </Box>
                        <Box className="hover-line">
                            <NavLink to="/products">Collections</NavLink>
                        </Box>
                        {authMember && (
                            <Box className="hover-line">
                                <NavLink to="/orders">Orders</NavLink>
                            </Box>
                        )}
                        {authMember && (
                            <Box className="hover-line">
                                <NavLink to="/member-page">My Page</NavLink>
                            </Box>
                        )}
                        <Box className="hover-line">
                            <NavLink to="/help">Help</NavLink>
                        </Box>

                        <Basket
                            cartItems={cartItems}
                            onAdd={onAdd}
                            onRemove={onRemove}
                            onDelete={onDelete}
                            onDeleteAll={onDeleteAll}
                        />

                        {!authMember ? (
                            <Stack className="auth-buttons" direction="row">
                                <Button
                                    variant="contained"
                                    className="login-button"
                                    onClick={() => setLoginOpen(true)}
                                >
                                    Login
                                </Button>
                                <Button
                                    variant="contained"
                                    className="signup-button"
                                    onClick={() => setSignupOpen(true)}
                                >
                                    Sign up
                                </Button>
                            </Stack>
                        ) : (
                            <IconButton
                                className="avatar-button"
                                aria-label="Open account menu"
                                aria-haspopup="true"
                                aria-controls={anchorEl ? 'account-menu' : undefined}
                                onClick={handleLogoutClick}
                                size="small"
                            >
                                <Avatar
                                    src={avatarSrc}
                                    alt="Your profile photo"
                                    sx={{ width: 40, height: 40 }}
                                />
                            </IconButton>
                        )}
                    </Stack>
                </Stack>

                <Menu
                    anchorEl={anchorEl}
                    id="account-menu"
                    open={Boolean(anchorEl)}
                    onClose={handleCloseLogout}
                    onClick={handleCloseLogout}
                    PaperProps={{
                        elevation: 0,
                        sx: {
                            overflow: 'visible',
                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                            mt: 1.5,
                            '&:before': {
                                content: '""',
                                display: 'block',
                                position: 'absolute',
                                top: 0,
                                right: 14,
                                width: 10,
                                height: 10,
                                bgcolor: 'background.paper',
                                transform: 'translateY(-50%) rotate(45deg)',
                                zIndex: 0,
                            },
                        },
                    }}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    <MenuItem onClick={handleLogoutRequest}>
                        <ListItemIcon>
                            <Logout fontSize="small" />
                        </ListItemIcon>
                        Logout
                    </MenuItem>
                </Menu>
            </Container>
        </div>
    );
}