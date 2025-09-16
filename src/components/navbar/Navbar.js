import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button, Dropdown } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
import { useWallet } from "../../hooks/useWallet";
import InstallMetaMaskModal from "../modal/installMaskModal";

function NavBar() {
  const { account, balance, isConnected, connectWallet, disconnectWallet, showInstallModal, setShowInstallModal, formatAddress, loading } = useWallet();
  return (
    <>
      <Navbar expand="lg" className="py-3">
        <Container>
          <Navbar.Brand href="#" className="me-lg-5">
            <img className="logo" src={logo} alt="logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto my-2 my-lg-0" navbarScroll>
              <Nav.Link href="#action1">Marketplace</Nav.Link>
              <Nav.Link href="#action2" className="px-lg-3">
                About Us
              </Nav.Link>
              <Nav.Link href="#action3">Developers</Nav.Link>
            </Nav>
          </Navbar.Collapse>
          <div className="d-flex align-items-center order">
            <span className="line d-lg-inline-block d-none"></span>
            <i className="fa-regular fa-heart"></i>
            {
              !isConnected ? (
                <Button
                  variant="primary"
                  className="btn-primary d-none d-lg-inline-block"
                  onClick={connectWallet}
                  disabled={loading}
                >
                  {loading ? 'Connecting...' : 'Connect Wallet'}
                </Button>

              ) : (
                <Dropdown>
                  <Dropdown.Toggle
                    variant="success"
                    className="d-none d-lg-inline-block"
                    id="wallet-dropdown"
                  >
                    {formatAddress(account)}
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item disabled>
                      <strong>Address:</strong><br />
                      <small className="text-muted">{account}</small>
                    </Dropdown.Item>
                    {balance && (
                      <Dropdown.Item disabled>
                        <strong>Balance:</strong> {balance} ETH
                      </Dropdown.Item>
                    )}
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={disconnectWallet}>
                      Disconnect Wallet
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              )
            }




          </div>
        </Container>
      </Navbar>
      <InstallMetaMaskModal show={showInstallModal} onHide={() => setShowInstallModal(false)} />
    </>
  );
}

export default NavBar;
