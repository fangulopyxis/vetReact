const { TextEncoder, TextDecoder } = require('util')

if (typeof globalThis.TextEncoder === 'undefined') {
  globalThis.TextEncoder = TextEncoder
}
if (typeof globalThis.TextDecoder === 'undefined') {
  globalThis.TextDecoder = TextDecoder
}

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    constructor(callback) {
      this.callback = callback
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

// Portal target divs for Modal and Toast components
const root = document.createElement('div')
root.setAttribute('id', 'root')
document.body.appendChild(root)

const modalRoot = document.createElement('div')
modalRoot.setAttribute('id', 'modal-root')
document.body.appendChild(modalRoot)

const toastRoot = document.createElement('div')
toastRoot.setAttribute('id', 'toast-root')
document.body.appendChild(toastRoot)

import '@testing-library/jest-dom'
