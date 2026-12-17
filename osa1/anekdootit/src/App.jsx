import { useState } from 'react'

const Button = (props) => {
  console.log('button')
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}

const Votes = (props) => {
  console.log('votes')
  return (
    <div>
      has {props.vote} votes
    </div>
  )
}

const MostVotes = (props) => {
  console.log('mostvotes')
  const maxVotes = Math.max(...Object.values(props.votes))
  const winner = Object.entries(props.votes).find(([index, vote]) => vote === maxVotes && vote > 0)

  return (
    <div>
      {winner && (
        <div>
          <p>{props.anecdotes[winner[0]]}</p>
          <Votes vote={winner[1]} />
        </div>
      )}
    </div>
  )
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

  const handleAnecdote = () => {
  setSelected(Math.floor(Math.random() * anecdotes.length))
  }

  const [votes, setVotes] = useState({
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0
  })

  const handleVote = () => {
    const copy = { ...votes }
    copy[selected] += 1
    setVotes(copy)
  }

  return (
    <div>
      <div>
        <h1>Anecdote of the day</h1>
      </div>
      <div>
        {anecdotes[selected]}
      </div>
      <div>
        <Votes vote={votes[selected]} />
      </div>
      <div>
        <Button handleClick={handleAnecdote} text="next anecdote" />
        <Button handleClick={handleVote} text="vote" />
      </div>
      <div>
        <h1>Anecdote with most votes</h1>
      </div>
      <div>
        <MostVotes votes={votes} anecdotes={anecdotes} />
      </div>
    </div>
  )
}

export default App
