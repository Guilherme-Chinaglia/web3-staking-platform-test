import { Modal, Button } from 'react-bootstrap';

const InstallMetaMaskModal = ({ show, onHide }) => {
  const handleInstallClick = () => {
    window.open('https://metamask.io/download/', '_blank');
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center">
          <span className="me-2" style={{ fontSize: '1.5rem' }}>🦊</span>
          MetaMask Required
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center py-4">
        <div className="mb-3">
          <h5>MetaMask wallet not detected</h5>
          <p className="text-muted">
            You need MetaMask to connect your wallet and interact with blockchain features.
          </p>
        </div>

        <div className="mb-4">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg"
            alt="MetaMask"
            style={{ width: '80px', height: '80px' }}
          />
        </div>

        <div className="mb-3">
          <h6>How to get started:</h6>
          <ol className="text-start mt-3">
            <li className="mb-2">Install MetaMask browser extension</li>
            <li className="mb-2">Create a new wallet or import existing one</li>
            <li className="mb-2">Return to this page and click "Connect Wallet"</li>
          </ol>
        </div>
      </Modal.Body>

      <Modal.Footer className="justify-content-center">
        <Button
          variant="primary"
          onClick={handleInstallClick}
          className="px-4 py-2"
        >
          <i className="fas fa-download me-2"></i>
          Install MetaMask
        </Button>
        <Button
          variant="outline-secondary"
          onClick={onHide}
        >
          Maybe Later
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default InstallMetaMaskModal;