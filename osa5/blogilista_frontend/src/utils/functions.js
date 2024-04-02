const getHandleMethod = (setState) => {
  return (event) => {
    //console.log(event.target.value)
    setState(event.target.value)
  }
}

export default getHandleMethod;