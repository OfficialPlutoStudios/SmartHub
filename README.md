# SmartHub

SmartHub is an offline and online app that you can use to access Pluto Studios apps, and code and do stuff with SmartTech.

Here is how you can build SmartHub into an app for yourself before the official release:

1. Make sure you have **Python 3.14** installed (along with your Qt dependencies).

## Install PyInstaller and Build SmartHub.exe

Install PyInstaller:
```bash
pip install pyinstaller
```

Package `main.py` into `SmartHub.exe`:
```bash
pyinstaller --noconfirm --onefile --windowed --name SmartHub --add-data "root;root" main.py
```
*(Note: On Windows, replace the colon `:` with a semicolon `;` in `--add-data "root;root` so that PyInstaller can bundle it correctly.)*
*(Note: On macOS or Linux, replace the semicolon `;` with a colon `:` in `--add-data "root:root"`.)*

## Notes
When you run that command, it will create a `build` folder and a `dist` folder in your project directory. Open up the `dist` folder in File Explorer, run `SmartHub.exe`, and enjoy!

## One More Thing
It was hard for me to make it a `.exe` file, so please enjoy any nightmare of debugging this might be for you!
Also, I will eventually make a `.ns` file, and please enjoy the nightmare of debugging that, since I am not that good at NoodleScript.
