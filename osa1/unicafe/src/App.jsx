import { useState } from 'react'

const Header = ({ text }) => <h1>{text}</h1>

const Text = ({ text }) => <div>{text}</div>

const StatisticLine = ({ text, value}) => 
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>

const Button = ({ handleClick, text }) => (
  <button onClick={handleClick}>
    {text}
  </button>
)

const Statistics = (props) => {
  const header = <Header text={props.dict.statisticstext} />

  if(props.all == 0){
    return <>
      {header}
      <Text text={props.dict.nofeedbacktext} />
    </>
  }

  return <>
    {header}
    <table>
      <tbody>
        <StatisticLine text={props.dict.goodtext} value={props.good} />
        <StatisticLine text={props.dict.neutraltext} value={props.neutral} />
        <StatisticLine text={props.dict.badtext} value={props.bad} />
        <StatisticLine text={props.dict.alltext} value={props.all} />
        <StatisticLine text={props.dict.averagetext} value={props.average} />
        <StatisticLine text={props.dict.positivetext} value={props.positiveper + "%"} />
      </tbody>
    </table>
  </>
}

const App = () => {
  // tallenna napit omaan tilaansa
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const dict = {};
  dict['givefeedbacktext'] = "Give feedback"
  dict['statisticstext'] = "Statistics"
  dict['goodtext'] = "good"
  dict['neutraltext'] = "neutral"
  dict['badtext'] = "bad"
  dict['alltext'] = "all"
  dict['averagetext'] = "average"
  dict['positivetext'] = "positive"
  dict['nofeedbacktext'] = "No feedback given"

  const handleGood = () => {
    const updatedGood = good + 1
    console.log('good value now', updatedGood)
    setGood(updatedGood)
  }

  const handleNeutral = () => {
    const updatedNeutral = neutral + 1
    console.log('neutral value now', updatedNeutral)
    setNeutral(updatedNeutral)
  }

  const handleBad = () => {
    const updatedBad = bad + 1
    console.log('bad value now', updatedBad)
    setBad(updatedBad)
  }

  const getAll = () => good + bad + neutral

  const getAverage = () => {
    const all = getAll()
    if(all == 0){
      return 0
    }

    return ((good*1) + (bad*-1)) / all
  }

  const getPositivePercentage = () =>  {
    const all = getAll()
    if(all == 0){
      return 0
    }

    return good / all * 100
  }

  return (
    <div>
      <Header text={dict.givefeedbacktext}/>
      <Button handleClick={handleGood} text={dict.goodtext} />
      <Button handleClick={handleNeutral} text={dict.neutraltext} />
      <Button handleClick={handleBad} text={dict.badtext} />
      <Statistics dict={dict} good={good} neutral={neutral} bad={bad} all={getAll()} average={getAverage()} positiveper ={getPositivePercentage()} />
    </div>
  )
}

export default App