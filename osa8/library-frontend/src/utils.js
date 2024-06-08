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
