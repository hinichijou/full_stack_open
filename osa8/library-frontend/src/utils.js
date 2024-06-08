export const onError = (error, setError) => {
  const messages = error.message.concat(
    error.graphQLErrors.map((e) => e.message).join('\n')
  )
  setError(messages)
}

export const onCompleted = (data, setError) => {
  if (!data) setError(`data not found`)
}
