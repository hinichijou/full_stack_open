const setNetworkRequestWaitStateTrue = (setState, timeout) => {
  setState(true)

  return setTimeout(() => {
    setState(false)
  }, timeout)
}

const setNetworkRequestWaitStateFalse = (setState, timeoutId) => {
  setState(false)
  clearTimeout(timeoutId)
}

const checkIfStringEmpty = (string) => !string || string.length === 0

export default {
  setNetworkRequestWaitStateTrue,
  setNetworkRequestWaitStateFalse,
  checkIfStringEmpty,
}
