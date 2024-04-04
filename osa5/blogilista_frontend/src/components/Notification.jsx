import PropTypes from 'prop-types'

const Notification = ({ message, classname }) => {
  if (message === null) {
    return null
  }

  return (
    <div className={classname}>
      {message}
    </div>
  )
}

Notification.propTypes = {
  classname: PropTypes.string.isRequired
}

export default Notification