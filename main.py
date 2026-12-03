import sys
from pathlib import Path
from PyQt6.QtCore import QObject, pyqtSlot, pyqtSignal, QUrl
from PyQt6.QtWidgets import QApplication, QMainWindow
from PyQt6.QtWebEngineWidgets import QWebEngineView
from PyQt6.QtWebChannel import QWebChannel


def get_resource_path(relative_path):
    if hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS) / relative_path
    return Path(__file__).parent / relative_path


class SmartHubBackend(QObject):
    loginStateChanged = pyqtSignal(bool)
    scanMessage = pyqtSignal(str)

    def __init__(self):
        super().__init__()
        self._logged_in = False
        self._devices = []
        self._scanning_enabled = False

    @pyqtSlot(str, str, result=bool)
    def login(self, username, password):
        if username == "admin" and password == "1234":
            self._logged_in = True
            self.loginStateChanged.emit(True)
            return True
        return False

    @pyqtSlot()
    def logout(self):
        self._logged_in = False
        self._devices = []
        self.loginStateChanged.emit(False)

    @pyqtSlot(result=bool)
    def is_scanning_enabled(self):
        return self._scanning_enabled

    @pyqtSlot(result=str)
    def scan_devices(self):
        if not self._logged_in:
            return "Please log in first."

        # Scanning is permanently blocked while disabled
        self._devices = []
        message = "Scanning disabled for maintanence."
        self.scanMessage.emit(message)
        return message

    @pyqtSlot(str, result=bool)
    def toggle_device(self, device_id):
        return False


if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = QMainWindow()
    window.setWindowTitle("SmartHub")
    window.resize(1000, 700)

    view = QWebEngineView()
    channel = QWebChannel()
    backend = SmartHubBackend()

    channel.registerObject("backend", backend)
    view.page().setWebChannel(channel)

    html_path = get_resource_path("index.html")
    view.setUrl(QUrl.fromLocalFile(str(html_path.resolve())))

    window.setCentralWidget(view)
    window.show()
    sys.exit(app.exec())

