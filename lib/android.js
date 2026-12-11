const fs = require('fs')
const path = require('path')

// Android gives an app the user ID 100000 times the Android user it runs as,
// plus an app ID of 10000 or more. Other processes, such as the shell, have an
// app ID below that.
const status = fs.readFileSync('/proc/self/status').toString()
const uid = Number(/^Uid:\s+(\d+)/m.exec(status)[1])

const inApp = uid % 100000 >= 10000

if (inApp) {
  const buf = fs.readFileSync('/proc/self/cmdline')

  // A process of the app other than its main one is named `<package>:<name>`.
  const name = buf.subarray(0, buf.indexOf(0)).toString().split(':')[0]

  const appdir = path.join('/data', 'user', String(Math.floor(uid / 100000)), name)

  exports.persistent = function persistent() {
    return path.join(appdir, 'files')
  }

  exports.ephemeral = function ephemeral() {
    return path.join(appdir, 'cache')
  }
} else {
  exports.persistent = function persistent() {
    return path.join('/storage', 'emulated', '0', 'Documents')
  }

  exports.ephemeral = function ephemeral() {
    return path.join('/data', 'local', 'tmp')
  }
}
