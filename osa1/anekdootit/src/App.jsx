import { useState } from 'react'

const Header = ({ text }) => <h1>{text}</h1>

const Text = ({ text }) => <div>{text}</div>

const Button = ({ handleClick, text }) => (
  <button onClick={handleClick}>
    {text}
  </button>
)

const AnecdoteSection = ({header, anecdote, points}) => {
  const hastext = "has "
  const votestext = " votes"

  return <>
    <Header text={header} />
    <Text text={anecdote} />
    <Text text={hastext + points + votestext} />
  </>
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when dianosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [points, setPoints] = useState(Array(anecdotes.length).fill(0))

  const anecdotesection1header = "Anecdote of the day"
  const anecdotesection2header = "Anecdote with most votes"
  const anecdotebuttontext = "next anecdote"
  const votebuttontext = "vote"

  const voteSelected = () => {
    const copy = [...points]
    // kasvatetaan taulukon paikan 2 arvoa yhdellä
    copy[selected] += 1
    setPoints(copy)
    console.log('new votes value for: ', selected, " is ", copy[selected])
  }

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  const setRandSelected = () => {
    const rand = getRandomInt(anecdotes.length)
    console.log('new rand value: ', rand)
    setSelected(rand)
  }

  function getMostVotesIndex() {
    let max = points[0];
    let maxIndex = 0;

    for (let i = 1; i < points.length; i++) {
      if (points[i] > max) {
        maxIndex = i;
        max = points[i];
      }
    }

    return maxIndex;
  }

  let mostVotesIndex = getMostVotesIndex()

  return (
    <div>
      <AnecdoteSection header={anecdotesection1header} anecdote={anecdotes[selected]} points={points[selected]}/>
      <div>
        <Button handleClick={voteSelected} text={votebuttontext} />
        <Button handleClick={setRandSelected} text={anecdotebuttontext} />
      </div>
      <AnecdoteSection header={anecdotesection2header} anecdote={anecdotes[mostVotesIndex]} points={points[mostVotesIndex]}/>
    </div>
  )
}

export default App