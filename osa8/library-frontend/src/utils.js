export const onError = (error, setError) => {
  const messages = error.message
  if (error.graphQLErrors)
    messages.concat(error.graphQLErrors.map((e) => e.message).join('\n'))
  setError(messages)
}

export const onCompleted = (data, setError, message = 'data not found') => {
  if (!data) setError(message)
}

export const checkIfStringEmpty = (string) => !string || string.length === 0

const convertKeyArgs = (key) => {
  const seperatorIndex = key.indexOf(':')
  const keyArgs = key.slice(seperatorIndex + 1, key.length - 2)

  // We should have a string here that can be parsed to JSON, or null
  const args = JSON.parse(keyArgs)
  return args
}

//NOT a common solution. But should work for this purpose
const extractFieldNameAndArgs = (key) => {
  if (!key.includes('(')) {
    return { key, operationName: null, variableName: null, args: null }
  }
  const operationName = key.slice(0, key.indexOf('('))
  if (!key.includes(':')) {
    return { key, operationName, variableName: null, args: null }
  }
  const seperatorIndex = key.indexOf(':')
  const variableName = key.slice(key.indexOf('"') + 1, seperatorIndex - 1)
  const args = convertKeyArgs(key)

  return { key, operationName, variableName, args }
}

// function that takes care of manipulating cache
export const updateCache = (
  cache,
  options,
  queryVariable,
  uniqueIdentifier,
  addedObj,
  comparison
) => {
  console.log()

  // helper that is used to eliminate saving same the same thing twice
  const uniqBy = (a) => {
    let seen = new Set()
    return a.filter((item) => {
      let k = item[uniqueIdentifier]
      return seen.has(k) ? false : seen.add(k)
    })
  }

  cache.updateQuery(options, (data) => {
    const returnVal = uniqBy(data[queryVariable].concat(addedObj))
    return { [queryVariable]: returnVal }
  })

  //As far as I could understand updating the Apollo cache manually is really complex
  const queryKeys = Object.keys(cache.extract().ROOT_QUERY).map((key) =>
    extractFieldNameAndArgs(key)
  )

  //Convoluted way for updating versions of the same query with different parameters in the cache
  for (const k of queryKeys) {
    if (
      k.operationName?.includes(queryVariable) &&
      k.args != null &&
      comparison(k.args)
    ) {
      const variables = { [k.variableName]: k.args }
      cache.updateQuery({ query: options.query, variables }, (data) => {
        const returnVal = uniqBy(data[queryVariable].concat(addedObj))
        return { [queryVariable]: returnVal }
      })
    }
  }
}
