const os = require('os');

function getWindowsVersion() {
  const release = os.release().split('.');
  const major = parseInt(release[0]);
  const minor = parseInt(release[1]);

  if (major === 10) {
    return 'Windows 10';
  } else if (major === 10 && minor >= 22000) {
    return 'Windows 11';
  } else {
    return 'Unsupported Windows version';
  }
}

console.log(`Running on: ${getWindowsVersion()}`);

