const getHandleMethod = (setState) => {
  return (event) => {
    //console.log(event.target.value)
    setState(event.target.value)
  }
}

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
  getHandleMethod,
  setNetworkRequestWaitStateTrue,
  setNetworkRequestWaitStateFalse,
  checkIfStringEmpty,
}
