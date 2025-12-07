module.exports = {
  appId: 'com.exequon.app',
  productName: 'EXEQUON',
  directories: {
    output: 'electron-dist',
  },
  files: [
    'out/**/*',
    'node_modules/**/*',
    'electron/**/*',
    'package.json',
  ],
  win: {
    target: 'nsis',
    icon: 'electron/assets/icon.ico',
  },
  mac: {
    target: 'dmg',
    icon: 'electron/assets/icon.icns',
  },
  linux: {
    target: 'AppImage',
    icon: 'electron/assets/icon.png',
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
  },
}







